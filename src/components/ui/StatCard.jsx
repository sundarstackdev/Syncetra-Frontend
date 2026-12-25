import { Glyph } from "./AppIcon";
/**
 * Clean KPI tile — white card, soft tinted icon chip, coloured accent edge.
 * Used on the admin / member dashboards.
 */
const TONES = {
  total:     { edge: "#f97316", chip: "bg-orange-500/10 ring-orange-500/25", label: "text-orange-700" },
  active:    { edge: "#ea580c", chip: "bg-orange-600/10 ring-orange-600/25", label: "text-orange-700" },
  upcoming:  { edge: "#f59e0b", chip: "bg-amber-500/10 ring-amber-500/25",   label: "text-amber-700" },
  gold:      { edge: "#eab308", chip: "bg-yellow-500/15 ring-yellow-500/30", label: "text-yellow-700" },
  danger:    { edge: "#dc2626", chip: "bg-red-500/10 ring-red-500/25",       label: "text-red-700" },
  neutral:   { edge: "#a8a29e", chip: "bg-stone-500/10 ring-stone-500/20",   label: "text-stone-600" },
};

export default function StatCard({ label, value, icon, tone = "total", live = false, className = "" }) {
  const t = TONES[tone] || TONES.total;
  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-[#fed7aa] bg-white px-4 py-4 sm:px-5 sm:py-5 shadow-[0_6px_18px_-14px_rgba(124,45,18,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-16px_rgba(194,65,12,0.55)] ${className}`}
    >
      <span className="absolute inset-y-0 left-0 w-[3px] opacity-70" style={{ background: t.edge }} aria-hidden />
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className={`text-[11px] font-bold uppercase tracking-[0.14em] ${t.label}`}>{label}</p>
          <p className="mt-1.5 text-3xl sm:text-4xl font-extrabold leading-none text-stone-900 tabular-nums">{value}</p>
        </div>
        <div className="flex flex-col items-end gap-1.5 shrink-0">
          {live && (
            <span className="flex items-center gap-1 rounded-full bg-orange-500/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-orange-700">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-500 animate-live-dot" />
              Live
            </span>
          )}
          <span className={`flex h-11 w-11 items-center justify-center rounded-xl text-2xl ring-1 ${t.chip}`}><Glyph value={icon} /></span>
        </div>
      </div>
    </div>
  );
}
