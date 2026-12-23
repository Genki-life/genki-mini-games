// Lightweight Web Audio API sound effects (no external files required)
class SoundFX {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  unlock() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }

  _beep(freq, duration = 0.08, type = "sine", gainVal = 0.09, freqEnd = null) {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (freqEnd) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration);
    }
    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.01);
  }

  punch() {
    this._beep(160, 0.11, "triangle", 0.16, 48);
    this._beep(420, 0.05, "square", 0.03, 180);
  }

  combo() {
    this._beep(520, 0.07, "triangle", 0.1, 780);
    setTimeout(() => this._beep(780, 0.09, "triangle", 0.09, 1040), 55);
  }

  deflect() {
    this._beep(360, 0.09, "sine", 0.12, 740);
  }

  hit() {
    this._beep(130, 0.14, "sawtooth", 0.08, 60);
  }

  greenLight() {
    this._beep(523.25, 0.12, "sine", 0.08, 659.25);
  }

  redLight() {
    this._beep(260, 0.18, "sawtooth", 0.08, 170);
  }

  caught() {
    this._beep(180, 0.28, "sawtooth", 0.12, 75);
  }

  calmTick() {
    this._beep(392, 0.12, "sine", 0.045, 440);
  }

  win() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
      setTimeout(() => this._beep(f, 0.16, "triangle", 0.09), idx * 90);
    });
  }
}

window.sfx = new SoundFX();
