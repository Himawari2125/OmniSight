
import Sidebar from "../components/layout/Sidebar";
import DashboardHeader from "../components/layout/DashboardHeader";

import MetricCard from "../components/dashboard/MetricCard";
import PlatformCard from "../components/dashboard/PlatformCard";
import CompetitorCard from "../components/dashboard/CompetitorCard";

import {
  platforms,
  competitors,
  metrics,
} from "../data/dashboard";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 md:flex">
      <Sidebar />

      <section className="min-w-0 flex-1 p-5 md:p-8">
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

        {/* Analytics Sections */}
        <div className="grid gap-6 xl:grid-cols-2">
          <PlatformCard platforms={platforms} />
          <CompetitorCard competitors={competitors} />
        </div>

        <footer className="mt-8 border-t border-slate-800 pt-5 text-xs text-slate-500">
          OmniSight · AI Brand Intelligence Dashboard · Demo Environment
        </footer>
      </section>
    </main>
  );
}
