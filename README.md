# QARP Mobile App AI

Expo + React Native (TypeScript). Home + AI chat stub with four modes (per internal spec).

## Setup

```bash
cd ~/Documents/QarpMobileAppAI
npm install
npx expo install --fix
npm start
```

Then press `i` / `a` for simulator or scan QR with Expo Go.

Replace placeholder PNGs in `assets/` before store builds (icons are 1×1 placeholders).

## Agents & briefs

- **`AGENTS.md`** — which instruction file to read for what.
- **`instructions/`** — product/shell/chat briefs (sub-agent source of truth).
- **Cursor rules:** `.cursor/rules/` including `instructions-folder.mdc` (always read `instructions/` before coding).

Open this folder as the workspace root in Cursor: `cursor ~/Documents/QarpMobileAppAI` (or **File → Open Folder**).
