// Web Audio API Alarm Sound Synthesizer for Fraud Detection

export function playFraudAlarmSound(durationSeconds: number = 3) {
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;

    const audioCtx = new AudioContextClass();
    const now = audioCtx.currentTime;

    // Dual alternating siren frequencies
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'sawtooth';

    // Modulate frequency between 700Hz and 1300Hz every 250ms
    const totalBeeps = durationSeconds * 4;
    for (let i = 0; i < totalBeeps; i++) {
      const time = now + (i * 0.25);
      const freq = i % 2 === 0 ? 1200 : 700;
      osc.frequency.setValueAtTime(freq, time);
    }

    // Volume envelope
    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + durationSeconds);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    osc.stop(now + durationSeconds);
  } catch (err) {
    console.warn('Failed to play alarm sound:', err);
  }
}
