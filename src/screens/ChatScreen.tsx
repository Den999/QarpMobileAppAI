import { RouteProp, useRoute } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Animated,
  Easing,
  FlatList,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { ComposerBar } from "../components/ComposerBar";
import { CHAT_DESIGN_VARIANTS } from "../chat/chatDesignVariants";
import { COMPOSER_LIGHT } from "../theme/composerTokens";
import { getWelcomeParts, modeLabel, welcomeForMode } from "../modes";
import type { ChatModeId } from "../modes";
import { colors, radius, shadows, spacing, typography } from "../theme";
import type { RootStackParamList } from "../navigation/types";

type Nav = NativeStackNavigationProp<RootStackParamList, "Chat">;
type ChatRoute = RouteProp<RootStackParamList, "Chat">;

type Msg = { id: string; role: "user" | "assistant"; text: string };

type Props = { navigation: Nav };

type Design = (typeof CHAT_DESIGN_VARIANTS)[number];

function MessageBubble({
  item,
  mode,
  design,
  bubbleStyles,
  enableFloat,
  welcomeCompact,
}: {
  item: Msg;
  mode: ChatModeId;
  design: Design;
  bubbleStyles: ReturnType<typeof buildBubbleStyles>;
  enableFloat: boolean;
  welcomeCompact: boolean;
}) {
  const opacity = useRef(new Animated.Value(0)).current;
  const slide = useRef(new Animated.Value(14)).current;
  const float = useRef(new Animated.Value(0)).current;
  const floatLoopRef = useRef<{ stop: () => void } | null>(null);

  /** Появление строки — один раз при маунте (новые сообщения тоже маунтятся отдельно) */
  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 420,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.spring(slide, {
        toValue: 0,
        friction: 9,
        tension: 68,
        useNativeDriver: true,
      }),
    ]).start();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- только entrance при первом маунте инстанса
  }, []);

  /** Лёгкий float — только пока один welcome в ленте; при появлении ответов отключается */
  useEffect(() => {
    if (!enableFloat) {
      floatLoopRef.current?.stop();
      float.setValue(0);
      return;
    }
    const startLoop = () => {
      const loop = Animated.loop(
        Animated.sequence([
          Animated.timing(float, {
            toValue: -3,
            duration: 2400,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
          Animated.timing(float, {
            toValue: 0,
            duration: 2400,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
        ]),
      );
      floatLoopRef.current = loop;
      loop.start();
    };
    const t = setTimeout(startLoop, 450);
    return () => {
      clearTimeout(t);
      floatLoopRef.current?.stop();
    };
  }, [enableFloat, float]);

  const translateY = Animated.add(slide, float);

  const isWelcome = item.id === "welcome";
  const parts = isWelcome ? getWelcomeParts(mode) : null;

  return (
    <Animated.View
      style={{
        opacity,
        transform: [{ translateY }],
        alignSelf: item.role === "user" ? "flex-end" : "flex-start",
        maxWidth: "92%",
      }}
    >
      <View
        style={[
          bubbleStyles.bubbleBase,
          welcomeCompact && isWelcome && styles.welcomeBubbleTight,
          item.role === "user" ? bubbleStyles.bubbleUser : bubbleStyles.bubbleAi,
          item.role === "assistant" && shadows.sm,
        ]}
      >
        {isWelcome && parts ? (
          <View>
            <Text style={[styles.welcomeHead, { color: design.bubbleAiText }]}>{parts.headline}</Text>
            <Text style={[styles.welcomeBody, { color: design.bubbleAiText }]}>{parts.body}</Text>
            <Text
              style={[
                typography.caption,
                styles.welcomeHint,
                { color: design.bubbleAiText, opacity: 0.62 },
              ]}
            >
              {parts.hint}
            </Text>
          </View>
        ) : (
          <Text
            style={
              item.role === "user"
                ? [typography.body, { color: design.bubbleUserText, fontWeight: "500" }]
                : [
                    typography.body,
                    {
                      color: design.bubbleAiText,
                      fontSize: 14,
                      lineHeight: 20,
                    },
                  ]
            }
          >
            {item.text}
          </Text>
        )}
      </View>
    </Animated.View>
  );
}

function buildBubbleStyles(design: Design) {
  return StyleSheet.create({
    bubbleBase: {
      maxWidth: "100%",
      padding: spacing.md,
      borderRadius: radius.lg,
      marginBottom: spacing.sm,
    },
    bubbleUser: {
      backgroundColor: design.bubbleUserBg,
    },
    bubbleAi: {
      backgroundColor: design.bubbleAiBg,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: design.bubbleAiBorder,
    },
  });
}

export function ChatScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const params = useRoute<ChatRoute>().params;
  const mode = (params?.mode ?? "observation") as ChatModeId;
  const [variantIndex, setVariantIndex] = useState(0);
  const design = CHAT_DESIGN_VARIANTS[variantIndex] ?? CHAT_DESIGN_VARIANTS[0];

  const [input, setInput] = useState("");
  const [keyboardOpen, setKeyboardOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>(() => [
    {
      id: "welcome",
      role: "assistant",
      text: welcomeForMode(mode),
    },
  ]);
  const enter = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    setMessages([
      {
        id: "welcome",
        role: "assistant",
        text: welcomeForMode(mode),
      },
    ]);
  }, [mode]);

  useEffect(() => {
    Animated.timing(enter, {
      toValue: 1,
      duration: 400,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [enter]);

  useEffect(() => {
    const showEvt = Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow";
    const hideEvt = Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide";
    const subShow = Keyboard.addListener(showEvt, () => setKeyboardOpen(true));
    const subHide = Keyboard.addListener(hideEvt, () => setKeyboardOpen(false));
    return () => {
      subShow.remove();
      subHide.remove();
    };
  }, []);

  const metaChordRef = useRef({ metaDown: false, sawCombo: false });

  useEffect(() => {
    if (Platform.OS !== "web" || typeof window === "undefined") return;
    const isMeta = (e: KeyboardEvent) =>
      e.key === "Meta" || e.code === "MetaLeft" || e.code === "MetaRight";

    const onKeyDown = (e: KeyboardEvent) => {
      if (isMeta(e)) {
        metaChordRef.current = { metaDown: true, sawCombo: false };
        return;
      }
      if (metaChordRef.current.metaDown && e.metaKey) {
        metaChordRef.current.sawCombo = true;
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (!isMeta(e)) return;
      const { metaDown, sawCombo } = metaChordRef.current;
      if (metaDown && !sawCombo) {
        setVariantIndex((i) => (i + 1) % CHAT_DESIGN_VARIANTS.length);
      }
      metaChordRef.current = { metaDown: false, sawCombo: false };
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, []);

  const send = useCallback(() => {
    const t = input.trim();
    if (!t) return;
    const userMsg: Msg = {
      id: String(Date.now()),
      role: "user",
      text: `[${modeLabel(mode)}] ${t}`,
    };
    setMessages((m) => [...m, userMsg]);
    setInput("");
  }, [input, mode]);

  const listOpacity = enter;
  const meshExtra = design.meshExtra ?? [colors.mesh2, "transparent"];

  const bubbleStyles = useMemo(() => buildBubbleStyles(design), [design]);

  const isSparse = messages.length <= 1;

  return (
    <View style={styles.root}>
      <LinearGradient
        colors={[...design.bgGradient]}
        style={StyleSheet.absoluteFill}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />
      <LinearGradient
        colors={[...meshExtra]}
        style={[StyleSheet.absoluteFill, { opacity: 0.92 }]}
        start={{ x: 1, y: 0 }}
        end={{ x: 0, y: 0.65 }}
      />

      <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          keyboardVerticalOffset={Platform.OS === "ios" ? insets.top + 4 : 0}
        >
          <View style={styles.topBar}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Back"
              hitSlop={12}
              onPress={() => navigation.goBack()}
              style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.65 }]}
            >
              <Text style={[styles.backChevron, { color: design.backMuted }]}>‹</Text>
              <Text style={[typography.subtitle, { color: design.backStrong, fontWeight: "600" }]}>
                Back
              </Text>
            </Pressable>
            <View style={styles.titleRow}>
              <View
                style={[
                  styles.modeBadge,
                  {
                    backgroundColor: design.headerModeBg,
                  },
                ]}
              >
                <Text
                  style={[typography.caption, styles.modeBadgeLabel, { color: design.headerModeText }]}
                  numberOfLines={1}
                  ellipsizeMode="tail"
                >
                  {modeLabel(mode)}
                </Text>
              </View>
              <Text
                style={[styles.chatTitle, { color: design.titleColor }]}
                numberOfLines={1}
              >
                Chat
              </Text>
            </View>
            {/* Ровная симметрия с кнопкой Back — без UI переключения тем */}
            <View style={styles.headerBalance} />
          </View>

          <Animated.View style={[styles.listWrap, { opacity: listOpacity }]}>
            <FlatList
              data={messages}
              keyExtractor={(item) => item.id}
              style={styles.listFlex}
              contentContainerStyle={[
                styles.list,
                isSparse && !keyboardOpen && styles.listSparseCenter,
                isSparse && keyboardOpen && styles.listSparseKeyboard,
                !isSparse && styles.listScroll,
              ]}
              keyboardShouldPersistTaps="handled"
              renderItem={({ item }) => (
                <MessageBubble
                  item={item}
                  mode={mode}
                  design={design}
                  bubbleStyles={bubbleStyles}
                  enableFloat={isSparse && item.id === "welcome"}
                  welcomeCompact={isSparse}
                />
              )}
            />
          </Animated.View>

          <View
            style={[
              styles.composerDock,
              {
                paddingBottom: Math.max(insets.bottom, spacing.sm),
                paddingTop: keyboardOpen ? 0 : spacing.xs,
              },
            ]}
          >
            <ComposerBar
              value={input}
              onChangeText={setInput}
              onSend={send}
              placeholder="Write…"
              compact={keyboardOpen}
              tokens={COMPOSER_LIGHT}
              skin={design.composerSkin}
            />
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  safe: { flex: 1, backgroundColor: "transparent" },
  flex: { flex: 1 },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: 44,
    paddingHorizontal: spacing.sm,
    marginBottom: spacing.xs,
  },
  backBtn: {
    flexDirection: "row",
    alignItems: "center",
    minWidth: 64,
    paddingVertical: spacing.xs,
  },
  backChevron: {
    fontSize: 26,
    fontWeight: "300",
    marginRight: 2,
    marginTop: -2,
  },
  /** Режим + заголовок в одну строку по центру между кнопками */
  titleRow: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    minWidth: 0,
    paddingHorizontal: spacing.xs,
  },
  modeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radius.full,
    maxWidth: "58%",
    flexShrink: 1,
  },
  modeBadgeLabel: {
    fontWeight: "700",
    fontSize: 11,
    letterSpacing: 0.2,
  },
  chatTitle: {
    ...typography.subtitle,
    fontSize: 17,
    fontWeight: "700",
    flexShrink: 0,
  },
  headerBalance: {
    minWidth: 64,
  },
  listWrap: { flex: 1 },
  listFlex: { flex: 1 },
  /** Один приветственный блок — по вертикали по центру ленты, без «вытянутого» столбца */
  list: {
    paddingHorizontal: spacing.md,
    flexGrow: 1,
  },
  listSparseCenter: {
    justifyContent: "center",
    paddingVertical: spacing.sm,
    paddingTop: spacing.xs,
    paddingBottom: spacing.sm,
  },
  /** Клавиатура: прижать книзу области списка */
  listSparseKeyboard: {
    justifyContent: "flex-end",
    paddingBottom: spacing.xs,
    paddingTop: spacing.sm,
  },
  listScroll: {
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
    gap: spacing.sm,
  },
  composerDock: {
    paddingHorizontal: spacing.md,
    paddingTop: 2,
  },
  welcomeBubbleTight: {
    paddingVertical: spacing.sm + 2,
    paddingHorizontal: spacing.md,
    marginBottom: 0,
  },
  welcomeHead: {
    fontSize: 14,
    fontWeight: "700",
    lineHeight: 19,
    marginBottom: 4,
  },
  welcomeBody: {
    fontSize: 13,
    fontWeight: "400",
    lineHeight: 18,
  },
  welcomeHint: {
    marginTop: 8,
    fontSize: 11,
    lineHeight: 15,
  },
});
