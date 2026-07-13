export default {
  name: 'audio-controller',
  inject: ['eventBus'],
  data() {
    return {
      playing: false,
      audioContext: null,
      masterGain: null,
      intervalId: null,
      noteIndex: 0,
    };
  },
  mounted() {
    this.initAudio();
    document.addEventListener('pointerdown', this.handleFirstInteraction, { once: true });
  },
  beforeUnmount() {
    if (this.intervalId) clearInterval(this.intervalId);
    if (this.audioContext) this.audioContext.close().catch(() => {});
    document.removeEventListener('pointerdown', this.handleFirstInteraction);
  },
  methods: {
    handleFirstInteraction() {
      this.resumeAudio();
    },
    initAudio() {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx || this.audioContext) return;

      this.audioContext = new AudioCtx();
      this.masterGain = this.audioContext.createGain();
      this.masterGain.gain.value = 0.03;
      this.masterGain.connect(this.audioContext.destination);
      this.resumeAudio();
    },
    resumeAudio() {
      if (!this.audioContext) return;
      if (this.audioContext.state === 'suspended') {
        this.audioContext.resume().catch(() => {});
      }
      if (!this.playing) {
        this.playing = true;
        this.startLoop();
      }
    },
    startLoop() {
      if (this.intervalId) return;

      const notes = [220, 261.63, 293.66, 329.63, 392, 349.23, 293.66, 261.63];
      this.intervalId = setInterval(() => {
        if (!this.playing || !this.audioContext || !this.masterGain) return;

        const now = this.audioContext.currentTime;
        const note = notes[this.noteIndex % notes.length];
        this.noteIndex += 1;

        const osc = this.audioContext.createOscillator();
        const gain = this.audioContext.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(note, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.035, now + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.48);

        osc.connect(gain);
        gain.connect(this.masterGain);
        osc.start(now);
        osc.stop(now + 0.5);
      }, 500);
    },
    pauseAudio() {
      this.playing = false;
      if (this.intervalId) {
        clearInterval(this.intervalId);
        this.intervalId = null;
      }
      if (this.audioContext && this.audioContext.state !== 'suspended') {
        this.audioContext.suspend().catch(() => {});
      }
    },
    toggleAudio() {
      if (this.playing) {
        this.pauseAudio();
      } else {
        this.resumeAudio();
      }
    },
  },
  template: /* html */ `
    <div v-if="!eventBus?.isMunchOpen" class="audio-controller">
      <button class="btn btn-sm btn-outline-light" @click="toggleAudio">
        <i :class="playing ? 'bi bi-volume-up' : 'bi bi-volume-mute'" class="me-1"></i>
        {{ playing ? 'Jazz on' : 'Jazz off' }}
      </button>
    </div>
  `,
};
