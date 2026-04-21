import { Platform, ViewStyle } from "react-native";

/** Soft elevation — cards, floating composer */
export const shadows = {
  card: Platform.select<ViewStyle>({
    ios: {
      shadowColor: "#0f172a",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.08,
      shadowRadius: 14,
    },
    android: { elevation: 3 },
    default: {},
  }),
  sm: Platform.select<ViewStyle>({
    ios: {
      shadowColor: "#0f172a",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.06,
      shadowRadius: 8,
    },
    android: { elevation: 2 },
    default: {},
  }),
  /** Нижняя панель — мягкий «лежит на поверхности» */
  composerTray: Platform.select<ViewStyle>({
    ios: {
      shadowColor: "#0f172a",
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.1,
      shadowRadius: 18,
    },
    android: { elevation: 5 },
    default: {
      boxShadow: "0 6px 22px rgba(15, 23, 42, 0.08)",
    },
  }),
  /** Кнопка send — объёмная точка */
  composerFab: Platform.select<ViewStyle>({
    ios: {
      shadowColor: "#0D5C73",
      shadowOffset: { width: 0, height: 3 },
      shadowOpacity: 0.22,
      shadowRadius: 6,
    },
    android: { elevation: 4 },
    default: {
      boxShadow: "0 4px 10px rgba(13, 92, 115, 0.22)",
    },
  }),
} as const;
