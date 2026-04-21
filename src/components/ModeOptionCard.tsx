import { Pressable, StyleSheet, Text } from "react-native";
import type { ChatModeId } from "../modes";
import { MODE_META } from "../modes";
import { colors, radius, spacing, typography } from "../theme";

type Props = {
  mode: ChatModeId;
  selected: boolean;
  onPress: () => void;
};

/**
 * Outline picker: выбранный режим — акцентная обводка + лёгкий фон.
 */
export function ModeOptionCard({ mode, selected, onPress }: Props) {
  const meta = MODE_META[mode];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        selected ? styles.cardSelected : styles.cardIdle,
        pressed && styles.pressed,
      ]}
    >
      <Text
        style={[typography.caption, styles.title, selected && styles.titleOn]}
        numberOfLines={2}
      >
        {meta.title}
      </Text>
      <Text style={[typography.label, styles.desc]} numberOfLines={4}>
        {meta.description}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "48%",
    minHeight: 112,
    padding: spacing.sm,
    borderRadius: radius.lg,
    justifyContent: "flex-start",
  },
  cardIdle: {
    backgroundColor: "rgba(248,250,252,0.85)",
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardSelected: {
    backgroundColor: colors.primarySoft,
    borderWidth: 2,
    borderColor: colors.primary,
  },
  title: {
    color: colors.text,
    fontWeight: "700",
    marginBottom: spacing.xs,
    fontSize: 13,
    lineHeight: 17,
  },
  titleOn: { color: colors.primary },
  desc: {
    color: colors.textSecondary,
    fontWeight: "400",
    letterSpacing: 0.2,
    fontSize: 10,
    lineHeight: 14,
    textTransform: "none",
  },
  pressed: { opacity: 0.92 },
});
