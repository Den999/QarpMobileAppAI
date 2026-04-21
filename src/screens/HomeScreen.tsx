import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Easing,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { SafeAreaView } from "react-native-safe-area-context";
import { ModeOptionCard } from "../components/ModeOptionCard";
import { PrimaryButton } from "../components/PrimaryButton";
import { MODE_ORDER, type ChatModeId } from "../modes";
import { colors, spacing, typography } from "../theme";
import type { RootStackParamList } from "../navigation/types";

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, "Home">;
};

export function HomeScreen({ navigation }: Props) {
  const [selected, setSelected] = useState<ChatModeId>("observation");
  const fade = useRef(new Animated.Value(0)).current;
  const slide = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fade, {
        toValue: 1,
        duration: 520,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(slide, {
        toValue: 0,
        duration: 520,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  }, [fade, slide]);

  return (
    <View style={styles.root}>
      <LinearGradient
        colors={[colors.bgDeep, colors.bg, colors.mesh1]}
        style={StyleSheet.absoluteFill}
        start={{ x: 0.2, y: 0 }}
        end={{ x: 0.9, y: 1 }}
      />
      <LinearGradient
        colors={["transparent", colors.mesh2]}
        style={[StyleSheet.absoluteFill, { opacity: 0.85 }]}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
      />

      <SafeAreaView style={styles.safe} edges={["top", "left", "right", "bottom"]}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          bounces={false}
        >
          <Animated.View
            style={[
              styles.hero,
              { opacity: fade, transform: [{ translateY: slide }] },
            ]}
          >
            <Text style={[typography.label, styles.kicker]}>QARP ACADEMY</Text>
            <Text style={[typography.title, styles.title]}>AI Assistant</Text>
            <Text style={[typography.body, styles.lead]}>
              Pick a workflow, then start the chat — tuned for observations, CAPA,
              and open dialogue in regulated settings.
            </Text>
          </Animated.View>

          <Animated.View
            style={[
              styles.bottomBlock,
              { opacity: fade, transform: [{ translateY: slide }] },
            ]}
          >
            <Text style={[typography.label, styles.sectionHead]}>
              CHOOSE MODE
            </Text>
            <Text style={[typography.caption, styles.sectionSub]}>
              Tap a card — outline shows your choice (thumb-friendly at the bottom).
            </Text>

            <View style={styles.grid}>
              {MODE_ORDER.map((m) => (
                <ModeOptionCard
                  key={m}
                  mode={m}
                  selected={selected === m}
                  onPress={() => setSelected(m)}
                />
              ))}
            </View>

            <PrimaryButton
              label="Start chat"
              onPress={() => navigation.navigate("Chat", { mode: selected })}
              style={styles.cta}
            />
          </Animated.View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  safe: { flex: 1, backgroundColor: "transparent" },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
    justifyContent: "space-between",
  },
  hero: {
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
  },
  kicker: {
    color: colors.primaryLight,
    marginBottom: spacing.sm,
    letterSpacing: 2,
  },
  title: { color: colors.text, marginBottom: spacing.sm },
  lead: { color: colors.textSecondary, maxWidth: 400 },
  bottomBlock: {
    marginTop: spacing.lg,
    paddingTop: spacing.md,
  },
  sectionHead: {
    color: colors.textMuted,
    letterSpacing: 1.4,
    marginBottom: spacing.xs,
  },
  sectionSub: {
    color: colors.textSecondary,
    marginBottom: spacing.md,
    lineHeight: 18,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  cta: { marginBottom: spacing.sm },
});
