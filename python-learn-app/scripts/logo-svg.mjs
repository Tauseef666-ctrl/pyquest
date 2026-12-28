// Single source of truth for PyQuest vector art. Mirrors src/components/Logo.tsx.
import { PY_BLUE_D, PY_YELLOW_D } from "./python-mark.mjs";

// Official mark bounding box is roughly x 7.4..124.7, y 6.3..116.9.
const MARK_VB = "7 6 118 111";
const SNAKE_BLUE = "#3776AB";
const SNAKE_BLUE_LIGHT = "#5A9FD4";
const SNAKE_YELLOW = "#FFD43B";
const INK = "#0A0B0E";
const NAVY = "#0B1220";
const WHITE = "#FFFFFF";

function gradients(prefix) {
  return `
  <defs>
    <linearGradient id="${prefix}blue" x1="0.15" y1="0.1" x2="0.85" y2="0.95">
      <stop offset="0" stop-color="${SNAKE_BLUE_LIGHT}"/>
      <stop offset="1" stop-color="#2F6E9E"/>
    </linearGradient>
    <linearGradient id="${prefix}yellow" x1="0.1" y1="0.05" x2="0.9" y2="0.95">
      <stop offset="0" stop-color="#FFE066"/>
      <stop offset="1" stop-color="${SNAKE_YELLOW}"/>
    </linearGradient>
  </defs>`;
}

/** Just the two-tone Python mark, scaled into a square box. */
export function markSvg({
  x = 0,
  y = 0,
  size = 100,
  mono = false,
  prefix = "m",
}) {
  const fillBlue = mono ? WHITE : `url(#${prefix}blue)`;
  const fillYellow = mono ? WHITE : `url(#${prefix}yellow)`;
  return `${mono ? "" : gradients(prefix)}
  <svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="${MARK_VB}" aria-hidden="true">
    <path d="${PY_BLUE_D}" fill="${fillBlue}"/>
    <path d="${PY_YELLOW_D}" fill="${fillYellow}"/>
  </svg>`;
}

function wordmark({ cx, y, size, fill = WHITE }) {
  return `<text x="${cx}" y="${y}" text-anchor="middle" font-family="Manrope, sans-serif" font-weight="800" font-size="${size}" letter-spacing="${-size * 0.035}" fill="${fill}">pyquest</text>`;
}

/** Full app icon: black rounded square + white disc + Python mark + wordmark. */
export function iconSvg({
  size = 1024,
  rounded = true,
  wordmark: showWord = true,
  disc = true,
} = {}) {
  const s = size;
  const bg = rounded
    ? `<rect x="0" y="0" width="${s}" height="${s}" rx="${s * 0.225}" fill="${INK}"/>
       <rect x="${s * 0.012}" y="${s * 0.012}" width="${s * 0.976}" height="${s * 0.976}" rx="${s * 0.215}" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="${s * 0.004}"/>`
    : `<rect width="${s}" height="${s}" fill="${INK}"/>`;
  const cy = s * (showWord ? 0.39 : 0.5);
  const r = s * 0.252;
  const mark = s * 0.33;
  const inner = `
    ${disc ? `<circle cx="${s / 2}" cy="${cy}" r="${r}" fill="${WHITE}"/>` : ""}
    ${markSvg({ x: s / 2 - mark / 2, y: cy - mark / 2, size: mark, prefix: `i${s}` })}
    ${showWord ? wordmark({ cx: s / 2, y: s * 0.8, size: s * 0.15 }) : ""}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 ${s} ${s}">${bg}${inner}</svg>`;
}

/** Maskable PWA icon: full-bleed dark background, art kept inside the 80% safe zone. */
export function maskableSvg(size = 512) {
  const s = size;
  const cy = s * 0.45;
  const r = s * 0.2;
  const mark = s * 0.26;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 ${s} ${s}">
    <rect width="${s}" height="${s}" fill="${INK}"/>
    <circle cx="${s / 2}" cy="${cy}" r="${r}" fill="${WHITE}"/>
    ${markSvg({ x: s / 2 - mark / 2, y: cy - mark / 2, size: mark, prefix: "mk" })}
    ${wordmark({ cx: s / 2, y: s * 0.74, size: s * 0.115 })}
  </svg>`;
}

/** Round legacy launcher icon. */
export function roundIconSvg(size = 192) {
  const s = size;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 ${s} ${s}">
    <circle cx="${s / 2}" cy="${s / 2}" r="${s / 2}" fill="${INK}"/>
    <circle cx="${s / 2}" cy="${s * 0.42}" r="${s * 0.255}" fill="${WHITE}"/>
    ${markSvg({ x: s / 2 - s * 0.16, y: s * 0.42 - s * 0.16, size: s * 0.32, prefix: "r" })}
    ${wordmark({ cx: s / 2, y: s * 0.8, size: s * 0.135 })}
  </svg>`;
}

/** Android adaptive icon foreground (108dp canvas, art inside the 66dp safe zone). */
export function adaptiveForegroundSvg(size = 432) {
  const s = size;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 ${s} ${s}">
    <circle cx="${s / 2}" cy="${s / 2}" r="${s * 0.262}" fill="${WHITE}"/>
    ${markSvg({ x: s / 2 - s * 0.16, y: s / 2 - s * 0.16, size: s * 0.32, prefix: "af" })}
  </svg>`;
}

/** Android 13+ themed icon layer: single-colour alpha mask. */
export function monochromeSvg(size = 432) {
  const s = size;
  const mark = s * 0.55;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 ${s} ${s}">
    ${markSvg({ x: s / 2 - mark / 2, y: s / 2 - mark / 2, size: mark, mono: true, prefix: "mo" })}
  </svg>`;
}

/** Android 12+ system splash icon (288dp canvas, circular mask friendly). */
export function splashIconSvg(size = 288) {
  const s = size;
  const cy = s / 2;
  const r = s * 0.36;
  const mark = s * 0.46;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 ${s} ${s}">
    <circle cx="${s / 2}" cy="${cy}" r="${r}" fill="${WHITE}"/>
    ${markSvg({ x: s / 2 - mark / 2, y: cy - mark / 2, size: mark, prefix: "sp" })}
  </svg>`;
}

/** Legacy Capacitor splash artwork (square, centered logo on the navy canvas). */
export function splashArtSvg({ width = 1920, height = 1920 } = {}) {
  const w = width;
  const h = height;
  const logo = Math.min(w, h) * 0.34;
  const x = w / 2 - logo / 2;
  const y = h / 2 - logo / 2 - logo * 0.04;
  const rx = logo * 0.225;
  const glow = `<defs>
    <radialGradient id="glow" cx="0.5" cy="0.42" r="0.55">
      <stop offset="0" stop-color="#3776AB" stop-opacity="0.35"/>
      <stop offset="0.55" stop-color="#3776AB" stop-opacity="0.08"/>
      <stop offset="1" stop-color="${NAVY}" stop-opacity="0"/>
    </radialGradient>
  </defs>`;
  const circleR = logo * 0.252;
  const cy = y + logo * 0.39;
  const mark = logo * 0.33;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    ${glow}
    <rect width="${w}" height="${h}" fill="${NAVY}"/>
    <rect width="${w}" height="${h}" fill="url(#glow)"/>
    <rect x="${x}" y="${y}" width="${logo}" height="${logo}" rx="${rx}" fill="${INK}" stroke="rgba(255,255,255,0.08)" stroke-width="${logo * 0.004}"/>
    <circle cx="${x + logo / 2}" cy="${cy}" r="${circleR}" fill="${WHITE}"/>
    ${markSvg({ x: x + logo / 2 - mark / 2, y: cy - mark / 2, size: mark, prefix: "sa" })}
    ${wordmark({ cx: x + logo / 2, y: y + logo * 0.8, size: logo * 0.15 })}
    <text x="${w / 2}" y="${y + logo + logo * 0.24}" text-anchor="middle" font-family="Manrope, sans-serif" font-weight="600" font-size="${logo * 0.075}" letter-spacing="${logo * 0.012}" fill="rgba(226,232,240,0.62)">Learn Python by questing</text>
  </svg>`;
}

/** Simple brand mark (disc + snake) used in the app header. Transparent background. */
export function brandMarkSvg(size = 64) {
  const s = size;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 ${s} ${s}">
    <rect width="${s}" height="${s}" rx="${s * 0.26}" fill="${INK}"/>
    <circle cx="${s / 2}" cy="${s / 2}" r="${s * 0.36}" fill="${WHITE}"/>
    ${markSvg({ x: s / 2 - s * 0.24, y: s / 2 - s * 0.24, size: s * 0.48, prefix: "bm" })}
  </svg>`;
}
