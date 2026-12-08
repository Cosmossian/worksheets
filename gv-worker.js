/* The Study: makes the good voice (Kokoro af_heart) in the background for the Today page (Dec 8, 2026). Runs as a module worker so
   the page never freezes. In: { id, text }. Out: { type: 'progress', pct } / { type: 'ready' } / { type: 'audio', id, audio (Float32Array), rate }
   / { type: 'error', id, error }. The first time it downloads the voice (~90 MB, kept by the browser after that). */
let ttsP = null;
function load() {
  if (!ttsP) ttsP = import('https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/dist/kokoro.web.js')
    .then(m => m.KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX', { dtype: 'q8', device: 'wasm',
      progress_callback: x => { if (x && x.status === 'progress' && /onnx/.test(x.file || '') && x.progress != null) postMessage({ type: 'progress', pct: Math.round(x.progress) }); } }))
    .then(t => { postMessage({ type: 'ready' }); return t; })
    .catch(e => { ttsP = null; throw e; });
  return ttsP;
}
const queue = []; let busy = false;
async function run() {
  if (busy) return; busy = true;
  while (queue.length) {
    const { id, text } = queue.shift();
    try { const tts = await load(); const a = await tts.generate(text, { voice: 'af_heart', speed: 0.95 });
      const audio = a.audio instanceof Float32Array ? a.audio : Float32Array.from(a.audio);
      postMessage({ type: 'audio', id, audio, rate: a.sampling_rate }, [audio.buffer]); }
    catch (e) { postMessage({ type: 'error', id, error: String(e && e.message || e) }); }
  }
  busy = false;
}
onmessage = e => { const d = e.data || {}; if (d.text) { queue.push(d); run(); } };
