// Refined, theme-matched palette (overrides the raw colours sent by the API).
const STATUS_COLORS = {
  active: "#ea580c",     // orange
  scheduled: "#f59e0b",  // amber
  completed: "#5b9a6e",  // muted green
  cancelled: "#b8aea2",  // warm grey
  paused: "#eab308",
};
const sliceColor = (s) => STATUS_COLORS[String(s.name || "").toLowerCase()] || s.color || "#a8a29e";

const PLACEHOLDER_SLICE = {
  name: "No alarms",
  value: 1,
  color: "#e7ddd0",
};

/** Pie data for Recharts — uses a neutral full ring when every count is zero. */
export function alarmPieData(statusChart) {
  const rows = (statusChart || []).map((s) => ({
    name: s.name,
    value: Number(s.value) || 0,
    color: sliceColor(s),
  }));
  const total = rows.reduce((sum, r) => sum + r.value, 0);
  if (total === 0) {
    return { data: [PLACEHOLDER_SLICE], isPlaceholder: true };
  }
  return { data: rows.filter((r) => r.value > 0), isPlaceholder: false };
}

/** Legend rows always reflect real counts (never the placeholder slice). */
export function alarmLegendRows(statusChart) {
  return (statusChart || []).map((s) => ({
    name: s.name,
    value: Number(s.value) || 0,
    color: sliceColor(s),
  }));
}
