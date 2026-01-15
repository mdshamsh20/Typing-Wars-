class SoundManager {
    constructor() {
        this.context = null;
        this.masterGain = null;
    }

    init() {
        if (this.context) return;
        this.context = new (window.AudioContext || window.webkitAudioContext)();
        this.masterGain = this.context.createGain();
        this.masterGain.gain.setValueAtTime(0.3, this.context.currentTime);
        this.masterGain.connect(this.context.destination);
    }

    playKeySound(type = 'regular') {
        if (!this.context) this.init();
        if (this.context.state === 'suspended') {
            this.context.resume();
        }

        const now = this.context.currentTime;

        // 1. Tactile Click (High frequency spike)
        const oscillator = this.context.createOscillator();
        const clickGain = this.context.createGain();

        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(800 + Math.random() * 400, now);
        oscillator.frequency.exponentialRampToValueAtTime(100, now + 0.04);

        clickGain.gain.setValueAtTime(0.5, now);
        clickGain.gain.exponentialRampToValueAtTime(0.01, now + 0.04);

        oscillator.connect(clickGain);
        clickGain.connect(this.masterGain);

        oscillator.start(now);
        oscillator.stop(now + 0.04);

        // 2. Mechanical "Thock" (Lower frequency resonance)
        const thockOsc = this.context.createOscillator();
        const thockGain = this.context.createGain();

        thockOsc.type = 'triangle';
        const baseFreq = type === 'large' ? 100 : 150;
        thockOsc.frequency.setValueAtTime(baseFreq + Math.random() * 50, now);

        thockGain.gain.setValueAtTime(0.3, now);
        thockGain.gain.exponentialRampToValueAtTime(0.01, now + 0.08);

        thockOsc.connect(thockGain);
        thockGain.connect(this.masterGain);

        thockOsc.start(now);
        thockOsc.stop(now + 0.08);

        // 3. Noise Burst (The scratchy mechanical feel)
        const bufferSize = this.context.sampleRate * 0.02;
        const buffer = this.context.createBuffer(1, bufferSize, this.context.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
        }

        const noise = this.context.createBufferSource();
        noise.buffer = buffer;
        const noiseGain = this.context.createGain();
        const noiseFilter = this.context.createBiquadFilter();

        noiseFilter.type = 'bandpass';
        noiseFilter.frequency.setValueAtTime(2000, now);
        noiseFilter.Q.setValueAtTime(1, now);

        noiseGain.gain.setValueAtTime(0.1, now);
        noiseGain.gain.exponentialRampToValueAtTime(0.01, now + 0.02);

        noise.connect(noiseFilter);
        noiseFilter.connect(noiseGain);
        noiseGain.connect(this.masterGain);

        noise.start(now);
    }

    playErrorSound() {
        if (!this.context) this.init();
        const now = this.context.currentTime;

        const osc = this.context.createOscillator();
        const gain = this.context.createGain();

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(100, now);
        osc.frequency.linearRampToValueAtTime(50, now + 0.2);

        gain.gain.setValueAtTime(0.2, now);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.2);

        osc.connect(gain);
        gain.connect(this.masterGain);

        osc.start(now);
        osc.stop(now + 0.2);
    }
}

export const soundManager = new SoundManager();
