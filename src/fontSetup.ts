/**
 * Фиксированные размеры шрифта: не масштабируются с системной
 * «Крупность текста» iOS/Android — иначе layout в regulated UI «плывёт».
 * Все <Text> / <TextInput> наследуют это по умолчанию.
 */
import { Text, TextInput } from "react-native";

const fixed = { allowFontScaling: false as boolean };

// RN всё ещё поддерживает defaultProps; типы React 19 убрали — приводим явно.
const T = Text as typeof Text & { defaultProps?: Record<string, unknown> };
const TI = TextInput as typeof TextInput & {
  defaultProps?: Record<string, unknown>;
};
T.defaultProps = { ...T.defaultProps, ...fixed };
TI.defaultProps = { ...TI.defaultProps, ...fixed };
