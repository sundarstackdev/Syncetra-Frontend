import { formatAlarmStatus } from "../../utils/alarmUtils";

export const ALARM_STATUS_THEME = {
  active: {
    glow: "239,68,68",
    badge: "bg-red-600/25 text-red-300 border border-red-500/50",
  },
  scheduled: {
    glow: "59,130,246",
    badge: "bg-white text-stone-700 border border-[#e0d6c7]",
  },
  completed: {
    glow: "34,197,94",
    badge: "bg-white text-stone-700 border border-[#e0d6c7]",
  },
  cancelled: {
    glow: "100,116,139",
    badge: "bg-white text-stone-700 border border-[#e0d6c7]",
  },
};

export const getAlarmTheme = (status) =>
  ALARM_STATUS_THEME[(status || "").toLowerCase()] || ALARM_STATUS_THEME.cancelled;

/** Glowing pill badge for alarm status (Active, Scheduled, Cancelled, etc.) */
export default function AlarmStatusBadge({ status, className = "" }) {
  const theme = getAlarmTheme(status);
  return (
    <span
      className={`inline-flex items-center text-[10px] font-semibold px-2.5 py-1 rounded-md shrink-0 ${theme.badge} ${className}`}
      
    >
      {formatAlarmStatus(status)}
    </span>
  );
}
