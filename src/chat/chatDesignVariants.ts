/**
 * 5 пресетов фона/шапки/пузырей чата. Нижняя панель всегда **светлая** (см. COMPOSER_LIGHT + composerSkin).
 * Web: одиночный ⌘ — следующий пресет (UI переключателя нет).
 */
export type ChatDesignTokens = {
  key: string;
  short: string;
  bgGradient: readonly [string, string, string];
  meshExtra?: readonly [string, string];
  headerModeBg: string;
  headerModeText: string;
  titleColor: string;
  backMuted: string;
  backStrong: string;
  bubbleUserBg: string;
  bubbleUserText: string;
  bubbleAiBg: string;
  bubbleAiBorder: string;
  bubbleAiText: string;
  /**
   * 0–4: разный **layout** нижней панели (скевоморф / лёгкие тени), цвета из COMPOSER_LIGHT.
   */
  composerSkin: 0 | 1 | 2 | 3 | 4;
};

export const CHAT_DESIGN_VARIANTS: readonly ChatDesignTokens[] = [
  {
    key: "pulse",
    short: "Pulse",
    bgGradient: ["#EEF2F8", "#E2EAF4", "rgba(125, 211, 252, 0.14)"],
    meshExtra: ["rgba(96, 165, 250, 0.1)", "transparent"],
    headerModeBg: "rgba(13, 92, 115, 0.1)",
    headerModeText: "#0D5C73",
    titleColor: "#0B1220",
    backMuted: "#7CB9CB",
    backStrong: "#0D5C73",
    bubbleUserBg: "#0D5C73",
    bubbleUserText: "#FFFFFF",
    bubbleAiBg: "rgba(255,255,255,0.94)",
    bubbleAiBorder: "#D1E3EE",
    bubbleAiText: "#0F172A",
    composerSkin: 0,
  },
  {
    key: "nocturne",
    short: "Night",
    bgGradient: ["#0A0E17", "#121A2B", "#1a2440"],
    meshExtra: ["rgba(59, 130, 246, 0.15)", "transparent"],
    headerModeBg: "rgba(59, 130, 246, 0.15)",
    headerModeText: "#93C5FD",
    titleColor: "#F1F5F9",
    backMuted: "#64748B",
    backStrong: "#E2E8F0",
    bubbleUserBg: "#3B82F6",
    bubbleUserText: "#FFFFFF",
    bubbleAiBg: "rgba(30, 41, 59, 0.92)",
    bubbleAiBorder: "rgba(148, 163, 184, 0.35)",
    bubbleAiText: "#E2E8F0",
    composerSkin: 1,
  },
  {
    key: "ledger",
    short: "Ledger",
    bgGradient: ["#FAF8F5", "#F3EEE6", "#EBE4D9"],
    meshExtra: ["rgba(120, 113, 108, 0.08)", "transparent"],
    headerModeBg: "rgba(87, 83, 78, 0.1)",
    headerModeText: "#44403C",
    titleColor: "#1C1917",
    backMuted: "#A8A29E",
    backStrong: "#57534E",
    bubbleUserBg: "#44403C",
    bubbleUserText: "#FAFAF9",
    bubbleAiBg: "#FFFCF7",
    bubbleAiBorder: "#D6D3D1",
    bubbleAiText: "#292524",
    composerSkin: 2,
  },
  {
    key: "signal",
    short: "Signal",
    bgGradient: ["#1e1b4b", "#312e81", "#4c1d95"],
    meshExtra: ["rgba(34, 211, 238, 0.18)", "transparent"],
    headerModeBg: "rgba(255,255,255,0.12)",
    headerModeText: "#C4B5FD",
    titleColor: "#F5F3FF",
    backMuted: "#A5B4FC",
    backStrong: "#FFFFFF",
    bubbleUserBg: "#7C3AED",
    bubbleUserText: "#FFFFFF",
    bubbleAiBg: "rgba(255,255,255,0.97)",
    bubbleAiBorder: "rgba(199, 210, 254, 0.5)",
    bubbleAiText: "#1E1B4B",
    composerSkin: 3,
  },
  {
    key: "line",
    short: "Line",
    bgGradient: ["#FFFFFF", "#F8FAFC", "#F1F5F9"],
    meshExtra: ["rgba(15, 23, 42, 0.04)", "transparent"],
    headerModeBg: "transparent",
    headerModeText: "#64748B",
    titleColor: "#0F172A",
    backMuted: "#94A3B8",
    backStrong: "#0F172A",
    bubbleUserBg: "#0F172A",
    bubbleUserText: "#FFFFFF",
    bubbleAiBg: "#FFFFFF",
    bubbleAiBorder: "#E2E8F0",
    bubbleAiText: "#0F172A",
    composerSkin: 4,
  },
] as const;

export const CHAT_DESIGN_COUNT = CHAT_DESIGN_VARIANTS.length;
