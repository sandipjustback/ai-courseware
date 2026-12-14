// Live transcript using the browser's built-in speech recognition (Chrome and
// Edge). Free and local to the browser vendor; not available in every browser.

const Recognition = typeof window !== 'undefined'
  ? window.SpeechRecognition || window.webkitSpeechRecognition
  : null;

export const speechSupported = Boolean(Recognition);

// Returns a controller: start(), stop() -> final transcript.
// onUpdate(finalText, interimText) fires as words arrive.
export function createTranscriber(onUpdate) {
  if (!Recognition) return null;
  let finalText = '';
  let active = false;
  const rec = new Recognition();
  rec.continuous = true;
  rec.interimResults = true;
  rec.lang = 'en-US';

  rec.onresult = (e) => {
    let interim = '';
    for (let i = e.resultIndex; i < e.results.length; i++) {
      const r = e.results[i];
      if (r.isFinal) finalText += r[0].transcript.trim() + ' ';
      else interim += r[0].transcript;
    }
    onUpdate(finalText.trim(), interim.trim());
  };
  // Chrome ends recognition after a pause; restart while we are recording.
  rec.onend = () => { if (active) { try { rec.start(); } catch { /* already started */ } } };
  rec.onerror = (e) => { if (e.error === 'not-allowed' || e.error === 'service-not-allowed') active = false; };

  return {
    start() { finalText = ''; active = true; try { rec.start(); } catch { /* already started */ } },
    stop() { active = false; try { rec.stop(); } catch { /* not started */ } return finalText.trim(); },
  };
}
