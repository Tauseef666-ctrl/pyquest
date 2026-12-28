// Themed skins anchored on Python blue + yellow over deep navy surfaces.
export interface Theme {
  id: string;
  name: string;
  blurb: string;
  accent: string;
  accentSoft: string;
  accent2: string;
  bg: string;
  surface: string;
  xpRequired: number;
}

export const THEMES: Theme[] = [
  {
    id: "default",
    name: "Python Blueprint",
    blurb: "Python blue and signal yellow on deep navy.",
    accent: "#63B3F0",
    accentSoft: "#4B8BBE",
    accent2: "#FFD43B",
    bg: "#0B1120",
    surface: "#141D33",
    xpRequired: 0,
  },
  {
    id: "cobalt",
    name: "Cobalt Deep",
    blurb: "Brighter cobalt with electric cyan highlights.",
    accent: "#5CA8FF",
    accentSoft: "#3B82F6",
    accent2: "#38D9E8",
    bg: "#080E1C",
    surface: "#111C36",
    xpRequired: 500,
  },
  {
    id: "ember",
    name: "Gold Ember",
    blurb: "Golden yellow leads with warm amber accents.",
    accent: "#FFC83D",
    accentSoft: "#F59E0B",
    accent2: "#7CC4FA",
    bg: "#120F0A",
    surface: "#1E1820",
    xpRequired: 1000,
  },
  {
    id: "violet",
    name: "Royal Night",
    blurb: "Indigo night sky with lavender and gold.",
    accent: "#A78BFA",
    accentSoft: "#7C5CFA",
    accent2: "#FFD43B",
    bg: "#0D0B1F",
    surface: "#1A1740",
    xpRequired: 2000,
  },
  {
    id: "terminal",
    name: "Classic Terminal",
    blurb: "High-contrast ink black with Python blue and yellow.",
    accent: "#4B8BBE",
    accentSoft: "#3776AB",
    accent2: "#FFD43B",
    bg: "#07090D",
    surface: "#121722",
    xpRequired: 3000,
  },
];

export const themes: Record<string, Theme> = Object.fromEntries(
  THEMES.map((t) => [t.id, t]),
);
export const themesArray = THEMES;

export function getTheme(id: string): Theme {
  return themes[id] ?? themes.default;
}

function channelLuminance(hex: string): number {
  const raw = hex.replace("#", "");
  const full =
    raw.length === 3
      ? raw
          .split("")
          .map((c) => c + c)
          .join("")
      : raw;
  const channels = [0, 2, 4].map((offset) => {
    const value = parseInt(full.slice(offset, offset + 2), 16) / 255;
    return value <= 0.03928
      ? value / 12.92
      : Math.pow((value + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

/** Pick dark or white text for a background colour, whichever has more contrast. */
export function contrastForeground(hex: string): string {
  const lum = channelLuminance(hex);
  const darkContrast = (lum + 0.05) / 0.05;
  const lightContrast = 1.05 / (lum + 0.05);
  return darkContrast >= lightContrast ? "#08101F" : "#FFFFFF";
}

export function applyThemeVars(
  themeId: string,
  root: HTMLElement = document.documentElement,
): void {
  const t = getTheme(themeId);
  root.style.setProperty("--accent", t.accent);
  root.style.setProperty("--accent-strong", t.accentSoft);
  root.style.setProperty("--accent-2", t.accent2);
  root.style.setProperty("--bg-primary", t.bg);
  root.style.setProperty("--bg-surface", t.surface);
  root.style.setProperty("--on-accent", contrastForeground(t.accent));
  root.style.setProperty("--on-accent-2", contrastForeground(t.accent2));
  root.dataset.theme = t.id;
}
