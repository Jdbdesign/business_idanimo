import {
  CheckCircle2,
  Users,
  Mail,
  FileText,
} from "lucide-react";
import { Link } from "react-router-dom";
import { usePageTitle } from "@/components/shell/AppShell";
import { MetricCard } from "@/components/ui/MetricCard";
import { SkeletonCard, SkeletonBlock } from "@/components/ui/Skeleton";
import { ActivityFeed } from "@/components/dashboard/ActivityFeed";
import { RiskDistributionChart } from "@/components/dashboard/RiskDistributionChart";
import { RecentAnalysesTable } from "@/components/dashboard/RecentAnalysesTable";
import { useMockLoading } from "@/hooks/useMockLoading";
import {
  dashboardMetrics,
  riskDistribution,
  borrowers,
} from "@/data/mock";
import type { ActivityEvent } from "@/types";

const METRIC_ICONS = {
  analyses: CheckCircle2,
  borrowers: Users,
  invitations: Mail,
  statements: FileText,
} as const;

// Aggregate the most recent events across borrowers for the feed.
const recentActivity: ActivityEvent[] = borrowers
  .flatMap((b) => b.activity)
  .sort((a, b) => b.timestamp.localeCompare(a.timestamp))
  .slice(0, 8);

const recentAnalyses = [...borrowers]
  .filter((b) => b.idanimoScore !== null || b.status === "Analysis Running")
  .sort((a, b) => b.lastUpdated.localeCompare(a.lastUpdated))
  .slice(0, 5);

export function Overview() {
  usePageTitle("Overview");
  const loading = useMockLoading();

  return (
    <div className="p-6 lg:p-8">
      {/* Metric cards */}
      <section className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {loading
          ? Array.from({ length: 4 }).map((_, i) => (
              <SkeletonCard key={i} lines={1} />
            ))
          : dashboardMetrics.map((m) => (
              <MetricCard
                key={m.key}
                icon={METRIC_ICONS[m.key as keyof typeof METRIC_ICONS]}
                label={m.label}
                value={m.value}
                trend={m.trend}
                trendDirection={m.trendDirection}
              />
            ))}
      </section>

      {/* Recent activity + risk distribution */}
      <section className="mt-6 grid gap-4 lg:grid-cols-[3fr_2fr]">
        <div className="rounded-md border border-border bg-white p-6 shadow-card">
          <h2 className="mb-5 font-display text-lg font-bold text-text-primary">
            Recent activity
          </h2>
          {loading ? (
            <div className="flex flex-col gap-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <SkeletonBlock key={i} className="h-9" />
              ))}
            </div>
          ) : (
            <ActivityFeed events={recentActivity} />
          )}
        </div>

        <div className="rounded-md border border-border bg-white p-6 shadow-card">
          <h2 className="mb-2 font-display text-lg font-bold text-text-primary">
            Risk distribution
          </h2>
          {loading ? (
            <SkeletonBlock className="mx-auto mt-4 h-52 w-52 rounded-full" />
          ) : (
            <RiskDistributionChart data={riskDistribution} />
          )}
        </div>
      </section>

      {/* Recent analyses */}
      <section className="mt-6">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-text-primary">
            Recent analyses
          </h2>
          <Link
            to="/borrowers"
            className="text-sm font-medium text-brand-primary hover:underline"
          >
            View all
          </Link>
        </div>
        <RecentAnalysesTable borrowers={recentAnalyses} loading={loading} />
      </section>
    </div>
  );
}
