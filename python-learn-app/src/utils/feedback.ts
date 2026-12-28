// Sound and haptic feedback. Sound uses WebAudio; haptics use Capacitor when native.
import { useAppStore } from "../store/appStore";

let audioCtx: AudioContext | null = null;

function getAudio(): AudioContext | null {
  if (typeof window === "undefined") return null;
  try {
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctor) return null;
    audioCtx = audioCtx ?? new Ctor();
    if (audioCtx.state === "suspended") void audioCtx.resume();
    return audioCtx;
  } catch {
    return null;
  }
}

function tone(
  freq: number,
  startOffset: number,
  duration: number,
  type: OscillatorType = "sine",
  volume = 0.06,
): void {
  const ctx = getAudio();
  if (!ctx) return;
  try {
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  } catch {
    // Audio blocked before user gesture or unsupported; ignore.
  }
}

export function playSuccessSound(): void {
  if (!useAppStore.getState().settings.soundEnabled) return;
  tone(660, 0, 0.14);
  tone(990, 0.1, 0.2);
}

export function playErrorSound(): void {
  if (!useAppStore.getState().settings.soundEnabled) return;
  tone(220, 0, 0.16, "triangle", 0.05);
  tone(165, 0.12, 0.22, "triangle", 0.05);
}

export function playLevelUpSound(): void {
  if (!useAppStore.getState().settings.soundEnabled) return;
  tone(523, 0, 0.16);
  tone(659, 0.1, 0.16);
  tone(784, 0.2, 0.18);
  tone(1047, 0.32, 0.34);
}

export async function vibrate(pattern: number | number[] = 10): Promise<void> {
  if (!useAppStore.getState().settings.hapticsEnabled) return;
  try {
    const { Capacitor } = await import("@capacitor/core");
    if (Capacitor.isNativePlatform()) {
      const { Haptics, ImpactStyle, NotificationType } =
        await import("@capacitor/haptics");
      if (Array.isArray(pattern) && pattern.length > 1) {
        await Haptics.notification({ type: NotificationType.Success });
      } else {
        await Haptics.impact({ style: ImpactStyle.Light });
      }
      return;
    }
  } catch {
    // fall through to the web vibration API
  }
  try {
    navigator.vibrate?.(pattern);
  } catch {
    // desktop browsers do not support vibration
  }
}
