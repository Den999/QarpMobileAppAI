import { useRef } from "react";
import {
  Animated,
  Platform,
  Pressable,
  StyleSheet,
  TextInput,
  TextStyle,
  View,
  ViewStyle,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { colors, radius, shadows, spacing, typography } from "../theme";

/** Переопределения для пресета (по умолчанию — светлая палитра приложения) */
export type ComposerBarTokens = {
  primary: string;
  primaryLight: string;
  surface: string;
  text: string;
  textMuted: string;
  border: string;
  borderStrong: string;
  shellBg: string;
  inputBg: string;
  sendDisabledGradient: readonly [string, string];
};

type Props = {
  value: string;
  onChangeText: (t: string) => void;
  onSend: () => void;
  placeholder?: string;
  compact?: boolean;
  style?: ViewStyle;
  tokens?: ComposerBarTokens;
  /**
   * Разная геометрия нижней панели (белая база + скевоморф-тени).
   * 0 tray · 1 groove · 2 seam · 3 capsule · 4 field+jewel
   */
  skin?: 0 | 1 | 2 | 3 | 4;
};

const defaultTokens: ComposerBarTokens = {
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

/**
 * Нижняя панель: только светлые тона + мягкие тени; без лишних рамок «коробка в коробке».
 */
export function ComposerBar({
  value,
  onChangeText,
  onSend,
  placeholder = "Write…",
  compact = false,
  style,
  tokens: tokensProp,
  skin = 0,
}: Props) {
  const c = tokensProp ?? defaultTokens;
  const scale = useRef(new Animated.Value(1)).current;
  const filled = !!value.trim();
  const compactT = compact;
  /** textarea на web тянет placeholder вверх — там обычный однострочный input */
  const allowMultiline = Platform.OS !== "web";

  function pressIn() {
    Animated.spring(scale, { toValue: 0.94, friction: 7, useNativeDriver: true }).start();
  }
  function pressOut() {
    Animated.spring(scale, { toValue: 1, friction: 6, useNativeDriver: true }).start();
  }

  const sendBtn = (wrapStyle: ViewStyle, innerSmaller?: boolean) => (
    <Animated.View style={[wrapStyle, { transform: [{ scale }] }]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Send message"
        hitSlop={10}
        onPress={onSend}
        onPressIn={pressIn}
        onPressOut={pressOut}
        disabled={!filled}
        style={({ pressed }) => [!filled && styles.fabDisabled, pressed && filled && { opacity: 0.92 }]}
      >
        <View
          style={innerSmaller || compactT ? styles.fabInnerSm : styles.fabInner}
        >
          <LinearGradient
            colors={filled ? [c.primaryLight, c.primary] : [...c.sendDisabledGradient]}
            start={{ x: 0.2, y: 0 }}
            end={{ x: 0.9, y: 1 }}
            style={StyleSheet.absoluteFill}
          />
          <Ionicons
            name="send"
            size={innerSmaller || compactT ? 14 : 15}
            color="#fff"
            style={{ marginLeft: 1, marginTop: 0 }}
          />
        </View>
      </Pressable>
    </Animated.View>
  );

  const inputStyle = (extra: TextStyle): TextStyle[] => {
    const core: TextStyle = {
      color: c.text,
      fontSize: compactT ? 13 : 14,
      maxHeight: 120,
    };
    if (Platform.OS === "web") {
      const h = compactT ? 30 : 32;
      Object.assign(core, {
        height: h,
        lineHeight: compactT ? 20 : 22,
        paddingVertical: 0,
        paddingTop: 0,
        paddingBottom: 0,
      });
    } else {
      Object.assign(core, {
        minHeight: compactT ? 30 : 32,
        paddingVertical: compactT ? 5 : 6,
      });
    }
    return [typography.body as TextStyle, core, extra];
  };

  switch (skin) {
    case 1:
      return (
        <View style={[styles.grooveOuter, compactT && styles.grooveOuterCompact, style]}>
          <View style={[styles.grooveInner, shadows.composerTray]}>
            <TextInput
              style={inputStyle({ ...styles.insetFake, backgroundColor: c.inputBg })}
              placeholder={placeholder}
              placeholderTextColor={c.textMuted}
              value={value}
              onChangeText={onChangeText}
              multiline={allowMultiline}
              textAlignVertical="center"
            />
            {sendBtn(styles.sendWrapGroove, true)}
          </View>
        </View>
      );

    case 2:
      return (
        <View
          style={[
            styles.seamShell,
            compactT && styles.seamShellCompact,
            { borderTopColor: c.border },
            style,
          ]}
        >
          <TextInput
            style={inputStyle({ ...styles.seamInput })}
            placeholder={placeholder}
            placeholderTextColor={c.textMuted}
            value={value}
            onChangeText={onChangeText}
            multiline={allowMultiline}
            textAlignVertical="center"
          />
          {sendBtn(styles.sendWrapSeam, true)}
        </View>
      );

    case 3:
      return (
        <View
          style={[
            styles.capsule,
            compactT && styles.capsuleCompact,
            shadows.composerTray,
            { backgroundColor: c.shellBg },
            style,
          ]}
        >
          <TextInput
            style={inputStyle({ ...styles.capsuleInput })}
            placeholder={placeholder}
            placeholderTextColor={c.textMuted}
            value={value}
            onChangeText={onChangeText}
            multiline={allowMultiline}
            textAlignVertical="center"
          />
          <View style={[styles.capsuleRule, { backgroundColor: c.border }]} />
          {sendBtn(styles.sendWrapCapsule, true)}
        </View>
      );

    case 4:
      return (
        <View style={[styles.splitRow, style]}>
          <View style={[styles.splitField, shadows.sm, { backgroundColor: c.shellBg }]}>
            <TextInput
              style={inputStyle({ ...styles.splitInput })}
              placeholder={placeholder}
              placeholderTextColor={c.textMuted}
              value={value}
              onChangeText={onChangeText}
              multiline={allowMultiline}
              textAlignVertical="center"
            />
          </View>
          {sendBtn(styles.sendWrapSplit, false)}
        </View>
      );

    case 0:
    default:
      return (
        <View
          style={[
            styles.tray,
            compactT && styles.trayCompact,
            shadows.composerTray,
            { backgroundColor: c.shellBg },
            style,
          ]}
        >
          <TextInput
            style={inputStyle({ ...styles.trayInput, backgroundColor: c.inputBg })}
            placeholder={placeholder}
            placeholderTextColor={c.textMuted}
            value={value}
            onChangeText={onChangeText}
            multiline={allowMultiline}
            textAlignVertical="center"
          />
          {sendBtn(styles.sendWrapTray, false)}
        </View>
      );
  }
}

const hair =
  Platform.OS === "web"
    ? (StyleSheet.hairlineWidth > 0 ? StyleSheet.hairlineWidth : 1)
    : StyleSheet.hairlineWidth;

const styles = StyleSheet.create({
  /** Skin 0 — цельный белый лоток, поле чуть утоплено цветом */
  tray: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs + 2,
    borderRadius: 20,
    paddingVertical: 5,
    paddingHorizontal: 10,
  },
  trayCompact: {
    borderRadius: 17,
    paddingVertical: 4,
    paddingHorizontal: 8,
    gap: spacing.xs,
  },
  trayInput: {
    flex: 1,
    borderRadius: radius.md + 4,
    paddingHorizontal: spacing.sm + 2,
    borderWidth: 0,
  },
  sendWrapTray: {},

  /** Skin 1 — светлая «рама» + внутренний блок (глубина без полосы на весь экран) */
  grooveOuter: {
    backgroundColor: colors.surfaceMuted,
    borderRadius: 23,
    padding: 3,
  },
  grooveOuterCompact: {
    borderRadius: 20,
    padding: 2,
  },
  grooveInner: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs + 2,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    paddingVertical: 5,
    paddingHorizontal: 9,
  },
  insetFake: {
    flex: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.sm + 2,
    borderWidth: 0,
    ...Platform.select({
      ios: {
        shadowColor: "#0f172a",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.06,
        shadowRadius: 2,
      },
      android: { elevation: 0 },
      default: {},
    }),
  },
  sendWrapGroove: {},

  /** Skin 2 — только верхний шов, без карточки */
  seamShell: {
    flexDirection: "row",
    alignItems: "center",
    borderTopWidth: hair,
    paddingTop: spacing.sm + 2,
    paddingHorizontal: spacing.xs,
    gap: spacing.xs + 2,
  },
  seamShellCompact: {
    paddingTop: spacing.sm,
  },
  seamInput: {
    flex: 1,
    paddingHorizontal: spacing.sm,
    borderWidth: 0,
    backgroundColor: "transparent",
  },
  sendWrapSeam: {},

  /** Skin 3 — один длинный капсулу */
  capsule: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: radius.full,
    paddingLeft: spacing.md,
    paddingRight: spacing.xs,
    paddingVertical: 4,
    minHeight: 40,
  },
  capsuleCompact: {
    minHeight: 36,
    paddingVertical: 3,
    paddingLeft: spacing.sm + 2,
  },
  capsuleInput: {
    flex: 1,
    paddingHorizontal: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
  },
  capsuleRule: {
    width: hair,
    alignSelf: "stretch",
    marginHorizontal: spacing.sm,
    opacity: 0.85,
  },
  sendWrapCapsule: {},

  /** Skin 4 — поле и кнопка раздельно, кнопка «камень» */
  splitRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs + 2,
  },
  splitField: {
    flex: 1,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 2,
  },
  splitInput: {
    borderWidth: 0,
    backgroundColor: "transparent",
    paddingHorizontal: spacing.sm,
  },
  sendWrapSplit: {},

  fabInner: {
    width: 36,
    height: 36,
    borderRadius: 18,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
    ...shadows.composerFab,
  },
  fabInnerSm: {
    width: 32,
    height: 32,
    borderRadius: 16,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
    ...shadows.composerFab,
  },
  fabDisabled: { opacity: 0.48 },
});
