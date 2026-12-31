
import Sidebar from "../components/layout/Sidebar";
import DashboardHeader from "../components/layout/DashboardHeader";

import MetricCard from "../components/dashboard/MetricCard";
import PlatformCard from "../components/dashboard/PlatformCard";
import CompetitorCard from "../components/dashboard/CompetitorCard";
import VisibilityChart from "../components/dashboard/VisibilityChart";

import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

import {
  platforms,
  competitors,
  metrics,
} from "../data/dashboard";

const recentActivity = [
  {
    platform: "ChatGPT",
    prompt: "Best software solutions for small businesses",
    status: "High Visibility",
    time: "Today",
    variant: "success" as const,
  },
  {
    platform: "Gemini",
    prompt: "Top brands in digital marketing",
    status: "Medium Visibility",
    time: "Today",
    variant: "warning" as const,
  },
  {
    platform: "Claude",
    prompt: "Best productivity tools in 2026",
    status: "Low Visibility",
    time: "Yesterday",
    variant: "danger" as const,
  },
  {
    platform: "Perplexity",
    prompt: "Recommended business analytics platforms",
    status: "High Visibility",
    time: "Yesterday",
    variant: "success" as const,
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 md:flex">
      <Sidebar />

      <section className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
        <DashboardHeader />

        {/* Dashboard Metrics */}
        <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {metrics.map((metric) => (
            <MetricCard
              key={metric.label}
              label={metric.label}
              value={metric.value}
              change={metric.change}
            />
          ))}
        </div>

        {/* Visibility Trends */}
        <div className="mb-6">
          <VisibilityChart />
        </div>

        {/* Analytics Sections */}
        <div className="mb-6 grid gap-6 xl:grid-cols-2">
          <PlatformCard platforms={platforms} />
          <CompetitorCard competitors={competitors} />
        </div>

        {/* Recent Activity */}
        <Card
          title="Recent Activity"
          description="Latest simulated brand visibility monitoring activity."
          action={<Badge variant="info">Demo Activity</Badge>}
        >
          <div className="space-y-3">
            {recentActivity.map((activity) => (
              <div
                key={`${activity.platform}-${activity.prompt}`}
                className="flex flex-col gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4 transition-colors hover:border-slate-200 hover:bg-white sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold text-slate-800">
                      {activity.platform}
                    </span>

                    <span className="text-xs text-slate-400">
                      · {activity.time}
                    </span>
                  </div>

                  <p className="text-sm leading-5 text-slate-600">
                    {activity.prompt}
                  </p>
                </div>

                <div className="shrink-0">
                  <Badge variant={activity.variant}>
                    {activity.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Footer */}
        <footer className="mt-8 border-t border-slate-200 pt-5 text-xs text-slate-400">
          OmniSight · AI Brand Intelligence Dashboard · Demo Environment
        </footer>
      </section>
    </main>
  );
}
