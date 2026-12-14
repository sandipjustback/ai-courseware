import { useEffect, useRef, useState } from 'react';
import { api } from '../api.js';
import { recordings, newId, downloadRecording } from '../recorder/storage.js';
import { createTranscriber, speechSupported } from '../recorder/speech.js';
import { computeMetrics, paceLabel, formatDuration } from '../recorder/metrics.js';
import {
  PROVIDERS, SCORE_KEYS, GEMINI_INLINE_LIMIT, loadSettings, saveSettings, clearSettings,
  configuredProviders, reviewAnswer, transcribeWithOpenAI,
} from '../recorder/ai.js';

const TARGETS = [1, 2, 3, 5];

function pickMimeType() {
  const options = ['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm', 'video/mp4'];
  return options.find((t) => window.MediaRecorder?.isTypeSupported?.(t)) || '';
}

const bestScore = (rec) => (rec.reviews?.length ? Math.max(...rec.reviews.map((r) => r.feedback.overall)) : null);
const fmtDate = (ts) => new Date(ts).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });

export default function RecordStudio({ fromSlug }) {
  const [question, setQuestion] = useState('');
  const [reference, setReference] = useState('');
  const [targetMin, setTargetMin] = useState(2);
  const [phase, setPhase] = useState('idle'); // idle | countdown | recording
  const [countdown, setCountdown] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [liveText, setLiveText] = useState('');
  const [camError, setCamError] = useState('');
  const [library, setLibrary] = useState([]);
  const [current, setCurrent] = useState(null);
  const [currentUrl, setCurrentUrl] = useState('');
  const [settings, setSettings] = useState(loadSettings);
  const [showSettings, setShowSettings] = useState(false);
  const [provider, setProvider] = useState('');
  const [sendVideo, setSendVideo] = useState(false);
  const [busy, setBusy] = useState('');
  const [aiError, setAiError] = useState('');

  const liveVideo = useRef(null);
  const stream = useRef(null);
  const recorder = useRef(null);
  const chunks = useRef([]);
  const transcriber = useRef(null);
  const startedAt = useRef(0);
  const timer = useRef(null);

  // Prefill the question from the lesson the user came from.
  useEffect(() => {
    if (!fromSlug) return;
    api.getModule(fromSlug).then((m) => {
      setQuestion(m.title + (m.tagline ? ` — ${m.tagline}` : ''));
      setReference([m.whyItMatters, m.content].filter(Boolean).join('\n\n'));
    }).catch(() => {});
  }, [fromSlug]);

  const refreshLibrary = () => recordings.list().then(setLibrary).catch(() => setLibrary([]));
  useEffect(() => { refreshLibrary(); }, []);

  // Stop the camera when leaving the page.
  useEffect(() => () => {
    clearInterval(timer.current);
    transcriber.current?.stop();
    stream.current?.getTracks().forEach((t) => t.stop());
  }, []);

  useEffect(() => {
    if (!current?.blob) { setCurrentUrl(''); return undefined; }
    const url = URL.createObjectURL(current.blob);
    setCurrentUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [current?.id, current?.blob]);

  const available = configuredProviders(settings);
  useEffect(() => {
    if (!available.includes(provider)) setProvider(available[0] || '');
  }, [settings]); // eslint-disable-line react-hooks/exhaustive-deps

  const ensureCamera = async () => {
    if (stream.current) return stream.current;
    try {
      const s = await navigator.mediaDevices.getUserMedia({ video: { width: 1280, height: 720 }, audio: true });
      stream.current = s;
      if (liveVideo.current) liveVideo.current.srcObject = s;
      setCamError('');
      return s;
    } catch (e) {
      setCamError(e.name === 'NotAllowedError'
        ? 'Camera or microphone access was blocked. Allow it in the browser address bar, then try again.'
        : `Could not start the camera: ${e.message}`);
      return null;
    }
  };

  const beginRecording = (s) => {
    const mimeType = pickMimeType();
    const mr = new MediaRecorder(s, mimeType ? { mimeType } : undefined);
    chunks.current = [];
    mr.ondataavailable = (e) => { if (e.data.size) chunks.current.push(e.data); };
    mr.onstop = finishRecording;
    recorder.current = mr;
    setLiveText('');
    transcriber.current = createTranscriber((fin, interim) => setLiveText([fin, interim].filter(Boolean).join(' ')));
    transcriber.current?.start();
    mr.start(1000);
    startedAt.current = Date.now();
    setElapsed(0);
    timer.current = setInterval(() => setElapsed((Date.now() - startedAt.current) / 1000), 250);
    setPhase('recording');
  };

  const start = async () => {
    setCurrent(null);
    const s = await ensureCamera();
    if (!s) return;
    setPhase('countdown');
    let n = 3;
    setCountdown(n);
    const tick = setInterval(() => {
      n -= 1;
      if (n <= 0) { clearInterval(tick); beginRecording(s); } else setCountdown(n);
    }, 1000);
  };

  const stop = () => {
    clearInterval(timer.current);
    recorder.current?.state === 'recording' && recorder.current.stop();
  };

  async function finishRecording() {
    const durationSec = (Date.now() - startedAt.current) / 1000;
    const transcript = transcriber.current?.stop() || '';
    const mimeType = recorder.current?.mimeType || 'video/webm';
    const blob = new Blob(chunks.current, { type: mimeType });
    const rec = {
      id: newId(), createdAt: Date.now(), question: question.trim() || 'Untitled practice answer',
      reference, fromSlug: fromSlug || null, targetSec: targetMin * 60,
      durationSec, mimeType, size: blob.size, blob, transcript,
      metrics: computeMetrics(transcript, durationSec), reviews: [],
    };
    setPhase('idle');
    setCurrent(rec);
    setAiError('');
    try { await recordings.save(rec); } catch (e) { setAiError(`Could not save the recording in this browser: ${e.message}`); }
    refreshLibrary();
  }

  const updateCurrent = async (patch) => {
    const next = { ...current, ...patch };
    setCurrent(next);
    await recordings.save(next);
    refreshLibrary();
  };

  const onTranscriptEdit = (text) => setCurrent({ ...current, transcript: text, metrics: computeMetrics(text, current.durationSec) });
  const saveTranscript = () => updateCurrent({ transcript: current.transcript, metrics: computeMetrics(current.transcript, current.durationSec) });

  const transcribe = async () => {
    setBusy('transcribe'); setAiError('');
    try {
      const text = await transcribeWithOpenAI(settings.openai.key, current.blob);
      await updateCurrent({ transcript: text, metrics: computeMetrics(text, current.durationSec) });
    } catch (e) { setAiError(e.message); }
    setBusy('');
  };

  const review = async () => {
    if (!provider) return;
    setBusy('review'); setAiError('');
    try {
      const useVideo = provider === 'gemini' && sendVideo && current.blob.size <= GEMINI_INLINE_LIMIT;
      const { feedback, servedBy } = await reviewAnswer(provider, settings, {
        question: current.question, reference: current.reference, transcript: current.transcript,
        metrics: current.metrics, durationSec: current.durationSec, targetSec: current.targetSec,
      }, { video: useVideo ? current.blob : null });
      await updateCurrent({ reviews: [{ provider, model: servedBy, at: Date.now(), withVideo: useVideo, feedback }, ...(current.reviews || [])] });
    } catch (e) { setAiError(e.message || String(e)); }
    setBusy('');
  };

  const remove = async (rec) => {
    if (!window.confirm('Delete this recording from this browser? This cannot be undone.')) return;
    await recordings.remove(rec.id);
    if (current?.id === rec.id) setCurrent(null);
    refreshLibrary();
  };

  const updateSetting = (id, field, value) => {
    const next = { ...settings, [id]: { ...settings[id], [field]: value } };
    setSettings(next);
    saveSettings(next);
  };

  const recording = phase === 'recording';
  const overTime = recording && elapsed > targetMin * 60;
  const latest = current?.reviews?.[0];

  return (
    <div className="studio">
      <header className="studio-head">
        <div>
          <h2>🎥 Practice Studio</h2>
          <p className="tagline">Record a spoken answer, check your delivery, get AI feedback, and download the video.</p>
        </div>
        <button className="studio-btn ghost" onClick={() => setShowSettings(!showSettings)}>
          ⚙️ AI settings {available.length ? `(${available.length})` : ''}
        </button>
      </header>

      {showSettings && (
        <section className="studio-card">
          <h3>AI providers</h3>
          <p className="studio-note">Keys are saved only in this browser (local storage) and sent only to the provider they belong to, when you click Review. Anyone using this browser profile can use them.</p>
          {Object.entries(PROVIDERS).map(([id, p]) => (
            <div key={id} className="studio-key-row">
              <label className="studio-key-label">{p.label}</label>
              <input type="password" autoComplete="off" placeholder={`API key (${p.keyHint})`} value={settings[id].key}
                onChange={(e) => updateSetting(id, 'key', e.target.value.trim())} />
              <input className="studio-model" placeholder="model" value={settings[id].model}
                onChange={(e) => updateSetting(id, 'model', e.target.value.trim())} />
              <a href={p.keyUrl} target="_blank" rel="noopener noreferrer">Get a key</a>
            </div>
          ))}
          <button className="studio-btn ghost danger" onClick={() => { clearSettings(); setSettings(loadSettings()); }}>Clear all keys</button>
        </section>
      )}

      <section className="studio-card">
        <label className="studio-label">Question you are answering</label>
        <textarea className="studio-question" rows={2} value={question} disabled={phase !== 'idle'}
          placeholder="e.g. Tell me about yourself — or open a lesson and press Record to fill this in"
          onChange={(e) => setQuestion(e.target.value)} />
        <div className="studio-row">
          <span className="studio-label">Target length</span>
          {TARGETS.map((m) => (
            <button key={m} disabled={phase !== 'idle'} className={`studio-chip ${targetMin === m ? 'on' : ''}`} onClick={() => setTargetMin(m)}>{m} min</button>
          ))}
          {reference && <span className="studio-note">✓ Lesson notes attached for the AI to compare against</span>}
        </div>

        <div className="studio-stage">
          <video ref={liveVideo} className="studio-video" autoPlay muted playsInline />
          {!stream.current && phase === 'idle' && <div className="studio-overlay">Camera is off — press Start</div>}
          {phase === 'countdown' && <div className="studio-overlay big">{countdown}</div>}
          {recording && <div className={`studio-rec ${overTime ? 'over' : ''}`}>● REC {formatDuration(elapsed)} / {targetMin}:00</div>}
        </div>
        {camError && <p className="error">{camError}</p>}

        <div className="studio-row">
          {!recording
            ? <button className="studio-btn primary" disabled={phase === 'countdown'} onClick={start}>⏺ Start recording</button>
            : <button className="studio-btn stop" onClick={stop}>⏹ Stop</button>}
          {!speechSupported && <span className="studio-note">Live transcript needs Chrome or Edge. You can still record, then transcribe with an OpenAI key or type the transcript.</span>}
        </div>
        {recording && speechSupported && <p className="studio-live">{liveText || 'Listening…'}</p>}
      </section>

      {current && (
        <section className="studio-card">
          <div className="studio-row spread">
            <h3>{current.question}</h3>
            <span className="studio-note">{fmtDate(current.createdAt)}</span>
          </div>
          {currentUrl && <video className="studio-video playback" src={currentUrl} controls playsInline />}

          <div className="studio-metrics">
            <div><b>{formatDuration(current.durationSec)}</b><span>length (target {current.targetSec / 60}:00)</span></div>
            <div><b>{current.metrics.wpm || '—'}</b><span>words/min · {paceLabel(current.metrics.wpm)}</span></div>
            <div><b>{current.metrics.fillerTotal}</b><span>filler words{current.metrics.fillerTotal ? ` · ${Object.entries(current.metrics.fillers).map(([w, n]) => `${w} ×${n}`).join(', ')}` : ''}</span></div>
            <div><b>{current.metrics.words}</b><span>words</span></div>
          </div>

          <label className="studio-label">Transcript (edit to fix recognition mistakes)</label>
          <textarea className="studio-transcript" rows={6} value={current.transcript}
            placeholder="No transcript yet. Type it, or transcribe with OpenAI."
            onChange={(e) => onTranscriptEdit(e.target.value)} onBlur={saveTranscript} />

          <div className="studio-row">
            <button className="studio-btn ghost" onClick={() => downloadRecording(current)}>⬇ Download video</button>
            {settings.openai.key && (
              <button className="studio-btn ghost" disabled={!!busy} onClick={transcribe}>
                {busy === 'transcribe' ? 'Transcribing…' : '📝 Transcribe with OpenAI'}
              </button>
            )}
            <button className="studio-btn ghost danger" onClick={() => remove(current)}>🗑 Delete</button>
          </div>

          <div className="studio-review">
            <h3>AI review</h3>
            {available.length === 0 ? (
              <p className="studio-note">Add at least one API key in <button className="linklike" onClick={() => setShowSettings(true)}>AI settings</button> to get feedback.</p>
            ) : (
              <div className="studio-row">
                <select value={provider} onChange={(e) => setProvider(e.target.value)}>
                  {available.map((id) => <option key={id} value={id}>{PROVIDERS[id].label} · {settings[id].model}</option>)}
                </select>
                {provider === 'gemini' && (
                  <label className="studio-note">
                    <input type="checkbox" checked={sendVideo} disabled={current.blob.size > GEMINI_INLINE_LIMIT}
                      onChange={(e) => setSendVideo(e.target.checked)} /> Also send the video for body-language feedback
                    {current.blob.size > GEMINI_INLINE_LIMIT && ' (clip too large, over 18 MB)'}
                  </label>
                )}
                <button className="studio-btn primary" disabled={!!busy || !current.transcript.trim()} onClick={review}>
                  {busy === 'review' ? 'Reviewing…' : '✨ Review my answer'}
                </button>
              </div>
            )}
            {!current.transcript.trim() && available.length > 0 && <p className="studio-note">A transcript is needed before review.</p>}
            {aiError && <p className="error">{aiError}</p>}
            {latest && <Feedback review={latest} />}
            {current.reviews?.length > 1 && (
              <details className="studio-older">
                <summary>Earlier reviews ({current.reviews.length - 1})</summary>
                {current.reviews.slice(1).map((r) => <Feedback key={r.at} review={r} />)}
              </details>
            )}
          </div>
        </section>
      )}

      <section className="studio-card">
        <h3>My recordings ({library.length})</h3>
        {library.length === 0 && <p className="studio-note">Recordings you make are saved here, in this browser only.</p>}
        <ul className="studio-library">
          {library.map((rec) => (
            <li key={rec.id} className={current?.id === rec.id ? 'on' : ''}>
              <button className="studio-lib-main" onClick={() => setCurrent(rec)}>
                <span className="studio-lib-q">{rec.question}</span>
                <span className="studio-note">{fmtDate(rec.createdAt)} · {formatDuration(rec.durationSec)}{bestScore(rec) != null ? ` · best ${bestScore(rec)}/10` : ''}</span>
              </button>
              <button className="studio-icon" title="Download" onClick={() => downloadRecording(rec)}>⬇</button>
              <button className="studio-icon" title="Delete" onClick={() => remove(rec)}>🗑</button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function Feedback({ review }) {
  const f = review.feedback;
  return (
    <div className="studio-feedback">
      <div className="studio-row spread">
        <div className="studio-overall"><b>{f.overall}</b>/10</div>
        <span className="studio-note">{PROVIDERS[review.provider]?.label} · {review.model}{review.withVideo ? ' · with video' : ''} · {fmtDate(review.at)}</span>
      </div>
      <p>{f.summary}</p>
      <div className="studio-scores">
        {SCORE_KEYS.map((k) => (
          <div key={k} className="studio-score">
            <span>{k}</span>
            <div className="studio-bar"><div style={{ width: `${Math.min(10, Math.max(0, f.scores[k])) * 10}%` }} /></div>
            <b>{f.scores[k]}</b>
          </div>
        ))}
      </div>
      <div className="studio-cols">
        <div><h4>What worked</h4><ul>{f.strengths.map((s, i) => <li key={i}>{s}</li>)}</ul></div>
        <div><h4>What to fix</h4><ul>{f.improvements.map((s, i) => <li key={i}>{s}</li>)}</ul></div>
      </div>
      {f.delivery_notes && <><h4>Delivery</h4><p>{f.delivery_notes}</p></>}
      <h4>Tighter version</h4>
      <p className="studio-improved">{f.improved_answer}</p>
    </div>
  );
}
