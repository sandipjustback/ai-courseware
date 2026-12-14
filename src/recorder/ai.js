// AI review of a practice answer, using the user's own API keys straight from
// the browser. Keys are kept in localStorage on this device only and are sent
// only to the provider they belong to.

import Anthropic from '@anthropic-ai/sdk';

const SETTINGS_KEY = 'ai-courseware:ai-settings';

export const PROVIDERS = {
  anthropic: { label: 'Claude (Anthropic)', defaultModel: 'claude-opus-5-5', keyHint: 'sk-ant-…', keyUrl: 'https://console.anthropic.com/settings/keys' },
  openai: { label: 'OpenAI', defaultModel: 'gpt-4.1', keyHint: 'sk-…', keyUrl: 'https://platform.openai.com/api-keys' },
  gemini: { label: 'Google Gemini', defaultModel: 'gemini-2.5-flash', keyHint: 'AIza…', keyUrl: 'https://aistudio.google.com/app/apikey' },
};

export function loadSettings() {
  try {
    const s = JSON.parse(localStorage.getItem(SETTINGS_KEY)) || {};
    const out = {};
    for (const id of Object.keys(PROVIDERS)) {
      out[id] = { key: s[id]?.key || '', model: s[id]?.model || PROVIDERS[id].defaultModel };
    }
    return out;
  } catch {
    return Object.fromEntries(Object.keys(PROVIDERS).map((id) => [id, { key: '', model: PROVIDERS[id].defaultModel }]));
  }
}

export const saveSettings = (settings) => localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
export const clearSettings = () => localStorage.removeItem(SETTINGS_KEY);
export const configuredProviders = (settings) => Object.keys(PROVIDERS).filter((id) => settings[id]?.key);

// ------------------------------------------------------------- prompt + schema
const SCORE_KEYS = ['structure', 'clarity', 'depth', 'conciseness', 'confidence'];

export const FEEDBACK_SCHEMA = {
  type: 'object',
  properties: {
    overall: { type: 'integer', description: 'Overall score from 1 to 10' },
    scores: {
      type: 'object',
      properties: Object.fromEntries(SCORE_KEYS.map((k) => [k, { type: 'integer', description: 'Score from 1 to 10' }])),
      required: SCORE_KEYS,
      additionalProperties: false,
    },
    summary: { type: 'string', description: 'Two-sentence verdict' },
    strengths: { type: 'array', items: { type: 'string' } },
    improvements: { type: 'array', items: { type: 'string' } },
    improved_answer: { type: 'string', description: 'A tighter version of the answer in the candidate’s own voice' },
    delivery_notes: { type: 'string', description: 'Notes on pace, filler words and (if video was provided) body language; empty if nothing to add' },
  },
  required: ['overall', 'scores', 'summary', 'strengths', 'improvements', 'improved_answer', 'delivery_notes'],
  additionalProperties: false,
};

const SYSTEM_PROMPT = `You are an experienced interview coach for senior and principal software engineering roles. You review a candidate's spoken practice answer, transcribed by speech recognition (so ignore small transcription errors and missing punctuation).

Score each dimension from 1 to 10:
- structure: a clear shape (STAR for behavioural questions; requirements → design → trade-offs for technical ones)
- clarity: easy to follow, plain language, no rambling
- depth: technical and business substance, concrete numbers and examples, principal-level judgement
- conciseness: right length for the target time, no repetition or filler
- confidence: owns decisions ("I decided", "I led"), avoids hedging

Be specific and candid. Each strength and improvement is one short, actionable sentence that refers to what the candidate actually said. The improved answer keeps the candidate's real facts and voice; never invent achievements or numbers they did not mention. Reply only with JSON matching the schema.`;

function buildUserPrompt({ question, reference, transcript, metrics, durationSec, targetSec }) {
  return [
    `QUESTION:\n${question || '(no question given)'}`,
    reference ? `REFERENCE NOTES FROM THE STUDY MATERIAL (use to judge content; the candidate need not match them word for word):\n${reference.slice(0, 6000)}` : '',
    `TARGET LENGTH: ${Math.round(targetSec / 60)} min. ACTUAL: ${Math.floor(durationSec / 60)}m ${Math.round(durationSec % 60)}s.`,
    `MEASURED DELIVERY: ${metrics.words} words, ${metrics.wpm} words per minute, ${metrics.fillerTotal} filler words.`,
    `TRANSCRIPT:\n${transcript || '(empty transcript)'}`,
  ].filter(Boolean).join('\n\n');
}

const blobToBase64 = (blob) => new Promise((resolve, reject) => {
  const r = new FileReader();
  r.onload = () => resolve(String(r.result).split(',')[1]);
  r.onerror = () => reject(r.error);
  r.readAsDataURL(blob);
});

function parseFeedback(text) {
  const json = JSON.parse(text.replace(/^```(?:json)?\s*|\s*```$/g, ''));
  if (typeof json.overall !== 'number' || !json.scores) throw new Error('The AI reply was not in the expected format.');
  return json;
}

// -------------------------------------------------------------------- Claude
// Models that support server-side refusal fallbacks; we opt in for these.
const FALLBACK_MODELS = new Set(['claude-fable-5-2', 'claude-fable-5-1', 'claude-opus-5-5', 'claude-opus-5', 'claude-sonnet-5-5']);

async function reviewWithClaude({ key, model }, prompt) {
  // The user supplies their own key in their own browser, so direct browser
  // access is intended here.
  const client = new Anthropic({ apiKey: key, dangerouslyAllowBrowser: true });
  const params = {
    model,
    max_tokens: 16000,
    system: SYSTEM_PROMPT,
    messages: [{ role: 'user', content: prompt }],
    output_config: { effort: 'medium', format: { type: 'json_schema', schema: FEEDBACK_SCHEMA } },
  };
  let response;
  try {
    response = FALLBACK_MODELS.has(model)
      ? await client.beta.messages.create({ ...params, betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' })
      : await client.messages.create(params);
  } catch (error) {
    if (error instanceof Anthropic.AuthenticationError) throw new Error('Claude rejected the API key. Check it in Settings.');
    if (error instanceof Anthropic.PermissionDeniedError) throw new Error('This Claude key does not have access to that model.');
    if (error instanceof Anthropic.NotFoundError) throw new Error(`Claude model "${model}" was not found. Check the model name in Settings.`);
    if (error instanceof Anthropic.RateLimitError) throw new Error('Claude rate limit reached. Wait a minute and try again.');
    if (error instanceof Anthropic.BadRequestError) throw new Error(`Claude rejected the request: ${error.message}`);
    if (error instanceof Anthropic.APIError) throw new Error(`Claude API error ${error.status ?? ''}: ${error.message}`);
    throw error;
  }
  if (response.stop_reason === 'refusal') throw new Error('Claude declined to review this answer.');
  if (response.stop_reason === 'max_tokens') throw new Error('Claude’s reply was cut off. Try again.');
  const text = response.content.filter((b) => b.type === 'text').map((b) => b.text).join('');
  return { feedback: parseFeedback(text), servedBy: response.model };
}

// -------------------------------------------------------------------- OpenAI
async function reviewWithOpenAI({ key, model }, prompt) {
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
    body: JSON.stringify({
      model,
      messages: [{ role: 'system', content: SYSTEM_PROMPT }, { role: 'user', content: prompt }],
      response_format: { type: 'json_schema', json_schema: { name: 'answer_feedback', strict: true, schema: FEEDBACK_SCHEMA } },
    }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`OpenAI error ${res.status}: ${data.error?.message || res.statusText}`);
  const msg = data.choices?.[0]?.message;
  if (msg?.refusal) throw new Error(`OpenAI declined: ${msg.refusal}`);
  return { feedback: parseFeedback(msg?.content || ''), servedBy: data.model || model };
}

// Optional: accurate transcription for browsers without live speech recognition.
export async function transcribeWithOpenAI(key, blob) {
  const form = new FormData();
  form.append('file', blob, blob.type.includes('mp4') ? 'answer.mp4' : 'answer.webm');
  form.append('model', 'whisper-1');
  const res = await fetch('https://api.openai.com/v1/audio/transcriptions', {
    method: 'POST', headers: { Authorization: `Bearer ${key}` }, body: form,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`OpenAI transcription error ${res.status}: ${data.error?.message || res.statusText}`);
  return data.text || '';
}

// -------------------------------------------------------------------- Gemini
// Gemini can also watch the video itself (inline, so keep clips short).
export const GEMINI_INLINE_LIMIT = 18 * 1024 * 1024;

async function reviewWithGemini({ key, model }, prompt, video) {
  const parts = [{ text: prompt }];
  if (video) {
    parts.push({ text: 'The video of the answer is attached. Include feedback on eye contact, posture, gestures and energy in delivery_notes.' });
    parts.push({ inline_data: { mime_type: video.type.split(';')[0] || 'video/webm', data: await blobToBase64(video) } });
  }
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
      contents: [{ role: 'user', parts }],
      generationConfig: { responseMimeType: 'application/json' },
    }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`Gemini error ${res.status}: ${data.error?.message || res.statusText}`);
  const cand = data.candidates?.[0];
  if (!cand?.content) throw new Error(`Gemini returned no answer${cand?.finishReason ? ` (${cand.finishReason})` : ''}.`);
  return { feedback: parseFeedback(cand.content.parts.map((p) => p.text || '').join('')), servedBy: model };
}

// --------------------------------------------------------------------- entry
export async function reviewAnswer(provider, settings, input, { video } = {}) {
  const cfg = settings[provider];
  if (!cfg?.key) throw new Error(`Add a ${PROVIDERS[provider].label} API key in Settings first.`);
  const prompt = buildUserPrompt(input);
  if (provider === 'anthropic') return reviewWithClaude(cfg, prompt);
  if (provider === 'openai') return reviewWithOpenAI(cfg, prompt);
  if (provider === 'gemini') return reviewWithGemini(cfg, prompt, video);
  throw new Error(`Unknown provider ${provider}`);
}

export { SCORE_KEYS };
