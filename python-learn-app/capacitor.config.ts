import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.pyquest.game",
  appName: "PyQuest",
  webDir: "dist",
  backgroundColor: "#0B1120",
  android: {
    backgroundColor: "#0B1120",
    allowMixedContent: false,
    webContentsDebuggingEnabled: false,
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 500,
      launchAutoHide: false,
      backgroundColor: "#0B1120",
      androidScaleType: "CENTER_CROP",
      showSpinner: false,
      androidSplashResourceName: "splash",
      splashFullScreen: true,
      splashImmersive: false,
    },
    StatusBar: {
      style: "DARK",
      backgroundColor: "#0B1120",
      overlaysWebView: false,
    },
    LocalNotifications: {
      smallIcon: "ic_stat_pyquest",
      iconColor: "#4B8BBE",
    },
  },
};

export default config;
