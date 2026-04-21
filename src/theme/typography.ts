import { Platform, TextStyle } from "react-native";

const fontFamily = Platform.select({
  ios: "System",
  android: "sans-serif",
  default: "System",
});

/** Числа фиксированные; масштаб ОС отключён в fontSetup.ts */
export const typography = {
  title: {
    fontFamily,
    fontSize: 22,
    fontWeight: "600" as TextStyle["fontWeight"],
    letterSpacing: -0.35,
    lineHeight: 28,
  },
  subtitle: {
    fontFamily,
    fontSize: 14,
    fontWeight: "600" as TextStyle["fontWeight"],
    lineHeight: 19,
  },
  body: {
    fontFamily,
    fontSize: 14,
    fontWeight: "400" as TextStyle["fontWeight"],
    lineHeight: 20,
  },
  caption: {
    fontFamily,
    fontSize: 11,
    fontWeight: "400" as TextStyle["fontWeight"],
    lineHeight: 15,
  },
  label: {
    fontFamily,
    fontSize: 11,
    fontWeight: "600" as TextStyle["fontWeight"],
    letterSpacing: 0.55,
    lineHeight: 15,
  },
};
