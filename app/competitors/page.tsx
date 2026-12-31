
import Sidebar from "../../components/layout/Sidebar";
import DashboardHeader from "../../components/layout/DashboardHeader";
import CompetitorCard from "../../components/dashboard/CompetitorCard";
import { competitors } from "../../data/dashboard";

export default function CompetitorsPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 md:flex">
      <Sidebar />

      <section className="min-w-0 flex-1 p-5 md:p-8">
        <DashboardHeader />

        <div className="mb-8">
          <h3 className="text-xl font-semibold">Competitor Analysis</h3>
          <p className="mt-2 text-sm text-slate-400">
            Compare your brand&apos;s illustrative AI visibility against competitors.
          </p>
        </div>

        <div className="grid gap-6 xl:grid-cols-2">
          <CompetitorCard competitors={competitors} />

          <section className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <h3 className="text-lg font-semibold">Competitive Insights</h3>
            <p className="mt-2 text-sm text-slate-400">
              Sample observations based on the demo visibility scores.
            </p>

            <div className="mt-6 space-y-4">
              <div className="rounded-lg border border-slate-800 bg-slate-950 p-4">
                <p className="text-sm text-slate-400">Your brand score</p>
                <p className="mt-2 text-2xl font-bold text-blue-400">64%</p>
              </div>

              <div className="rounded-lg border border-slate-800 bg-slate-950 p-4">
                <p className="text-sm text-slate-400">
                  Highest competitor score
                </p>
                <p className="mt-2 text-2xl font-bold">51%</p>
              </div>

              <div className="rounded-lg border border-slate-800 bg-slate-950 p-4">
                <p className="text-sm text-slate-400">Difference</p>
                <p className="mt-2 text-2xl font-bold text-emerald-400">
                  +13 points
                </p>
              </div>
            </div>
          </section>
        </div>

        <p className="mt-6 text-xs text-slate-500">
          Demo environment · All competitor figures are simulated sample data.
        </p>
      </section>
    </main>
  );
}
