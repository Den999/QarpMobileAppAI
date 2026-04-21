import { useRef } from "react";
import {
  Animated,
  Pressable,
  StyleSheet,
  Text,
  ViewStyle,
  ActivityIndicator,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { colors, radius, spacing, typography } from "../theme";

type Props = {
  label: string;
  onPress: () => void;
  variant?: "filled" | "outline";
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
};

export function PrimaryButton({
  label,
  onPress,
  variant = "filled",
  disabled,
  loading,
  style,
}: Props) {
  const scale = useRef(new Animated.Value(1)).current;
  const isOutline = variant === "outline";

  function pressIn() {
    Animated.spring(scale, { toValue: 0.98, friction: 6, useNativeDriver: true }).start();
  }
  function pressOut() {
    Animated.spring(scale, { toValue: 1, friction: 5, useNativeDriver: true }).start();
  }

  return (
    <Animated.View style={[{ transform: [{ scale }] }, style]}>
      <Pressable
        accessibilityRole="button"
        onPress={onPress}
        onPressIn={pressIn}
        onPressOut={pressOut}
        disabled={disabled || loading}
        style={({ pressed }) => [
          styles.base,
          isOutline ? styles.outline : null,
          (disabled || loading) && styles.disabled,
          pressed && !disabled && styles.pressed,
        ]}
      >
        {isOutline ? null : (
          <LinearGradient
            colors={[colors.primaryLight, colors.primary]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={StyleSheet.absoluteFill}
          />
        )}
        {loading ? (
          <ActivityIndicator color={isOutline ? colors.primary : "#fff"} />
        ) : (
          <Text
            style={[
              typography.subtitle,
              isOutline ? styles.labelOutline : styles.labelFilled,
            ]}
          >
            {label}
          </Text>
        )}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  base: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.lg,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 50,
    overflow: "hidden",
  },
  outline: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: colors.borderStrong,
  },
  labelFilled: {
    color: "#FFFFFF",
    fontWeight: "600",
    zIndex: 1,
  },
  labelOutline: {
    color: colors.primary,
    fontWeight: "600",
  },
  disabled: { opacity: 0.45 },
  pressed: { opacity: 0.94 },
});
