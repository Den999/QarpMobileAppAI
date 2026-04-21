import { ReactNode } from "react";
import { StyleSheet, View, ViewStyle } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { colors, radius, shadows } from "../theme";

type Props = {
  children: ReactNode;
  style?: ViewStyle;
  /** inset-панель (поле ввода): тёмный верхний блик */
  inset?: boolean;
};

/**
 * Soft UI / neo-lite: тень + лёгкий градиентный блик.
 */
export function NeoSurface({ children, style, inset }: Props) {
  return (
    <View style={[styles.wrap, shadows.card, inset && styles.insetWrap, style]}>
      {inset ? (
        <LinearGradient
          pointerEvents="none"
          colors={["rgba(15,23,42,0.06)", "rgba(255,255,255,0.35)"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
      ) : (
        <LinearGradient
          pointerEvents="none"
          colors={["rgba(255,255,255,0.9)", "rgba(255,255,255,0)"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 0.9, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
      )}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    overflow: "hidden",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(255,255,255,0.55)",
  },
  insetWrap: {
    backgroundColor: colors.surfaceElevated,
    borderColor: colors.border,
  },
});
