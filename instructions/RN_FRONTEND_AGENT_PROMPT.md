# Prompt for an AI coding agent — QARP Mobile (React Native, frontend only)

Copy everything below the line into the agent chat. Do not treat styling/visual design as a requirement unless a separate design spec is attached.

---

You are implementing a **frontend-only** React Native app for **QARP Academy AI Assistant** (regulated / medical learning context: observations, CAPA workflows). Use **Expo**, **TypeScript**, **React Navigation** (native stack). No backend implementation in this task—use **local/mock state** for chat; structure the code so a real API can plug in later under something like `src/chat/api.ts`.

## Product goals (from product brief)

- Conference-friendly demo: AI chat engagement; later: push retention, deep link to full courses site (out of scope for this codegen unless stubbed).
- **MVP chat:** text-only; **four fixed modes** (must remain aligned with UI):
  1. **Write Observation** (`observation`) — field notes, incidents, audits.
  2. **Write CAPA** (`capa_write`) — draft corrective/preventive actions.
  3. **Review CAPA** (`capa_review`) — review/comment/approve-style flow in chat form.
  4. **Free Mode** (`free`) — open Q&A without a fixed template.
- **Explicitly out of scope until requested:** file upload, images, multimodal input, streaming token UI, real auth flows.

## Navigation

- Root stack: **`Home`** → **`Chat`**.
- **`Chat`** screen receives route param **`mode: ChatModeId`** matching one of the four ids above.
- Register screens in the root navigator; export param list types (e.g. `RootStackParamList`).

## Home screen (functional requirements)

- User **selects one mode** before entering chat (cards or equivalent; selection must be obvious).
- Primary action **starts chat** with the selected `mode` passed to `Chat`.
- Optional: short product copy is fine; **do not** spend effort on visual design in this task.

## Chat screen (functional requirements)

- **Message list** (user vs assistant). For MVP stub: append messages to **local React state** only.
- **Composer:** text input + send; multiline acceptable.
- Until backend exists: prefix outbound user-visible text with **`[ModeLabel] `** (human-readable mode name) so demos show which mode was active—same idea as a stub for future server-side threads.
- **Keyboard-safe** layout: use platform-appropriate keyboard avoiding so the composer stays usable when the keyboard is open.
- **Accessibility / demo:** primary taps (send, mode cards, back) should respect **≥ 44pt** touch targets.
- Welcome / empty state: show a short intro for the active mode (title + what the mode is for + note that sending is preview/local until API is connected).

## Data & API boundaries

- Define a **`ChatModeId`** union type and a single source of truth for **mode labels** and **descriptions** (shared by Home and Chat).
- **Do not** embed HTTP/fetch logic deep inside screen components—keep **thin** screen components; prepare a small module boundary (e.g. `src/chat/types.ts`, stub `sendMessage` that returns a fake assistant reply or resolves async with mock text).
- **Streaming:** not required; single response per send is enough.

## Non-functional

- TypeScript strictness as default for the template you generate.
- Central **theme tokens** (colors, spacing, typography) in a `theme/` folder—screens consume tokens, no scattered magic numbers for production maintenance (exact values are not a design deliverable here).
- **Global font scaling:** disable runaway OS font scaling for layout stability (`allowFontScaling: false` on Text or equivalent app-level setup) if the template supports it.

## Deliverables

1. Runnable Expo app with **Home** + **Chat** and the four modes wired end-to-end in navigation.
2. Stubbed chat behavior with clear placeholder for future API.
3. Short **README** section: how to run, where to plug the real backend later.

---

_End of agent prompt._
