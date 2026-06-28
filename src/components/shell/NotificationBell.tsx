import { Bell } from "lucide-react";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { useAppData } from "@/store/AppData";
import { timeAgo } from "@/lib/format";

export function NotificationBell() {
  const { notifications, markAllRead } = useAppData();
  const unread = notifications.filter((n) => !n.read).length;

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button
          type="button"
          aria-label={`Notifications${unread ? `, ${unread} unread` : ""}`}
          className="relative flex h-9 w-9 items-center justify-center rounded-md text-text-secondary transition-colors hover:bg-bg-subtle hover:text-text-primary"
        >
          <Bell size={19} aria-hidden="true" />
          {unread > 0 && (
            <span className="absolute right-1.5 top-1.5 flex h-2 w-2 rounded-full bg-destructive ring-2 ring-white" />
          )}
        </button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={8}
          className="z-[200] w-80 overflow-hidden rounded-md border border-border bg-white shadow-card motion-safe:animate-scale-in"
        >
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <span className="text-sm font-medium text-text-primary">
              Notifications
            </span>
            <button
              type="button"
              onClick={() => markAllRead()}
              className="text-xs font-medium text-brand-primary hover:underline"
            >
              Mark all read
            </button>
          </div>
          <ul className="max-h-80 overflow-y-auto">
            {notifications.map((n) => (
              <li
                key={n.id}
                className="flex gap-2.5 border-b border-border px-4 py-3 last:border-0"
              >
                <span
                  className={`mt-1.5 h-2 w-2 flex-shrink-0 rounded-full ${
                    n.read ? "bg-transparent" : "bg-brand-primary"
                  }`}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-sm font-medium text-text-primary">
                    {n.title}
                  </p>
                  <p className="text-sm text-text-secondary">{n.description}</p>
                  <p className="mt-0.5 text-xs text-text-secondary">
                    {timeAgo(n.timestamp, new Date("2025-01-24T10:00:00"))}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
