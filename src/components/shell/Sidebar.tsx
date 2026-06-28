import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Mail,
  UsersRound,
  SlidersHorizontal,
  Code2,
  CreditCard,
  Settings,
  LogOut,
  type LucideIcon,
} from "lucide-react";
import { useRole } from "@/hooks/useRole";
import { institution } from "@/data/mock";
import { initials } from "@/lib/format";
import type { Feature } from "@/types";

interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
  feature: Feature;
}

const NAV_ITEMS: NavItem[] = [
  { to: "/overview", label: "Overview", icon: LayoutDashboard, feature: "overview" },
  { to: "/borrowers", label: "Borrowers", icon: Users, feature: "borrowers" },
  { to: "/invitations", label: "Invitations", icon: Mail, feature: "invitations" },
  { to: "/team", label: "Team", icon: UsersRound, feature: "team" },
  {
    to: "/configuration",
    label: "Configuration",
    icon: SlidersHorizontal,
    feature: "configuration",
  },
  { to: "/api-keys", label: "API Keys", icon: Code2, feature: "api-keys" },
  { to: "/billing", label: "Billing", icon: CreditCard, feature: "billing" },
];

function BrandMark() {
  return (
    <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#1B6B3A" />
      <path
        d="M16 7a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 3.6a5.4 5.4 0 0 1 5.4 5.4H16Z"
        fill="#02111A"
      />
      <circle cx="16" cy="16" r="2.4" fill="#F5A623" />
    </svg>
  );
}

export function Sidebar() {
  const { hasAccess, currentUser } = useRole();

  // Visibility (T011): nav items the current user's role AND granted page
  // access do not permit are removed.
  const visibleItems = NAV_ITEMS.filter((item) => hasAccess(item.feature));

  return (
    <aside
      className="flex h-full w-60 flex-shrink-0 flex-col bg-bg-deep text-text-inverse"
      aria-label="Primary navigation"
    >
      {/* Org branding */}
      <div className="flex items-center gap-3 border-b border-border-dark px-5 py-5">
        <BrandMark />
        <div className="min-w-0">
          <p className="truncate font-display text-[15px] font-bold leading-tight text-text-inverse">
            {institution.legalName}
          </p>
          <p className="text-xs text-white/50">Powered by Idanimo</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <ul className="flex flex-col gap-1">
          {visibleItems.map(({ to, label, icon: Icon }) => (
            <li key={to}>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  [
                    "group flex items-center gap-3 rounded-md border-l-2 px-3 py-2.5 text-sm transition-colors duration-150",
                    isActive
                      ? "border-brand-accent bg-white/[0.06] font-medium text-text-inverse"
                      : "border-transparent text-white/65 hover:bg-white/[0.04] hover:text-text-inverse",
                  ].join(" ")
                }
              >
                <Icon size={18} strokeWidth={2} aria-hidden="true" />
                <span>{label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Bottom: user + settings + logout */}
      <div className="border-t border-border-dark px-3 py-4">
        <div className="flex items-center gap-3 rounded-md px-2 py-2">
          <span
            className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-brand-primary text-sm font-medium text-text-inverse"
            aria-hidden="true"
          >
            {initials(currentUser.name)}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-text-inverse">
              {currentUser.name}
            </p>
            <p className="truncate text-xs text-white/50">{currentUser.role}</p>
          </div>
        </div>
        <div className="mt-1 flex flex-col gap-0.5">
          <NavLink
            to="/configuration"
            className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-white/65 transition-colors hover:bg-white/[0.04] hover:text-text-inverse"
          >
            <Settings size={18} aria-hidden="true" />
            <span>Settings</span>
          </NavLink>
          <button
            type="button"
            className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-white/65 transition-colors hover:bg-white/[0.04] hover:text-text-inverse"
          >
            <LogOut size={18} aria-hidden="true" />
            <span>Log out</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
