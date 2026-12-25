/** Distinct glow class per poll option index (cycles 0–7). */
export function pollOptionGlowClass(index) {
  return `poll-opt-glow poll-opt-glow--${Number(index) % 8}`;
}

/** Per-option accent color — matches the glow color for that index. */
export const OPT_COLORS = [
  "#c2410c", "#b45309", "#0369a1", "#15803d",
  "#be123c", "#6d28d9", "#0f766e", "#a16207",
];

/** Animated gradient background for the option title/header row. */
export function pollOptionHeaderStyle(index) {
  const c = OPT_COLORS[Number(index) % 8];
  return { background: "#ffffff" };
}

/** Plain readable label style for regular option labels. */
export function pollOptionLabelStyle() {
  return { color: "#292524", fontWeight: 700 };
}
