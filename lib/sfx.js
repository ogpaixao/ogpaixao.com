// Efeitos sonoros sintetizados com a Web Audio API: sem arquivos de áudio, sem direitos autorais.
// O contexto só é criado no clique do botão "Som" (exigência dos navegadores).
let ctx, master, sweepGain, sweepFilter;
let on = false;
let doneFlag = false;
let lastTick = 0;

function init() {
  if (ctx) return;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = 0;
  master.connect(ctx.destination);

  // Ruído em loop filtrado: vira o "chiado digital" que acompanha a transformação ao rolar.
  const buf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const src = ctx.createBufferSource();
  src.buffer = buf;
  src.loop = true;
  sweepFilter = ctx.createBiquadFilter();
  sweepFilter.type = 'bandpass';
  sweepFilter.Q.value = 6;
  sweepGain = ctx.createGain();
  sweepGain.gain.value = 0;
  src.connect(sweepFilter).connect(sweepGain).connect(master);
  src.start();
}

function tone(freq, dur = 0.08, type = 'square', vol = 0.3, delay = 0) {
  if (!on) return;
  const t = ctx.currentTime + delay;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.005);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(master);
  o.start(t);
  o.stop(t + dur + 0.02);
}

export const sfx = {
  enable(next) {
    if (next) {
      init();
      if (!ctx) return;
      ctx.resume();
      on = true;
      master.gain.setTargetAtTime(0.5, ctx.currentTime, 0.05);
      sfx.jingle();
    } else if (ctx) {
      on = false;
      master.gain.setTargetAtTime(0, ctx.currentTime, 0.05);
    }
  },
  tick() {
    const now = performance.now();
    if (now - lastTick < 70) return;
    lastTick = now;
    tone(1900, 0.03, 'square', 0.12);
  },
  click() {
    tone(520, 0.06);
    tone(780, 0.09, 'square', 0.3, 0.05);
  },
  tab() {
    tone(980, 0.05, 'triangle', 0.35);
  },
  // Digitar vira música: cada nota é da escala pentatônica (dó, ré, mi, sol, lá...), então qualquer sequência soa bem.
  note(i, dur = 0.18) {
    const scale = [0, 2, 4, 7, 9, 12, 14, 16];
    tone(261.63 * 2 ** (scale[((i % 8) + 8) % 8] / 12), dur, 'triangle', 0.22);
  },
  // Assinatura sonora, tipo "tag" de produtor.
  jingle() {
    [0, 4, 7, 12, 9, 16].forEach((s, k) => tone(261.63 * 2 ** (s / 12), 0.22, 'triangle', 0.25, k * 0.1));
  },
  // p = progresso da transformação (0 a 1), v = variação desde o último evento de scroll.
  scrub(p, v) {
    if (on) {
      const t = ctx.currentTime;
      const g = sweepGain.gain;
      sweepFilter.frequency.setTargetAtTime(250 + p * 3500, t, 0.03);
      g.cancelScheduledValues(t);
      g.setTargetAtTime(Math.min(Math.abs(v) * 25, 0.35), t, 0.03);
      g.setTargetAtTime(0, t + 0.12, 0.08); // some sozinho quando o scroll para
    }
    if (p >= 0.98 && !doneFlag) {
      doneFlag = true;
      [523, 659, 784].forEach((f, i) => tone(f, 0.18, 'triangle', 0.3, i * 0.09));
    } else if (p < 0.9) {
      doneFlag = false;
    }
  },
};
