import { useAppStore } from "../store/appStore";

let audioCtx: AudioContext | null = null;

export function playSuccessSound(): void {
  if (!useAppStore.getState().settings.soundEnabled) return;
  try {
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctor) return;
    audioCtx = audioCtx ?? new Ctor();
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(660, now);
    osc.frequency.exponentialRampToValueAtTime(990, now + 0.12);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.22);
  } catch {
    // Audio can be blocked until a user gesture on some browsers; ignore.
  }
}

export function vibrate(pattern: number | number[] = 10): void {
  if (!useAppStore.getState().settings.hapticsEnabled) return;
  try {
    navigator.vibrate?.(pattern);
  } catch {
    // Haptics are unavailable on desktop and some WebViews; ignore.
  }
}
