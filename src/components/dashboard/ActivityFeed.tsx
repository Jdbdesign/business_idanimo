import {
  Mail,
  UserPlus,
  FileText,
  PlayCircle,
  CheckCircle2,
  AlertTriangle,
  Users,
  MessageSquare,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { timeAgo } from "@/lib/format";
import type { ActivityEvent } from "@/types";

const ICONS: Record<ActivityEvent["type"], LucideIcon> = {
  invitation: Mail,
  registration: UserPlus,
  document: FileText,
  "analysis-started": PlayCircle,
  "analysis-complete": CheckCircle2,
  "risk-flag": AlertTriangle,
  team: Users,
  message: MessageSquare,
};

const ICON_COLOR: Record<ActivityEvent["type"], string> = {
  invitation: "var(--text-secondary)",
  registration: "var(--info)",
  document: "var(--warning)",
  "analysis-started": "var(--brand-accent)",
  "analysis-complete": "var(--success)",
  "risk-flag": "var(--destructive)",
  team: "var(--brand-primary)",
  message: "var(--info)",
};

interface ActivityFeedProps {
  events: ActivityEvent[];
}

export function ActivityFeed({ events }: ActivityFeedProps) {
  return (
    <ul className="flex flex-col">
      {events.map((event, i) => {
        const Icon = ICONS[event.type];
        const color = ICON_COLOR[event.type];
        const isLast = i === events.length - 1;
        return (
          <li key={event.id} className="flex gap-3">
            <div className="flex flex-col items-center">
              <span
                className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full"
                style={{
                  color,
                  backgroundColor: `color-mix(in srgb, ${color} 12%, white)`,
                }}
              >
                <Icon size={16} aria-hidden="true" />
              </span>
              {!isLast && <span className="my-1 w-px flex-1 bg-border" />}
            </div>
            <div className={`min-w-0 flex-1 ${isLast ? "pb-0" : "pb-5"}`}>
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm text-text-primary">{event.description}</p>
                {event.status && <Badge variant={event.status} />}
              </div>
              <p className="mt-0.5 text-xs text-text-secondary">
                {timeAgo(event.timestamp, new Date("2025-01-24T10:00:00"))}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
