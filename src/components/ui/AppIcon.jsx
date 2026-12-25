import {
  AlarmClock, Armchair, Backpack, BadgeCheck, Banknote, BarChart3, BedDouble, Bell, Bike, Briefcase, Bus,
  CalendarDays, Camera, Car, Check, CheckCircle2, Circle, Clapperboard, Clock, CreditCard, Crown, Drama,
  Eye, Flag, Folder, FolderOpen, Fuel, Gift, Hand, Hourglass, Hotel, IdCard, Image as ImageIcon, Landmark,
  Lock, Map as MapIcon, MapPin, Megaphone, Menu as MenuIcon, Moon, Mountain, Package, PartyPopper, Pencil,
  Pill, Pin, Plane, Radio, Receipt, RefreshCw, Rocket, Route, Satellite, Search, Shield, ShoppingBag,
  Siren, Smartphone, Sparkles, Target, Trash2, TriangleAlert, Trophy, Umbrella, Upload, User, Users,
  Utensils, Vote, Wallet, X, Zap, ClipboardList, FileText, Building2,
} from "lucide-react";

/**
 * Emoji → professional line-icon map. Data in the app still stores emoji strings
 * (menu config, stat cards, …); they are rendered through <AppIcon>/<Glyph>.
 */
const MAP = {
  "✓": Check, "✔": Check, "✔️": Check, "✅": CheckCircle2,
  "✗": X, "✕": X, "❌": X, "✖": X,
  "📍": MapPin, "📌": Pin, "✈️": Plane, "✈": Plane,
  "👥": Users, "👤": User, "👨": User, "👩": User, "👧": User, "👦": User,
  "📅": CalendarDays, "🗓️": CalendarDays, "🗓": CalendarDays,
  "🏢": Building2, "🏆": Trophy, "🏨": Hotel, "💳": CreditCard, "🗺️": MapIcon, "🗺": MapIcon,
  "📷": Camera, "📸": Camera, "💸": Banknote, "💵": Banknote, "💰": Wallet,
  "🚗": Car, "🚙": Car, "🚐": Bus, "🚌": Bus, "🛺": Car, "🏍️": Bike, "🏍": Bike,
  "📋": ClipboardList, "⚠️": TriangleAlert, "⚠": TriangleAlert, "⚡": Zap, "🚨": Siren, "🏁": Flag,
  "🍽️": Utensils, "🍽": Utensils, "🍳": Utensils, "🍛": Utensils,
  "📝": FileText, "📄": FileText, "🛏️": BedDouble, "🛌": BedDouble, "⏰": AlarmClock,
  "🗳️": Vote, "🗳": Vote, "🖼️": ImageIcon, "🖼": ImageIcon, "⏳": Hourglass, "👑": Crown, "🌙": Moon,
  "🔔": Bell, "🧾": Receipt, "🎉": PartyPopper, "🚀": Rocket, "📦": Package, "🎁": Gift, "🔍": Search,
  "🪪": IdCard, "💺": Armchair, "📊": BarChart3, "🎒": Backpack, "🎭": Drama, "🛍️": ShoppingBag, "💊": Pill,
  "✨": Sparkles, "🌟": Sparkles, "✦": Sparkles, "🛰": Satellite, "📡": Radio, "👁️": Eye, "👁": Eye,
  "✏️": Pencil, "✎": Pencil, "🕐": Clock, "🏔️": Mountain, "⛰️": Mountain, "🧳": Briefcase, "💼": Briefcase,
  "🏖️": Umbrella, "🏛️": Landmark, "🛕": Landmark, "☰": MenuIcon, "🛡️": Shield, "📣": Megaphone,
  "📱": Smartphone, "⛽": Fuel, "🛣️": Route, "📁": Folder, "📂": FolderOpen, "🎬": Clapperboard,
  "📤": Upload, "🗑️": Trash2, "🔒": Lock, "🎯": Target, "🙌": Hand, "👋": Hand, "🔄": RefreshCw,
  "🏅": BadgeCheck,
};

const norm = (s) => String(s).replace(/\uFE0F/g, "");
const LOOKUP = new Map(Object.entries(MAP).map(([k, v]) => [norm(k), v]));

export const hasIcon = (e) => LOOKUP.has(norm(e));

/** <AppIcon e="📍" /> — inline line icon that scales with the surrounding font size. */
export function AppIcon({ e, className = "", strokeWidth = 1.9, ...rest }) {
  const Cmp = LOOKUP.get(norm(e)) || Circle;
  return (
    <Cmp
      aria-hidden="true"
      strokeWidth={strokeWidth}
      className={`inline-block shrink-0 w-[1.15em] h-[1.15em] align-[-0.2em] ${className}`}
      {...rest}
    />
  );
}

/** Render a stored icon value: a known emoji becomes a line icon, anything else is shown as-is. */
export function Glyph({ value, className = "", ...rest }) {
  if (typeof value === "string" && hasIcon(value.trim())) {
    return <AppIcon e={value.trim()} className={className} {...rest} />;
  }
  return value ?? null;
}

export default AppIcon;
