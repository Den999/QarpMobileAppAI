# Chat sub-agent — scope & boundaries

## Modes (must stay in sync with UI)

- Write Observation  
- Write CAPA  
- Review CAPA  
- Free Mode  

Implementation: `ModeChip` / `modeLabel` in `src/components/ModeChip.tsx`; list in `ChatScreen.tsx`.

## Stub vs API

- **Current:** local state only; user messages prefixed with `[Mode] …` for demo clarity until threads exist server-side.
- **When adding API:** create `src/chat/` (e.g. `api.ts`, `types.ts`) — **do not** embed fetch logic inline in `ChatScreen` beyond thin calls.
- **Streaming:** only if product asks; default to single response for MVP.

## UX

- Keep touch targets ≥ 44pt for conference demos.
- Composer at bottom; keyboard-safe (`KeyboardAvoidingView` already on Chat).

## Out of scope until requested

- File upload, images, multimodal, streaming tokens UI.
