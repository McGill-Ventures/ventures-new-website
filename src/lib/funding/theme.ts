// Visual system for the funding tool, in Growth Studio's colours: ink canvas,
// yellow accents, brand purple panels. Every funding page imports from here.

export const T = {
  /** Accent for text, borders and solid buttons. Text on top of it is `onPrimary`. */
  primary: "#f3f13a",
  onPrimary: "#241454",
  primarySoft: "rgba(243, 241, 58, 0.13)",
  primaryRing: "rgba(243, 241, 58, 0.35)",

  surface: "#1a0e40",
  /** Brand purple panel for the lead forms. */
  feature: "#3a1fb0",

  ink: "#ffffff",
  inkSoft: "rgba(255, 255, 255, 0.8)",
  muted: "rgba(236, 233, 249, 0.72)",
  line: "rgba(255, 255, 255, 0.18)",
  lineSoft: "rgba(255, 255, 255, 0.1)",

  success: "#86efac",
  successSoft: "rgba(34, 197, 94, 0.18)",
  amber: "#fcd34d",
  amberSoft: "rgba(245, 158, 11, 0.18)",
  danger: "#fca5a5",
  dangerSoft: "rgba(239, 68, 68, 0.2)",

  radiusCard: 16,
  radiusOption: 12,
  radiusBtn: 0,
  shadow: "0 0 0 1px rgba(255, 255, 255, 0.12)",

  font: "var(--font-plus-jakarta), system-ui, sans-serif",
} as const;
