/* Efectos de sonido generados con Web Audio API (sin archivos) */
let ctx = null;

function getCtx() {
    if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) ctx = new AC();
    }
    return ctx;
}

function tone(freq, duration = 0.15, type = "sine", gainVal = 0.15, delay = 0) {
    const c = getCtx();
    if (!c) return;
    if (c.state === "suspended") c.resume();
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, c.currentTime + delay);
    gain.gain.setValueAtTime(0, c.currentTime + delay);
    gain.gain.linearRampToValueAtTime(gainVal, c.currentTime + delay + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + delay + duration);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(c.currentTime + delay);
    osc.stop(c.currentTime + delay + duration + 0.02);
}

export const Sound = {
    click() { tone(520, 0.08, "sine", 0.08); },
    success() {
        tone(523.25, 0.12, "sine", 0.12, 0);
        tone(659.25, 0.12, "sine", 0.12, 0.1);
        tone(783.99, 0.22, "sine", 0.12, 0.2);
    },
    error() {
        tone(196, 0.18, "sawtooth", 0.1, 0);
        tone(146.83, 0.22, "sawtooth", 0.1, 0.12);
    },
    victory() {
        const notes = [523.25, 659.25, 783.99, 1046.5];
        notes.forEach((n, i) => tone(n, 0.25, "triangle", 0.12, i * 0.12));
    },
    unlock() {
        tone(880, 0.1, "sine", 0.1, 0);
        tone(1174.66, 0.15, "sine", 0.1, 0.08);
    }
};