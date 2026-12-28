// Capacitor native glue: status bar, splash, hardware back button, reminders.
import type { NavigateFunction } from "react-router-dom";

export async function isNative(): Promise<boolean> {
  try {
    const { Capacitor } = await import("@capacitor/core");
    return Capacitor.isNativePlatform();
  } catch {
    return false;
  }
}

export async function initNative(): Promise<void> {
  if (!(await isNative())) return;
  try {
    const { StatusBar, Style } = await import("@capacitor/status-bar");
    // Light text on our dark navy background.
    await StatusBar.setStyle({ style: Style.Light });
    await StatusBar.setBackgroundColor({ color: "#0B1120" });
    await StatusBar.setOverlaysWebView({ overlay: false });
  } catch {
    // status bar plugin unavailable
  }
  try {
    const { SplashScreen } = await import("@capacitor/splash-screen");
    await SplashScreen.hide({ fadeOutDuration: 250 });
  } catch {
    // splash plugin unavailable
  }
}

/** Wire the Android hardware back button to history, exiting from home. */
export async function registerBackButton(
  navigate: NavigateFunction,
  getPathname: () => string,
): Promise<() => void> {
  if (!(await isNative())) return () => undefined;
  try {
    const { App } = await import("@capacitor/app");
    const handle = await App.addListener("backButton", ({ canGoBack }) => {
      const path = getPathname();
      if (path === "/home" || path === "/" || path === "/splash") {
        void App.exitApp();
      } else if (canGoBack) {
        navigate(-1);
      } else {
        navigate("/home");
      }
    });
    return () => {
      void handle.remove();
    };
  } catch {
    return () => undefined;
  }
}

export interface ReminderResult {
  ok: boolean;
  message: string;
}

/** Schedule or cancel the optional local daily study reminder (Android/iOS). */
export async function syncStudyReminder(
  enabled: boolean,
  time: string,
): Promise<ReminderResult> {
  if (!(await isNative())) {
    return {
      ok: false,
      message:
        "Daily reminders are delivered by the Android app. Your preference is saved and will apply there.",
    };
  }
  try {
    const { LocalNotifications } =
      await import("@capacitor/local-notifications");
    await LocalNotifications.cancel({ notifications: [{ id: 1001 }] });
    if (!enabled) return { ok: true, message: "Daily reminder turned off." };
    const permission = await LocalNotifications.checkPermissions();
    if (permission.display !== "granted") {
      const requested = await LocalNotifications.requestPermissions();
      if (requested.display !== "granted") {
        return {
          ok: false,
          message:
            "Notification permission was denied. Enable it in system settings to get reminders.",
        };
      }
    }
    const [hourStr, minuteStr] = time.split(":");
    const hour = Math.min(23, Math.max(0, Number(hourStr) || 19));
    const minute = Math.min(59, Math.max(0, Number(minuteStr) || 0));
    await LocalNotifications.schedule({
      notifications: [
        {
          id: 1001,
          title: "Time for your Python quest",
          body: "A few minutes of practice keeps your streak alive.",
          schedule: {
            on: { hour, minute },
            allowWhileIdle: true,
            repeats: true,
          },
        },
      ],
    });
    return {
      ok: true,
      message: `Daily reminder set for ${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}.`,
    };
  } catch (err) {
    return {
      ok: false,
      message:
        err instanceof Error ? err.message : "Could not update reminders.",
    };
  }
}
