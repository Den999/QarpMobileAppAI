export type ChatModeId = "observation" | "capa_write" | "capa_review" | "free";

export const MODE_ORDER: ChatModeId[] = [
  "observation",
  "capa_write",
  "capa_review",
  "free",
];

const LABELS: Record<ChatModeId, string> = {
  observation: "Write Observation",
  capa_write: "Write CAPA",
  capa_review: "Review CAPA",
  free: "Free Mode",
};

export function modeLabel(mode: ChatModeId): string {
  return LABELS[mode];
}

export const MODE_META: Record<
  ChatModeId,
  { title: string; description: string }
> = {
  observation: {
    title: "Write Observation",
    description:
      "Record what you saw: incidents, risks, or questions. Best for field notes and audits.",
  },
  capa_write: {
    title: "Write CAPA",
    description:
      "Draft corrective or preventive actions. Structured for your CAPA process.",
  },
  capa_review: {
    title: "Review CAPA",
    description:
      "Review existing actions: comment, approve, or request changes.",
  },
  free: {
    title: "Free Mode",
    description:
      "Open chat without a fixed template — general Q&A and exploration.",
  },
};

export function welcomeForMode(mode: ChatModeId): string {
  const m = MODE_META[mode];
  return (
    `${m.title} — ${m.description}\n\n` +
    "Preview: not sent to a server until backend is connected."
  );
}

/** Разбивка приветствия для компактного UI (меньше «высоты» блока) */
export function getWelcomeParts(mode: ChatModeId): {
  headline: string;
  body: string;
  hint: string;
} {
  const m = MODE_META[mode];
  return {
    headline: m.title,
    body: m.description,
    hint: "Preview: not sent to a server until backend is connected.",
  };
}
