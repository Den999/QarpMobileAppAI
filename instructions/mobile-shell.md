# Mobile shell — navigation & UI

- **Navigation:** `App.tsx` → native stack: `Home` → `Chat`. Add new screens in `src/screens/`, register in `App.tsx`, extend `src/navigation/types.ts`.
- **Theme:** only use tokens from `src/theme/` (`colors`, `spacing`, `radius`, `typography`). No random hex in new UI.
- **Look:** medical / corporate — cool neutrals, whitespace, subtle gradient allowed on Home header only; no flashy gradients on chat.
- **Assets:** replace placeholder PNGs in `assets/` before store submission; keep `app.json` bundle ids stable unless product asks to change.
