import type { ComposerBarTokens } from "../components/ComposerBar";
import { colors } from "./colors";

/** Единая светлая палитра нижней панели (как в базовой теме приложения) */
export const COMPOSER_LIGHT: ComposerBarTokens = {
  primary: colors.primary,
  primaryLight: colors.primaryLight,
  surface: colors.surface,
  text: colors.text,
  textMuted: colors.textMuted,
  border: colors.border,
  borderStrong: colors.borderStrong,
  shellBg: "#FFFFFF",
  inputBg: "#F4F7F9",
  sendDisabledGradient: [colors.borderStrong, colors.border],
};
