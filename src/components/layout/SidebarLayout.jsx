import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { useAppSelector } from "../../hooks";
import { ROLES } from "../../constants/enum";
import { SyncetraBrand, LOGO_ICON } from "../brand/SyncetraLogo";
import ProfileDropdown from "../profile/ProfileDropdown";
import TaskNotificationPopup from "../task-notification/TaskNotificationPopup";
import { useOffline } from "../../context/OfflineContext";

function ChevronLeft() {
  return (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
  );
}

const TOGGLE_BTN =
  "hidden sm:flex shrink-0 items-center justify-center w-7 h-7 rounded-full " +
  "bg-white hover:bg-[#fff1e2] border border-[#f5c4a1] text-[#c2410c] " +
  "shadow-[0_2px_8px_-3px_rgba(124,45,18,0.35)] hover:scale-110 transition-all duration-200";

// Side-menu rows — glass chips on a warm cream wash; the current page is a solid
// deep-orange pill with an amber edge. Every row carries a transparent 3px left
// border so toggling active/inactive never shifts the label.
const NAV_BASE =
  "flex items-center gap-3 px-3 py-2.5 rounded-xl border-l-[3px] text-[13.5px] font-semibold transition-all duration-200";
const NAV_ACTIVE =
  "border-[#f59e0b] bg-gradient-to-r from-[#d9580f] to-[#ee7a2a] text-white " +
  "shadow-[0_6px_14px_-8px_rgba(194,65,12,0.55)]";
const NAV_IDLE =
  "border-transparent bg-white/75 backdrop-blur-[3px] text-stone-800 shadow-[0_1px_4px_-2px_rgba(124,45,18,0.25)] " +
  "hover:bg-white hover:text-[#9a3412] hover:border-[#fb923c]";

export default function SidebarLayout({ menuItems = [], title = "Syncetra" }) {
  const { userInfo } = useAppSelector((s) => s.user);
  const [collapsed, setCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const role = userInfo?.user?.role;
  const isSuperAdmin = role === ROLES.SUPER_ADMIN;
  const isAdminSide = role === ROLES.ADMIN || isSuperAdmin;
  const base = isAdminSide ? "/admin" : "/user";
  const { isOnline, pendingCount, isSyncing } = useOffline();
  const bannerVisible = !isOnline || pendingCount > 0 || isSyncing;

  return (
    <div className={`h-screen w-full overflow-hidden flex bg-[#fffaf2] text-stone-900 transition-[padding-top] duration-200 ${bannerVisible ? "pt-9" : ""}`}>
      {mobileMenuOpen && (
        <div className={`fixed inset-0 bg-black/50 z-40 sm:hidden ${bannerVisible ? "top-9" : "top-0"}`} onClick={() => setMobileMenuOpen(false)} />
      )}

      <aside className={`${collapsed ? "w-20" : "w-64"} fixed sm:relative z-50 sm:z-30 flex flex-col overflow-hidden border-r border-[#c2410c]/20 bg-[#fff1dc] shadow-[8px_0_28px_-10px_rgba(194,65,12,0.22)] transition-all duration-300 shrink-0 ${mobileMenuOpen ? "translate-x-0" : "-translate-x-full sm:translate-x-0"} ${bannerVisible ? "top-9 h-[calc(100vh-2.25rem)]" : "top-0 h-screen"} sm:top-auto sm:h-full`}>

        {/* Background artwork — travel scene; a light wash keeps chips/labels legible */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <img src="/sidebar-bg.webp" alt="" className="h-full w-full object-cover object-center saturate-[.72]" />
          <div className="absolute inset-0 bg-white/30" />
        </div>


        {/* Logo / brand area with collapse toggle inside */}
        <div className="relative z-10 m-2.5 rounded-2xl border border-white/70 bg-white/80 backdrop-blur-sm shadow-[0_6px_18px_-8px_rgba(124,45,18,0.35)] p-3">
          {collapsed ? (
            <div className="flex flex-col items-center gap-2.5">
              <img src={LOGO_ICON} alt="Syncetra" className="w-10 h-10 object-contain" />
              <button
                type="button"
                onClick={() => setCollapsed(false)}
                title="Expand sidebar"
                className={TOGGLE_BTN}
              >
                <ChevronRight />
              </button>
            </div>
          ) : (
            <div className="flex items-start gap-2">
              <div className="flex-1 min-w-0 space-y-2">
                <SyncetraBrand variant="full" size="sm" />
                <p className="text-xs text-[#c2410c] font-bold tracking-wide">{title}</p>
                <p className="text-xs text-stone-700 font-medium truncate">{userInfo?.user?.name}</p>
              </div>
              <button
                type="button"
                onClick={() => setCollapsed(true)}
                title="Collapse sidebar"
                className={`${TOGGLE_BTN} mt-0.5`}
              >
                <ChevronLeft />
              </button>
            </div>
          )}
        </div>

        <nav className="relative z-10 flex-1 min-h-0 p-3 space-y-1 overflow-y-auto overscroll-contain sidebar-scroll">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={`${base}${item.path}`}
              end
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `${NAV_BASE} ${isActive ? NAV_ACTIVE : NAV_IDLE}`
              }
            >
              <span className="text-lg w-6 text-center shrink-0">{item.icon}</span>
              {!collapsed && <span className="truncate">{item.label}</span>}
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="flex-1 flex flex-col min-w-0 w-full h-full">
        <header className={`relative h-16 border-b border-[#f1d9bf] flex items-center px-4 sm:px-6 bg-[linear-gradient(90deg,#e3f0fa_0%,#f3f4f1_30%,#fff3e2_62%,#fde2c3_100%)] shadow-[0_6px_20px_-12px_rgba(124,45,18,0.35)] shrink-0 z-30`}>
          <button type="button" onClick={() => setMobileMenuOpen(true)} className="sm:hidden mr-3 p-2 rounded-lg bg-white/80 text-[#9a3412] hover:bg-white border border-[#f5c4a1]">☰</button>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/80 text-[#9a3412] border border-[#f5c4a1] tracking-wide shadow-sm">
            {isSuperAdmin ? "Super Admin" : isAdminSide ? "Administrator" : "Member"}
          </span>
          <div className="ml-auto"><ProfileDropdown base={base} /></div>
          <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#f5c4a1]/60 to-transparent" />
        </header>
        <main className="flex-1 min-h-0 w-full min-w-0 p-4 sm:p-6 overflow-y-auto overflow-x-hidden">
          <div className="w-full max-w-none"><Outlet /></div>
        </main>
      </div>

      {/* Task notification popup — members only */}
      {!isAdminSide && <TaskNotificationPopup />}
    </div>
  );
}
