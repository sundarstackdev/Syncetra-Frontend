import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getUserDashboard } from "../../../services/dashboard";
import { getUserGroups } from "../../../services/groups";
import { getExpenses } from "../../../services/trips";
import { useTrip } from "../../../context/TripContext";
import TripsMapSection from "../../../components/trip/TripsMapSection";
import SelectedTripCard from "../../../components/trip/SelectedTripCard";
import AlarmStatusPieChart from "../../../components/dashboard/AlarmStatusPieChart";
import { tripPhase, phaseBadge } from "../../../components/trip/tripUtils";
import StatCard from "../../../components/ui/StatCard";

/* ── Trip stat card ───────────────────────────────────────────────────────── */
const VARIANT_TONE = { total: "total", active: "active", upcoming: "upcoming", gold: "gold" };
function TripStatCard({ label, value, icon, variant }) {
  return <StatCard label={label} value={value} icon={icon} tone={VARIANT_TONE[variant] || "total"} live={variant === "active"} />;
}

/* ── Main component ───────────────────────────────────────────────────────── */
export default function UserDashboard() {
  const { trips, selectedTrip, selectedTripId, setSelectedTripId } = useTrip();
  const [data, setData] = useState(null);
  const [memberCount, setMemberCount] = useState(null);
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    getUserDashboard().then((r) => setData(r?.data)).catch(() => {});
  }, []);

  useEffect(() => {
    setMemberCount(null);
    if (!selectedTripId) return;
    getUserGroups()
      .then((r) => {
        const linked = (r?.data || []).find((g) => String(g.tripId) === String(selectedTripId));
        setMemberCount(linked?.members?.length ?? null);
      })
      .catch(() => {});
  }, [selectedTripId]);

  useEffect(() => {
    if (!selectedTripId) {
      setExpenses([]);
      return undefined;
    }
    let ignore = false;
    getExpenses(selectedTripId, false)
      .then((r) => {
        if (!ignore) setExpenses(r?.data || []);
      })
      .catch(() => {
        if (!ignore) setExpenses([]);
      });
    return () => {
      ignore = true;
    };
  }, [selectedTripId]);

  const tripStats = trips.reduce(
    (acc, t) => {
      acc.total++;
      const p = tripPhase(t);
      if (p === "cancelled") return acc;
      acc[p] = (acc[p] || 0) + 1;
      return acc;
    },
    { total: 0, active: 0, upcoming: 0, completed: 0 }
  );

  const tripBudget = Number(selectedTrip?.budget || 0);
  const tripSpent = expenses.reduce((sum, e) => sum + (Number(e.amount) || 0), 0);

  const selectedTripStats = [
    {
      label: "Members",
      value: memberCount != null ? memberCount : "—",
      icon: "👥",
      accent: "indigo",
    },
    {
      label: "Planned Budget",
      value: `₹${tripBudget.toLocaleString()}`,
      icon: "💰",
      accent: "amber",
    },
    {
      label: "Spent",
      value: selectedTripId ? `₹${tripSpent.toLocaleString()}` : "—",
      icon: "💸",
      accent: "slate",
    },
    {
      label: "Trip Status",
      value: selectedTrip ? tripPhase(selectedTrip).replace(/^./, (c) => c.toUpperCase()) : "—",
      icon: "📌",
      accent: "emerald",
    },
  ];

  return (
    <div className="space-y-7">

      {/* title */}
      <div className="animate-fade-in relative overflow-hidden rounded-2xl border border-[#fed7aa] bg-gradient-to-br from-white via-[#fffaf3] to-[#ffeed8] px-5 py-5 shadow-[0_16px_40px_-24px_rgba(194,65,12,0.45)]">
        <div className="pointer-events-none absolute -right-10 -top-12 h-48 w-48 rounded-full" style={{ background: "radial-gradient(circle, rgba(251,191,36,0.30) 0%, transparent 70%)" }} aria-hidden />
        <p className="relative text-[12px] font-bold uppercase tracking-[0.18em] text-[#c2410c]">Overview</p>
        <h1 className="relative mt-1 text-3xl font-black bg-gradient-to-r from-stone-900 via-stone-800 to-orange-700 bg-clip-text text-transparent">
          Dashboard
        </h1>
        <p className="text-slate-500 text-sm mt-1">Your trips &amp; alarm overview</p>
      </div>

      {/* active alarm banner */}
      {data?.activeAlarm && (
        <div className="rounded-2xl p-4 sm:p-5 border border-red-500/80"
          style={{ background: "linear-gradient(135deg,rgba(220,38,38,0.8),rgba(185,28,28,0.7))" }}>
          <p className="font-black text-base sm:text-lg">🚨 Active alarm now</p>
          <p className="text-slate-100/90 text-sm sm:text-base">{data.activeAlarm.title}</p>
          <p className="text-xs sm:text-sm text-slate-100/70 mt-1">Open the app to enter stop code</p>
        </div>
      )}

      {/* trip stat cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <TripStatCard label="Total Trips"  value={tripStats.total}     icon="🗺️"  delay={0}   variant="total"    />
        <TripStatCard label="Active"       value={tripStats.active}    icon="✈️"  delay={60}  variant="active"   />
        <TripStatCard label="Upcoming"     value={tripStats.upcoming}  icon="📅"  delay={120} variant="upcoming" />
        <TripStatCard label="Completed"    value={tripStats.completed} icon="🏆"  delay={180} variant="gold"     />
      </div>

      {/* world map */}
      <div className="animate-fade-in">
        <TripsMapSection
          trips={trips}
          selectedTripId={selectedTripId}
          tripsLink="/user/trips"
          canEdit={false}
        />
      </div>

      <SelectedTripCard
        tripsLink="/user/trips"
        tripsLinkLabel="My trips →"
        stats={selectedTripStats}
      />

      {/* all trips list */}
      {trips.length > 0 && (
        <div
          className="rounded-2xl border border-slate-700/60 p-4 sm:p-5 animate-slide-up"
          style={{ background: "rgba(255,255,255,0.7)" }}
        >
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-sm text-slate-100">My Trips</h3>
            <Link to="/user/trips" className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors">View all →</Link>
          </div>
          <div className="space-y-2">
            {trips.map((t) => {
              const phase      = tripPhase(t);
              const isSelected = String(t._id) === String(selectedTripId);
              return (
                <div
                  key={t._id}
                  onClick={() => setSelectedTripId(t._id)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl cursor-pointer transition-all duration-200 border ${
                    isSelected
                      ? "bg-indigo-900/30 border-indigo-600/40 shadow-md shadow-indigo-900/20"
                      : "border-transparent hover:bg-slate-800/60 hover:border-slate-700/60"
                  }`}
                >
                  {t.coverImage ? (
                    <img src={t.coverImage} alt={t.tripName} className="w-14 h-10 rounded-xl object-cover shrink-0" />
                  ) : (
                    <div className="w-14 h-10 rounded-xl bg-slate-700/60 flex items-center justify-center shrink-0">
                      <span className="text-base">✈️</span>
                    </div>
                  )}
                  <span className="flex-1 text-sm font-medium text-slate-200 truncate">{t.tripName}</span>
                  <span className={`text-[10px] px-2.5 py-0.5 rounded-full border capitalize font-medium ${phaseBadge(phase)}`}>{phase}</span>
                  {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0 animate-live-dot" />}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* alarm section */}
      {data && (
        <>
          <div className="flex items-center gap-4 py-1">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-700 to-transparent" />
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-1">Alarms</span>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-700 to-transparent" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: "My Groups",    value: data.totalGroups ?? 0,    icon: "👥", from: "from-violet-600/60", to: "to-purple-900/60", border: "border-violet-700/40" },
              { label: "Total Alarms", value: data.totalAlarms ?? 0,    icon: "⏰", from: "from-amber-600/60",  to: "to-orange-900/60", border: "border-amber-700/40"  },
              { label: "Active",       value: data.activeAlarms ?? 0,   icon: "🚨", from: "from-red-600/60",    to: "to-red-900/60",    border: "border-red-700/40"    },
              { label: "Completed",    value: data.completedAlarms ?? 0, icon: "✓", from: "from-slate-600/60", to: "to-slate-800/60",  border: "border-slate-600/40"  },
            ].map((s) => (
              <div
                key={s.label}
                className={`rounded-2xl p-4 bg-gradient-to-br ${s.from} ${s.to} border ${s.border} relative overflow-hidden hover:scale-[1.02] transition-transform`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-slate-100/60 text-xs">{s.label}</p>
                    <p className="text-2xl font-black text-slate-100 mt-1">{s.value}</p>
                  </div>
                  <span className="text-xl opacity-80">{s.icon}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-slate-800/80 p-4 sm:p-5" style={{ background: "rgba(255,255,255,0.8)" }}>
              <h3 className="font-bold text-sm mb-4 text-slate-100">Alarm status</h3>
              <AlarmStatusPieChart statusChart={data.statusChart} innerRadius={0} outerRadius={65} />
            </div>

            <div className="rounded-2xl border border-slate-800/80 p-4 sm:p-5" style={{ background: "rgba(255,255,255,0.8)" }}>
              <h3 className="font-bold text-sm mb-3 text-slate-100">My groups</h3>
              <ul className="space-y-1">
                {(data.groups || []).slice(0, 5).map((g) => (
                  <li key={g._id} className="text-sm py-2 border-b border-slate-800/80 last:border-0 text-slate-300 hover:text-slate-100 transition-colors">
                    {g.groupName}
                  </li>
                ))}
                {(!data.groups || data.groups.length === 0) && (
                  <li className="text-sm text-slate-500 py-3 text-center">No groups assigned.</li>
                )}
              </ul>
              <Link to="/user/groups" className="text-xs text-cyan-400 mt-3 inline-block hover:text-cyan-300 transition-colors">
                View all groups →
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
