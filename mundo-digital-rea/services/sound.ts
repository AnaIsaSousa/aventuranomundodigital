
class SoundService {
  private context: AudioContext | null = null;
  private isEnabled: boolean = localStorage.getItem('soundEnabled') !== 'false';

  private initContext() {
    if (!this.context) {
      this.context = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (this.context.state === 'suspended') {
      this.context.resume();
    }
  }

  public setEnabled(enabled: boolean) {
    this.isEnabled = enabled;
    localStorage.setItem('soundEnabled', String(enabled));
  }

  public getEnabled(): boolean {
    return this.isEnabled;
  }

  private playTone(freq: number, type: OscillatorType, duration: number, volume: number = 0.1) {
    if (!this.isEnabled) return;
    this.initContext();
    if (!this.context) return;

    const osc = this.context.createOscillator();
    const gain = this.context.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.context.currentTime);
    
    gain.gain.setValueAtTime(volume, this.context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, this.context.currentTime + duration);

    osc.connect(gain);
    gain.connect(this.context.destination);

    osc.start();
    osc.stop(this.context.currentTime + duration);
  }

  public playClick() {
    this.playTone(800, 'sine', 0.1, 0.05);
  }

  public playPop() {
    this.playTone(400, 'sine', 0.2, 0.1);
    setTimeout(() => this.playTone(600, 'sine', 0.1, 0.05), 50);
  }

  public playSuccess() {
    this.playTone(523.25, 'sine', 0.3, 0.1); // C5
    setTimeout(() => this.playTone(659.25, 'sine', 0.3, 0.1), 100); // E5
    setTimeout(() => this.playTone(783.99, 'sine', 0.4, 0.1), 200); // G5
  }

  public playError() {
    this.playTone(220, 'triangle', 0.3, 0.1); // A3
    setTimeout(() => this.playTone(180, 'triangle', 0.4, 0.1), 150);
  }
}

export const soundService = new SoundService();
