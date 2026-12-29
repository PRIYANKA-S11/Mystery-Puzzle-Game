/* ==========================================================================
   THE LAST CLUE: Murder at Midnight
   Procedural Web Audio Engine — Noir Atmosphere, Music & SFX
   Zero external audio files required.
   ========================================================================== */

(function (global) {
  'use strict';

  class NoirAudioEngine {
    constructor() {
      this.ctx = null;
      this.masterGain = null;
      this.musicGain = null;
      this.sfxGain = null;
      this.ambientGain = null;

      this.musicMuted = false;
      this.sfxMuted = false;
      this.initialized = false;
      this.musicRunning = false;

      this.chordTimer = null;
      this.melodyStep = 0;
      this.rainNode = null;
      this.droneNodes = [];

      // Load saved mute preferences
      try {
        const prefs = JSON.parse(localStorage.getItem('theLastClue_audio') || '{}');
        this.musicMuted = !!prefs.musicMuted;
        this.sfxMuted = !!prefs.sfxMuted;
      } catch (_) {}
    }

    savePrefs() {
      try {
        localStorage.setItem(
          'theLastClue_audio',
          JSON.stringify({
            musicMuted: this.musicMuted,
            sfxMuted: this.sfxMuted,
          })
        );
      } catch (_) {}
    }

    unlock() {
      if (!this.initialized) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        this.ctx = new AudioCtx();

        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 0.85;
        this.masterGain.connect(this.ctx.destination);

        this.musicGain = this.ctx.createGain();
        this.musicGain.gain.value = this.musicMuted ? 0 : 0.32;
        this.musicGain.connect(this.masterGain);

        this.ambientGain = this.ctx.createGain();
        this.ambientGain.gain.value = this.musicMuted ? 0 : 0.14;
        this.ambientGain.connect(this.masterGain);

        this.sfxGain = this.ctx.createGain();
        this.sfxGain.gain.value = this.sfxMuted ? 0 : 0.55;
        this.sfxGain.connect(this.masterGain);

        this.initialized = true;
      }

      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }

      if (this.initialized && !this.musicRunning) {
        this.startMusic();
      }
    }

    setMusicMuted(muted) {
      this.musicMuted = !!muted;
      this.savePrefs();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      this.musicGain.gain.setTargetAtTime(this.musicMuted ? 0 : 0.32, now, 0.12);
      this.ambientGain.gain.setTargetAtTime(this.musicMuted ? 0 : 0.14, now, 0.15);
    }

    setSfxMuted(muted) {
      this.sfxMuted = !!muted;
      this.savePrefs();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      this.sfxGain.gain.setTargetAtTime(this.sfxMuted ? 0 : 0.55, now, 0.05);
    }

    toggleMusic() {
      this.unlock();
      this.setMusicMuted(!this.musicMuted);
      return this.musicMuted;
    }

    toggleSfx() {
      this.unlock();
      this.setSfxMuted(!this.sfxMuted);
      return this.sfxMuted;
    }

    /* ---------------- Ambient Rain & Noir Drone ---------------- */
    startRain() {
      if (!this.ctx || this.rainNode) return;
      const bufferSize = this.ctx.sampleRate * 3;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + 0.03 * white) / 1.03;
        lastOut = data[i];
        data[i] *= 2.8;
      }

      const source = this.ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 950;
      filter.Q.value = 0.7;

      const highShelf = this.ctx.createBiquadFilter();
      highShelf.type = 'lowpass';
      highShelf.frequency.value = 2100;

      source.connect(filter);
      filter.connect(highShelf);
      highShelf.connect(this.ambientGain);
      source.start();
      this.rainNode = source;
    }

    startDrone() {
      if (!this.ctx || this.droneNodes.length) return;
      const freqs = [55, 82.41]; // Low A1, E2 moody fifth drone
      freqs.forEach((f, idx) => {
        const osc = this.ctx.createOscillator();
        osc.type = idx === 0 ? 'sine' : 'triangle';
        osc.frequency.value = f;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = idx === 0 ? 180 : 240;

        const g = this.ctx.createGain();
        g.gain.value = idx === 0 ? 0.14 : 0.05;

        osc.connect(filter);
        filter.connect(g);
        g.connect(this.musicGain);
        osc.start();
        this.droneNodes.push(osc);
      });
    }

    /* ---------------- Noir Rhodes / Piano Progression ---------------- */
    playPianoNote(freq, time, duration, volume = 0.16) {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const harm = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, time);
      harm.type = 'sine';
      harm.frequency.setValueAtTime(freq * 2, time);

      const harmGain = this.ctx.createGain();
      harmGain.gain.setValueAtTime(0.18, time);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1400, time);
      filter.frequency.exponentialRampToValueAtTime(320, time + duration);

      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.linearRampToValueAtTime(volume, time + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

      osc.connect(filter);
      harm.connect(harmGain);
      harmGain.connect(filter);
      filter.connect(gain);
      gain.connect(this.musicGain);

      osc.start(time);
      harm.start(time);
      osc.stop(time + duration + 0.05);
      harm.stop(time + duration + 0.05);
    }

    startMusic() {
      if (this.musicRunning || !this.ctx) return;
      this.musicRunning = true;
      this.startRain();
      this.startDrone();

      // Haunting Am9 -> Dm9 -> Fmaj7 -> E7b9 noir mystery progression
      const progression = [
        [220.0, 261.63, 329.63, 493.88], // Am9
        [174.61, 220.0, 261.63, 329.63], // Fmaj7
        [146.83, 220.0, 261.63, 329.63], // Dm7
        [164.81, 207.65, 246.94, 349.23], // E7b9
      ];
      const topMotif = [659.25, 0, 587.33, 523.25, 493.88, 0, 523.25, 440.0];

      const scheduleBar = () => {
        if (!this.ctx || !this.musicRunning) return;
        const now = this.ctx.currentTime + 0.08;
        const chordIdx = this.melodyStep % progression.length;
        const chord = progression[chordIdx];

        // Soft arpeggio
        chord.forEach((f, i) => {
          this.playPianoNote(f, now + i * 0.48, 3.1, i === 0 ? 0.17 : 0.11);
        });

        // Subtle high haunted chime melody
        const m1 = topMotif[(this.melodyStep * 2) % topMotif.length];
        const m2 = topMotif[(this.melodyStep * 2 + 1) % topMotif.length];
        if (m1 > 0) this.playPianoNote(m1, now + 1.15, 2.2, 0.07);
        if (m2 > 0) this.playPianoNote(m2, now + 2.45, 2.2, 0.06);

        this.melodyStep += 1;
        this.chordTimer = setTimeout(scheduleBar, 3900);
      };

      scheduleBar();
    }

    /* ---------------- Sound Effects ---------------- */
    playClick() {
      this.unlock();
      if (!this.ctx || this.sfxMuted) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(240, now + 0.055);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.07);
    }

    playPageTurn() {
      this.unlock();
      if (!this.ctx || this.sfxMuted) return;
      const now = this.ctx.currentTime;
      const len = Math.floor(this.ctx.sampleRate * 0.18);
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / len);
      }
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1400, now);
      filter.frequency.exponentialRampToValueAtTime(2800, now + 0.18);
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.sfxGain);
      src.start(now);
    }

    playClueFound() {
      this.unlock();
      if (!this.ctx || this.sfxMuted) return;
      const now = this.ctx.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((f, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = idx % 2 === 0 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(f, now + idx * 0.075);
        gain.gain.setValueAtTime(0.001, now + idx * 0.075);
        gain.gain.linearRampToValueAtTime(0.18, now + idx * 0.075 + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.075 + 0.65);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(now + idx * 0.075);
        osc.stop(now + idx * 0.075 + 0.7);
      });
    }

    playUnlock() {
      this.unlock();
      if (!this.ctx || this.sfxMuted) return;
      const now = this.ctx.currentTime;
      // Mechanical bolt + warm chord
      const thud = this.ctx.createOscillator();
      const thudG = this.ctx.createGain();
      thud.type = 'sawtooth';
      thud.frequency.setValueAtTime(140, now);
      thud.frequency.exponentialRampToValueAtTime(55, now + 0.11);
      thudG.gain.setValueAtTime(0.24, now);
      thudG.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      thud.connect(thudG);
      thudG.connect(this.sfxGain);
      thud.start(now);
      thud.stop(now + 0.15);

      [293.66, 440, 587.33, 739.99].forEach((f, i) => {
        const o = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        o.type = 'triangle';
        o.frequency.setValueAtTime(f, now + 0.14 + i * 0.06);
        g.gain.setValueAtTime(0.001, now + 0.14 + i * 0.06);
        g.gain.linearRampToValueAtTime(0.18, now + 0.16 + i * 0.06);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.9 + i * 0.06);
        o.connect(g);
        g.connect(this.sfxGain);
        o.start(now + 0.14 + i * 0.06);
        o.stop(now + 1.0 + i * 0.06);
      });
    }

    playError() {
      this.unlock();
      if (!this.ctx || this.sfxMuted) return;
      const now = this.ctx.currentTime;
      [190, 155].forEach((f, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(f, now + i * 0.12);
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 500;
        gain.gain.setValueAtTime(0.18, now + i * 0.12);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.12 + 0.22);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(now + i * 0.12);
        osc.stop(now + i * 0.12 + 0.25);
      });
    }

    playThunder() {
      this.unlock();
      if (!this.ctx || this.sfxMuted) return;
      const now = this.ctx.currentTime;
      const len = Math.floor(this.ctx.sampleRate * 1.9);
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        last = (last + 0.05 * w) / 1.05;
        const env = Math.pow(1 - i / len, 1.8) * (i < 4000 ? i / 4000 : 1);
        data[i] = last * 5 * env;
      }
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(220, now);
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.42, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.9);
      src.connect(lp);
      lp.connect(gain);
      gain.connect(this.sfxGain);
      src.start(now);
    }

    playVictory() {
      this.unlock();
      if (!this.ctx || this.sfxMuted) return;
      const now = this.ctx.currentTime;
      const fanfare = [
        [220, 0, 0.9],
        [277.18, 0.18, 0.9],
        [329.63, 0.36, 1.1],
        [440, 0.56, 1.6],
        [554.37, 0.78, 1.7],
        [659.25, 0.96, 2.2],
      ];
      fanfare.forEach(([f, offset, dur]) => {
        const o = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        o.type = 'triangle';
        o.frequency.setValueAtTime(f, now + offset);
        g.gain.setValueAtTime(0.001, now + offset);
        g.gain.linearRampToValueAtTime(0.2, now + offset + 0.04);
        g.gain.exponentialRampToValueAtTime(0.001, now + offset + dur);
        o.connect(g);
        g.connect(this.sfxGain);
        o.start(now + offset);
        o.stop(now + offset + dur + 0.05);
      });
    }

    playGameOver() {
      this.unlock();
      if (!this.ctx || this.sfxMuted) return;
      const now = this.ctx.currentTime;
      // Midnight tolling bell
      [0, 1.05].forEach((offset) => {
        [110, 220, 311.13].forEach((f, i) => {
          const o = this.ctx.createOscillator();
          const g = this.ctx.createGain();
          o.type = i === 0 ? 'sine' : 'triangle';
          o.frequency.setValueAtTime(f, now + offset);
          g.gain.setValueAtTime(i === 0 ? 0.28 : 0.1, now + offset);
          g.gain.exponentialRampToValueAtTime(0.001, now + offset + 1.8);
          o.connect(g);
          g.connect(this.sfxGain);
          o.start(now + offset);
          o.stop(now + offset + 1.85);
        });
      });
    }
  }

  global.NoirAudio = new NoirAudioEngine();
})(window);
