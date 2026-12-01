// =========================================================
// SIMULADOR SONORO DE LA SELVA (WEB AUDIO API 100% NATIVO)
// =========================================================

let audioCtx = null;
let nodoLluvia = null;
let temporizadorBombo = null;

function obtenerAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

// Reproducir golpe de bombo baile tradicional
export function reproducirGolpeBombo() {
  const ctx = obtenerAudioContext();
  if (!ctx) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(140, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(45, ctx.currentTime + 0.25);

  gain.gain.setValueAtTime(1, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + 0.35);
}

// Ritmo de bombo baile continuo
export function iniciarRitmoBombo(callback) {
  detenerRitmoBombo();
  let paso = 0;
  temporizadorBombo = setInterval(() => {
    reproducirGolpeBombo();
    if (paso % 2 === 0) {
      setTimeout(() => reproducirGolpeBombo(), 140);
    }
    paso++;
    if (callback) callback(paso);
  }, 480);
}

export function detenerRitmoBombo() {
  if (temporizadorBombo) {
    clearInterval(temporizadorBombo);
    temporizadorBombo = null;
  }
}

// Sonido sintetizado de lluvia amazónica
export function iniciarLluviaSelva() {
  const ctx = obtenerAudioContext();
  if (!ctx) return;

  detenerLluviaSelva();

  const bufferSize = ctx.sampleRate * 2;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);

  // Ruido blanco
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }

  const whiteNoise = ctx.createBufferSource();
  whiteNoise.buffer = buffer;
  whiteNoise.loop = true;

  // Filtro pasa bajos para simular lluvia sobre hojas
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(800, ctx.currentTime);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.12, ctx.currentTime);

  whiteNoise.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  whiteNoise.start();
  nodoLluvia = { source: whiteNoise, gain };
}

export function detenerLluviaSelva() {
  if (nodoLluvia) {
    try {
      nodoLluvia.source.stop();
      nodoLluvia.source.disconnect();
    } catch {
      // Ignorar si ya estaba detenido
    }
    nodoLluvia = null;
  }
}

// Melodía corta de quena / silbato amazónico
export function reproducirQuenaMelodia() {
  const ctx = obtenerAudioContext();
  if (!ctx) return;

  const notas = [523.25, 587.33, 659.25, 783.99, 659.25]; // Do, Re, Mi, Sol, Mi
  notas.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.22);

    gain.gain.setValueAtTime(0, ctx.currentTime + idx * 0.22);
    gain.gain.linearRampToValueAtTime(0.2, ctx.currentTime + idx * 0.22 + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.22 + 0.22);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(ctx.currentTime + idx * 0.22);
    osc.stop(ctx.currentTime + idx * 0.22 + 0.25);
  });
}

