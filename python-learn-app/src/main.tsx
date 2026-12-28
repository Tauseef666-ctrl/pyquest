import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";
import { initNative, registerBackButton } from "./utils/native";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter
      basename={import.meta.env.BASE_URL.replace(/\/$/, "") || "/"}
    >
      <App />
    </BrowserRouter>
  </StrictMode>,
);

void initNative();

// Native hardware back button: return through history, exit from Home.
let pathname = window.location.pathname;
const originalPush = window.history.pushState.bind(window.history);
const originalReplace = window.history.replaceState.bind(window.history);
window.history.pushState = (...args) => {
  originalPush(...args);
  pathname = window.location.pathname;
};
window.history.replaceState = (...args) => {
  originalReplace(...args);
  pathname = window.location.pathname;
};
window.addEventListener("popstate", () => {
  pathname = window.location.pathname;
});

// Service worker gives the PWA an offline app shell + offline Python runtime.
if ("serviceWorker" in navigator && import.meta.env.PROD) {
  window.addEventListener("load", () => {
    const base = import.meta.env.BASE_URL || "/";
    navigator.serviceWorker
      .register(`${base}sw.js`, { scope: base })
      .catch(() => {
        // Offline support is progressive; the app still works online.
      });
  });
}

export async function hookNativeNavigation(
  navigate: (to: string | number) => void,
): Promise<() => void> {
  return registerBackButton(navigate as never, () => pathname);
}
