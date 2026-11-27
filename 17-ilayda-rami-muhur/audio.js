/**
 * Procedural Ambient Audio Generator (Neoclassical Piano & Cello Atmosphere)
 * Inspired by "Telunts - Elegy"
 * Uses Web Audio API for zero-external dependency, high-fidelity ambient sound
 */

class AmbientMusicEngine {
  constructor() {
    this.audioCtx = null;
    this.isPlaying = false;
    this.masterGain = null;
    this.reverbNode = null;
    this.timerId = null;
    this.noteStep = 0;
    this.initialized = false;

    // Chord Progression in E minor / G major neoclassical aesthetic (like Elegy)
    // Notes in Hz for ambient piano and warm cello drone
    this.chords = [
      // Em9 (E, B, G, F#)
      { bass: 82.41, pad: [164.81, 246.94, 392.00, 739.99], melody: [659.25, 739.99, 587.33, 493.88] },
      // Cmaj7 (C, G, E, B)
      { bass: 65.41, pad: [130.81, 196.00, 329.63, 493.88], melody: [523.25, 659.25, 783.99, 659.25] },
      // G (G, D, B, D)
      { bass: 98.00, pad: [196.00, 293.66, 493.88, 587.33], melody: [783.99, 587.33, 493.88, 392.00] },
      // Dadd9 / F# (F#, A, D, E)
      { bass: 73.42, pad: [146.83, 220.00, 293.66, 659.25], melody: [587.33, 659.25, 493.88, 440.00] }
    ];
    this.currentChordIndex = 0;
  }

  init() {
    if (this.initialized) return;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.audioCtx = new AudioContext();

      // Master Gain
      this.masterGain = this.audioCtx.createGain();
      this.masterGain.gain.setValueAtTime(0.01, this.audioCtx.currentTime);

      // Reverb / Convolver Simulator using dynamic noise impulse
      this.reverbNode = this.createReverbBuffer(this.audioCtx);
      
      // Low pass filter for soft, warm tone
      this.filter = this.audioCtx.createBiquadFilter();
      this.filter.type = 'lowpass';
      this.filter.frequency.setValueAtTime(2200, this.audioCtx.currentTime);

      this.masterGain.connect(this.filter);
      this.filter.connect(this.reverbNode);
      this.reverbNode.connect(this.audioCtx.destination);
      this.filter.connect(this.audioCtx.destination); // Dry + Wet mix

      this.initialized = true;
    } catch (e) {
      console.warn('Web Audio API not supported or blocked:', e);
    }
  }

  createReverbBuffer(ctx) {
    const convolver = ctx.createConvolver();
    const rate = ctx.sampleRate;
    const length = rate * 2.8; // 2.8s lush tail
    const decay = 2.0;
    const impulse = ctx.createBuffer(2, length, rate);
    const left = impulse.getChannelData(0);
    const right = impulse.getChannelData(1);

    for (let i = 0; i < length; i++) {
      const n = i / length;
      const factor = Math.pow(1 - n, decay);
      left[i] = ((Math.random() * 2) - 1) * factor * 0.4;
      right[i] = ((Math.random() * 2) - 1) * factor * 0.4;
    }
    convolver.buffer = impulse;
    return convolver;
  }

  playNote(freq, time, duration, type = 'sine', gainVal = 0.15) {
    if (!this.audioCtx) return;
    const osc = this.audioCtx.createOscillator();
    const gain = this.audioCtx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, time);

    // Subtle human pitch drift
    osc.detune.setValueAtTime((Math.random() - 0.5) * 6, time);

    // ADSR Envelope
    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(gainVal, time + 0.08);
    gain.gain.exponentialRampToValueAtTime(gainVal * 0.4, time + duration * 0.4);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(time);
    osc.stop(time + duration);
  }

  playWarmPad(freq, time, duration) {
    if (!this.audioCtx) return;
    const osc = this.audioCtx.createOscillator();
    const gain = this.audioCtx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, time);

    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(0.04, time + 1.2);
    gain.gain.linearRampToValueAtTime(0, time + duration);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(time);
    osc.stop(time + duration);
  }

  scheduleBar() {
    if (!this.isPlaying || !this.audioCtx) return;

    const now = this.audioCtx.currentTime;
    const chord = this.chords[this.currentChordIndex];
    const barDuration = 4.2; // 4.2 seconds per chord cycle

    // Play cello bass drone
    this.playWarmPad(chord.bass, now, barDuration + 0.5);
    
    // Play warm string pads
    chord.pad.forEach((note) => {
      this.playWarmPad(note, now + 0.1, barDuration + 0.8);
    });

    // Play delicate piano arpeggio
    chord.melody.forEach((note, idx) => {
      const delay = idx * (barDuration / 4.5) + (Math.random() * 0.05);
      this.playNote(note, now + delay, 2.2, 'sine', 0.08);
    });

    this.currentChordIndex = (this.currentChordIndex + 1) % this.chords.length;

    this.timerId = setTimeout(() => {
      this.scheduleBar();
    }, (barDuration - 0.2) * 1000);
  }

  play() {
    if (!this.initialized) this.init();
    if (!this.audioCtx) return;

    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }

    this.isPlaying = true;
    this.masterGain.gain.cancelScheduledValues(this.audioCtx.currentTime);
    this.masterGain.gain.linearRampToValueAtTime(0.45, this.audioCtx.currentTime + 1.5);

    this.scheduleBar();
  }

  pause() {
    if (!this.audioCtx || !this.isPlaying) return;
    this.isPlaying = false;
    clearTimeout(this.timerId);

    this.masterGain.gain.cancelScheduledValues(this.audioCtx.currentTime);
    this.masterGain.gain.linearRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.6);
  }

  toggle() {
    if (this.isPlaying) {
      this.pause();
      return false;
    } else {
      this.play();
      return true;
    }
  }
}

window.ambientMusic = new AmbientMusicEngine();
