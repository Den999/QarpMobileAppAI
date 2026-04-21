# Agents (Cursor)

This repo keeps **human-written briefs** under `instructions/`. Agents should **read the relevant file(s) there before editing code**, in addition to `.cursor/rules/*.mdc`.

| Area | Read first |
|------|------------|
| Any feature | `instructions/INDEX.md` |
| AI chat, modes, composer | `instructions/chat-agent.md` |
| Shell, nav, theme, brand | `instructions/mobile-shell.md` |
| Product / MVP scope | `instructions/product.md` |

**Sub-agent pattern:** when the user asks for “chat” work, treat `instructions/chat-agent.md` as the source of truth for scope and API boundaries; mirror the same for `mobile-shell.md` for UI chrome.
