import type { ChatModeId } from "../modes";

export type RootStackParamList = {
  Home: undefined;
  Chat: { mode: ChatModeId };
};

declare global {
  namespace ReactNavigation {
    // Merges with library default; body intentionally empty.
    // eslint-disable-next-line @typescript-eslint/no-empty-object-type
    interface RootParamList extends RootStackParamList {}
  }
}
