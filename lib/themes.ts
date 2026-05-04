export interface Theme {
  id: string;
  name: string;
  description: string;
  emoji: string;
  colors: {
    bg: string;
    surface: string;
    text: string;
    textMuted: string;
    accent: string;
    accent2: string;
    border: string;
    cardBg: string;
  };
  fonts: {
    display: string;
    body: string;
    mono: string;
  };
  borderRadius: string;
  shadows: {
    card: string;
    button: string;
  };
  effects: {
    grain?: boolean;
    scanlines?: boolean;
    glow?: boolean;
    glass?: boolean;
  };
  decorations: {
    noiseOpacity: number;
    dotPattern?: boolean;
    gridPattern?: boolean;
    starField?: boolean;
  };
}

export const themes: Theme[] = [
  {
    id: "cyberdeck",
    name: "Cyberdeck",
    description: "Amber phosphor terminal vibes",
    emoji: "📟",
    colors: {
      bg: "#0a0a0f",
      surface: "#111118",
      text: "#ffb000",
      textMuted: "#8b6914",
      accent: "#ffb000",
      accent2: "#ff6600",
      border: "#ffb00040",
      cardBg: "#111118",
    },
    fonts: {
      display: "'VT323', monospace",
      body: "'Share Tech Mono', monospace",
      mono: "'VT323', monospace",
    },
    borderRadius: "0px",
    shadows: {
      card: "0 0 20px #ffb00030, inset 0 0 40px #ffb00010",
      button: "0 0 10px #ffb00050",
    },
    effects: { scanlines: true, glow: true },
    decorations: { noiseOpacity: 0.08, gridPattern: true },
  },
  {
    id: "vaporwave",
    name: "Vaporwave",
    description: "Retro sunset grid aesthetics",
    emoji: "🌅",
    colors: {
      bg: "#1a0b2e",
      surface: "#240e3b",
      text: "#ff71ce",
      textMuted: "#b967c7",
      accent: "#01cdfe",
      accent2: "#05ffa1",
      border: "#ff71ce50",
      cardBg: "#240e3bcc",
    },
    fonts: {
      display: "'Orbitron', sans-serif",
      body: "'Rajdhani', sans-serif",
      mono: "'Share Tech Mono', monospace",
    },
    borderRadius: "4px",
    shadows: {
      card: "0 8px 32px #ff71ce20, 0 0 0 1px #ff71ce30",
      button: "0 0 20px #01cdfe60",
    },
    effects: { glow: true, glass: true },
    decorations: { noiseOpacity: 0.05, gridPattern: true },
  },
  {
    id: "editorial",
    name: "Editorial",
    description: "Refined magazine elegance",
    emoji: "📰",
    colors: {
      bg: "#f5f0e8",
      surface: "#ffffff",
      text: "#1a1a1a",
      textMuted: "#6b6b6b",
      accent: "#c41e3a",
      accent2: "#1a1a1a",
      border: "#1a1a1a20",
      cardBg: "#ffffff",
    },
    fonts: {
      display: "'Playfair Display', serif",
      body: "'Source Serif 4', serif",
      mono: "'JetBrains Mono', monospace",
    },
    borderRadius: "0px",
    shadows: {
      card: "0 1px 3px rgba(0,0,0,0.12), 0 8px 24px rgba(0,0,0,0.08)",
      button: "none",
    },
    effects: {},
    decorations: { noiseOpacity: 0.03, dotPattern: true },
  },
  {
    id: "brutalist",
    name: "Brutalist",
    description: "Raw concrete and stark reality",
    emoji: "🏗️",
    colors: {
      bg: "#e8e8e8",
      surface: "#f0f0f0",
      text: "#000000",
      textMuted: "#444444",
      accent: "#ff0000",
      accent2: "#000000",
      border: "#000000",
      cardBg: "#ffffff",
    },
    fonts: {
      display: "'Archivo Black', sans-serif",
      body: "'Arial Black', sans-serif",
      mono: "'Courier New', monospace",
    },
    borderRadius: "0px",
    shadows: {
      card: "8px 8px 0px #000000",
      button: "4px 4px 0px #000000",
    },
    effects: {},
    decorations: { noiseOpacity: 0.06 },
  },
  {
    id: "candy",
    name: "Candy Pop",
    description: "Soft pastel kawaii dream",
    emoji: "🍬",
    colors: {
      bg: "#fff0f5",
      surface: "#ffffff",
      text: "#4a4a6a",
      textMuted: "#8888aa",
      accent: "#ff6b9d",
      accent2: "#a8e6cf",
      border: "#ff6b9d40",
      cardBg: "#ffffffcc",
    },
    fonts: {
      display: "'Fredoka One', cursive",
      body: "'Quicksand', sans-serif",
      mono: "'JetBrains Mono', monospace",
    },
    borderRadius: "24px",
    shadows: {
      card: "0 20px 60px #ff6b9d20, 0 8px 24px rgba(0,0,0,0.06)",
      button: "0 8px 24px #ff6b9d40",
    },
    effects: { glass: true },
    decorations: { noiseOpacity: 0.02 },
  },
  {
    id: "cosmos",
    name: "Cosmos",
    description: "Deep space elegance and gold",
    emoji: "🌌",
    colors: {
      bg: "#050508",
      surface: "#0a0a12",
      text: "#e8dcc4",
      textMuted: "#7a7060",
      accent: "#c9a227",
      accent2: "#4a90d9",
      border: "#c9a22730",
      cardBg: "#0a0a1299",
    },
    fonts: {
      display: "'Cinzel', serif",
      body: "'Lato', sans-serif",
      mono: "'JetBrains Mono', monospace",
    },
    borderRadius: "8px",
    shadows: {
      card: "0 0 40px #c9a22715, 0 8px 32px rgba(0,0,0,0.4)",
      button: "0 0 20px #c9a22730",
    },
    effects: { glow: true, glass: true },
    decorations: { noiseOpacity: 0.08, starField: true },
  },
];

export const defaultTheme = themes[0];
