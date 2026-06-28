import { Search } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { useRole } from "@/hooks/useRole";
import { useAppData } from "@/store/AppData";
import { NotificationBell } from "./NotificationBell";
import { initials } from "@/lib/format";

interface TopBarProps {
  title: string;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
}

export function TopBar({
  title,
  searchValue = "",
  onSearchChange,
}: TopBarProps) {
  const { role, currentUser, setCurrentUserId } = useRole();
  const { team } = useAppData();
  const navigate = useNavigate();
  const location = useLocation();

  // Global search jumps to the borrowers list and filters it in real time.
  function handleSearch(value: string) {
    onSearchChange?.(value);
    if (value && location.pathname !== "/borrowers") {
      navigate("/borrowers");
    }
  }

  return (
    <header className="flex h-16 flex-shrink-0 items-center gap-4 border-b border-border bg-white px-6">
      <h1 className="flex-shrink-0 font-display text-xl font-bold tracking-tight text-text-primary">
        {title}
      </h1>

      {/* Global borrower search */}
      <div className="ml-auto flex items-center">
        <div className="relative">
          <Search
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchValue}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Search borrowers..."
            aria-label="Search borrowers"
            className="h-9 w-64 rounded-md border border-border bg-bg-subtle pl-9 pr-3 text-sm text-text-primary placeholder:text-text-secondary focus:border-brand-primary focus:bg-white"
          />
        </div>
      </div>

      {/* Dev "View as" toggle: preview the dashboard as any team member, with
          their role and granted page access applied (mock only). */}
      <label className="flex items-center gap-2 text-xs text-text-secondary">
        <span className="sr-only sm:not-sr-only">View as</span>
        <select
          value={currentUser.id}
          onChange={(e) => setCurrentUserId(e.target.value)}
          aria-label="View dashboard as team member (developer toggle)"
          className="h-9 max-w-[200px] rounded-md border border-border bg-white px-2 text-sm text-text-primary focus:border-brand-primary"
        >
          {team.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name} ({m.role})
            </option>
          ))}
        </select>
      </label>

      {/* Notification bell with dropdown */}
      <NotificationBell />

      {/* User avatar + role badge */}
      <div className="flex items-center gap-2.5">
        <span
          className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-primary text-sm font-medium text-text-inverse"
          aria-hidden="true"
        >
          {initials(currentUser.name)}
        </span>
        <div className="hidden leading-tight lg:block">
          <p className="text-sm font-medium text-text-primary">
            {currentUser.name}
          </p>
          <span className="inline-flex rounded-sm bg-brand-accent-soft px-1.5 py-0.5 text-xs font-medium text-[#8a5a00]">
            {role}
          </span>
        </div>
      </div>
    </header>
  );
}
