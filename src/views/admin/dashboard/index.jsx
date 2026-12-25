import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAdminDashboard } from "../../../services/dashboard";
import { getTripHub } from "../../../services/trips";
import { getAdminGroups } from "../../../services/groups";
import { useTrip } from "../../../context/TripContext";
import TripsMapSection from "../../../components/trip/TripsMapSection";
import SelectedTripCard from "../../../components/trip/SelectedTripCard";
import AlarmStatusPieChart from "../../../components/dashboard/AlarmStatusPieChart";
import AlarmStatusBadge from "../../../components/alarms/AlarmStatusBadge";
import { tripPhase, phaseBadge } from "../../../components/trip/tripUtils";
import StatCard from "../../../components/ui/StatCard";
import { AppIcon } from "../../../components/ui/AppIcon";

/* ── Trip stat card ───────────────────────────────────────────────────────── */
const VARIANT_TONE = { total: "total", active: "active", upcoming: "upcoming", gold: "gold" };
function TripStatCard({ label, value, icon, variant }) {
  return <StatCard label={label} value={value} icon={icon} tone={VARIANT_TONE[variant] || "total"} live={variant === "active"} />;
}

/* ── Main component ───────────────────────────────────────────────────────── */
export default function AdminDashboard() {
  const { trips, selectedTrip, selectedTripId, setSelectedTripId } = useTrip();
  const [alarmData,   setAlarmData]   = useState(null);
  const [hub,         setHub]         = useState(null);
  const [memberCount, setMemberCount] = useState(null);

  useEffect(() => {
    getAdminDashboard().then((r) => setAlarmData(r?.data)).catch(() => {});
  }, []);

  useEffect(() => {
    setHub(null); setMemberCount(null);
    if (!selectedTripId) return;
    getTripHub(selectedTripId).then((r) => setHub(r?.data)).catch(() => {});
    getAdminGroups()
      .then((r) => {
        const linked = (r?.data || []).find((g) => String(g.tripId) === String(selectedTripId));
        setMemberCount(linked?.members?.length ?? null);
      })
      .catch(() => {});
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

  const expenseSummary = hub?.expenseSummary;
  const tripBudget = Number(expenseSummary?.plannedBudget ?? selectedTrip?.budget ?? 0);
  const tripSpent = Number(expenseSummary?.totalSpent ?? 0);
  const tripBalance = Number(
    (expenseSummary?.shareCollectionRemaining ?? 0) + (expenseSummary?.sponsorRemaining ?? 0)
  );

  const selectedTripStats = [
    {
      label: "Members",
      value: memberCount != null ? memberCount : (expenseSummary?.memberCount ?? "—"),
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
      value: hub ? `₹${tripSpent.toLocaleString()}` : "—",
      icon: "💸",
      accent: "slate",
    },
    {
      label: "Funds Left",
      value: hub ? `₹${tripBalance.toLocaleString()}` : "—",
      icon: "💳",
      accent: "emerald",
    },
  ];

  return (
    <div className="space-y-7 w-full max-w-none">

      {/* title */}
      <div className="animate-fade-in relative overflow-hidden rounded-2xl border border-[#fed7aa] bg-gradient-to-br from-white via-[#fffaf3] to-[#ffeed8] px-5 py-5 shadow-[0_16px_40px_-24px_rgba(194,65,12,0.45)]">
        <div className="pointer-events-none absolute -right-10 -top-12 h-48 w-48 rounded-full" style={{ background: "radial-gradient(circle, rgba(251,191,36,0.30) 0%, transparent 70%)" }} aria-hidden />
        <p className="relative text-[12px] font-bold uppercase tracking-[0.18em] text-[#c2410c]">Overview</p>
        <h1 className="relative mt-1 text-3xl font-black bg-gradient-to-r from-stone-900 via-stone-800 to-orange-700 bg-clip-text text-transparent">
          Dashboard
        </h1>
        <p className="text-slate-500 text-sm mt-1">Trip overview &amp; operations centre</p>
      </div>

      {/* trip stat cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <TripStatCard label="Total Trips"  value={tripStats.total}     icon="🗺️"  variant="total"    />
        <TripStatCard label="Active"       value={tripStats.active}    icon="✈️"  variant="active"   />
        <TripStatCard label="Upcoming"     value={tripStats.upcoming}  icon="📅"  variant="upcoming" />
        <TripStatCard label="Completed"    value={tripStats.completed} icon="🏆"  variant="gold"     />
      </div>

      {/* world map */}
      <div className="animate-fade-in">
        <TripsMapSection trips={trips} selectedTripId={selectedTripId} />
      </div>

      <SelectedTripCard
        tripsLink="/admin/trips"
        tripsLinkLabel="Manage trips →"
        stats={selectedTripStats}
      />

      {/* all trips */}
      {trips.length > 0 && (
        <div className="rounded-2xl border border-slate-700/60 p-4 sm:p-5 animate-slide-up" style={{ background: "rgba(255,255,255,0.7)" }}>
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-sm text-slate-100">All Trips</h3>
            <Link to="/admin/trips" className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors">Manage →</Link>
          </div>
          <div className="space-y-2">
            {trips.map((t) => {
              const phase = tripPhase(t);
              const isSel = String(t._id) === String(selectedTripId);
              return (
                <div
                  key={t._id}
                  onClick={() => setSelectedTripId(t._id)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl cursor-pointer transition-all duration-200 border ${isSel ? "bg-indigo-900/30 border-indigo-600/40" : "border-transparent hover:bg-slate-800/60 hover:border-slate-700/60"}`}
                >
                  {t.coverImage
                    ? <img src={t.coverImage} alt={t.tripName} className="w-14 h-10 rounded-xl object-cover shrink-0" />
                    : <div className="w-14 h-10 rounded-xl bg-slate-700/60 flex items-center justify-center shrink-0"><span><AppIcon e="✈" /></span></div>
                  }
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-200 truncate">{t.tripName}</p>
                    {t.location?.name && <p className="text-[10px] text-slate-500 truncate"><AppIcon e="📍" /> {t.location.name.split(",")[0]}</p>}
                  </div>
                  <span className={`text-[10px] px-2.5 py-0.5 rounded-full border capitalize font-medium ${phaseBadge(phase)}`}>{phase}</span>
                  {isSel && <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0 animate-live-dot" />}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* alarm section */}
      {alarmData && (
        <>
          <div className="flex items-center gap-4 py-1">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-700 to-transparent" />
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-1">Alarms</span>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-700 to-transparent" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <StatCard label="Active Groups" value={alarmData.activeGroups ?? 0} icon="👥" tone="total" />
            <StatCard label="Total Users"   value={alarmData.totalUsers ?? 0}   icon="📱" tone="upcoming" />
            <StatCard label="Total Alarms"  value={alarmData.totalAlarms ?? 0}  icon="⏰" tone="gold" />
            <StatCard label="Active Alarms" value={alarmData.activeAlarms ?? 0} icon="🚨" tone="danger" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-[#fed7aa] bg-white p-5 shadow-[0_6px_18px_-14px_rgba(124,45,18,0.35)]">
              <h3 className="font-bold text-sm mb-4 text-slate-100">Alarm status</h3>
              <AlarmStatusPieChart statusChart={alarmData.statusChart} />
            </div>

            <div className="rounded-2xl border border-[#fed7aa] bg-white p-5 shadow-[0_6px_18px_-14px_rgba(124,45,18,0.35)]">
              <div className="flex justify-between mb-4">
                <h3 className="font-bold text-sm text-slate-100">Recent alarms</h3>
                <Link to="/admin/alarms" className="text-xs text-red-400 hover:text-red-300 transition-colors">View all</Link>
              </div>
              <ul className="space-y-1">
                {(alarmData.recentAlarms || []).slice(0, 6).map((a) => (
                  <li key={a._id} className="flex justify-between items-center py-2 border-b border-slate-800/80 last:border-0 group">
                    <span className="text-sm text-slate-300 group-hover:text-slate-100 transition-colors truncate flex-1 mr-2">{a.title}</span>
                    <AlarmStatusBadge status={a.status} />
                  </li>
                ))}
                {(!alarmData.recentAlarms || alarmData.recentAlarms.length === 0) && (
                  <li className="text-sm text-slate-500 py-3 text-center">No recent alarms.</li>
                )}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl border border-[#fed7aa] bg-white p-5 shadow-[0_6px_18px_-14px_rgba(124,45,18,0.35)]">
            <h3 className="font-bold text-sm mb-4 text-slate-100">Alarm actions</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <Link to="/admin/alarms/schedule"
                className="p-3.5 rounded-xl border border-red-700/60 text-center text-xs font-bold text-slate-100 transition-all hover:scale-[1.02]"
                style={{ background: "linear-gradient(135deg,rgba(220,38,38,0.5),rgba(185,28,28,0.4))" }}>
                <AppIcon e="🔔" /> Schedule Alarm
              </Link>
              {[
                { to: "/admin/alarms/active", label: "⚡ Active Alarms" },
                { to: "/admin/alarms",        label: "📋 Alarm History" },
                { to: "/admin/groups",        label: "👥 Manage Groups" },
              ].map((a) => (
                <Link key={a.to} to={a.to}
                  className="p-3.5 rounded-xl border border-slate-700/60 text-center text-xs font-semibold text-slate-300 hover:bg-slate-700/60 hover:text-slate-100 hover:border-slate-600 hover:scale-[1.03] transition-all"
                  style={{ background: "rgba(255,255,255,0.6)" }}>
                  {a.label}
                </Link>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
