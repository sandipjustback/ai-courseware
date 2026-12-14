// Delivery stats computed locally from the transcript — no AI needed.

const FILLERS = ['um', 'uh', 'erm', 'like', 'you know', 'basically', 'actually', 'sort of', 'kind of', 'i mean', 'right', 'so yeah'];

export function computeMetrics(transcript, durationSec) {
  const text = (transcript || '').toLowerCase();
  const words = text.match(/[a-z0-9']+/g) || [];
  const minutes = durationSec / 60;
  const fillers = {};
  for (const f of FILLERS) {
    const n = (text.match(new RegExp(`\\b${f}\\b`, 'g')) || []).length;
    if (n) fillers[f] = n;
  }
  const fillerTotal = Object.values(fillers).reduce((a, b) => a + b, 0);
  return {
    words: words.length,
    wpm: minutes > 0 ? Math.round(words.length / minutes) : 0,
    fillers,
    fillerTotal,
    fillerPerMin: minutes > 0 ? +(fillerTotal / minutes).toFixed(1) : 0,
  };
}

// Plain-language read of pace: ~130–160 wpm is a comfortable interview pace.
export function paceLabel(wpm) {
  if (!wpm) return '—';
  if (wpm < 110) return 'slow';
  if (wpm <= 165) return 'good';
  return 'fast';
}

export const formatDuration = (sec) => {
  const s = Math.max(0, Math.round(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};
