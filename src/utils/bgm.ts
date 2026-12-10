// Looping Background Music (BGM) Controller
// Uses the bundled public/audio/bgm.mp3 track and respects browser autoplay policies (OFF by default).

class BGMController {
  private audio: HTMLAudioElement | null = null;
  private playing = false;
  private listeners: Set<(playing: boolean) => void> = new Set();

  private ensureAudio(): HTMLAudioElement | null {
    if (typeof window === 'undefined') return null;
    if (!this.audio) {
      const base = import.meta.env.BASE_URL || './';
      const src = `${base.endsWith('/') ? base : `${base}/`}audio/bgm.mp3`;
      const el = new Audio(src);
      el.loop = true;
      el.preload = 'metadata';
      el.volume = 0.38;
      el.addEventListener('pause', () => {
        if (this.playing) {
          this.playing = false;
          this.notify();
        }
      });
      el.addEventListener('play', () => {
        if (!this.playing) {
          this.playing = true;
          this.notify();
        }
      });
      this.audio = el;
    }
    return this.audio;
  }

  private notify(): void {
    this.listeners.forEach((fn) => fn(this.playing));
  }

  public isPlaying(): boolean {
    return this.playing;
  }

  public subscribe(fn: (playing: boolean) => void): () => void {
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  }

  public async play(): Promise<boolean> {
    const audio = this.ensureAudio();
    if (!audio) return false;
    try {
      await audio.play();
      this.playing = true;
      this.notify();
      return true;
    } catch {
      this.playing = false;
      this.notify();
      return false;
    }
  }

  public pause(): void {
    if (this.audio) {
      this.audio.pause();
    }
    this.playing = false;
    this.notify();
  }

  public async toggle(): Promise<boolean> {
    if (this.playing) {
      this.pause();
      return false;
    }
    return this.play();
  }
}

export const bgm = new BGMController();
