
import Sidebar from "../../components/layout/Sidebar";
import DashboardHeader from "../../components/layout/DashboardHeader";
import { platforms } from "../../data/dashboard";
import { Activity, Bot, Eye, MessageSquare } from "lucide-react";

export default function PlatformsPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 md:flex">
      <Sidebar />

      <section className="min-w-0 flex-1 p-5 md:p-8">
        <DashboardHeader />

        <div className="mb-8">
          <h3 className="text-xl font-semibold">AI Platforms</h3>
          <p className="mt-2 text-sm text-slate-400">
            Explore your brand visibility across major AI platforms.
          </p>
        </div>

        <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <div className="flex items-center gap-3 text-blue-400">
              <Bot size={20} />
              <span className="text-sm">Monitored platforms</span>
            </div>
            <p className="mt-4 text-3xl font-bold">{platforms.length}</p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <div className="flex items-center gap-3 text-emerald-400">
              <MessageSquare size={20} />
              <span className="text-sm">Sample mentions</span>
            </div>
            <p className="mt-4 text-3xl font-bold">
              {platforms.reduce((total, item) => total + item.mentions, 0)}
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <div className="flex items-center gap-3 text-violet-400">
              <Eye size={20} />
              <span className="text-sm">Average visibility</span>
            </div>
            <p className="mt-4 text-3xl font-bold">
              {(
                platforms.reduce(
                  (total, item) => total + Number.parseInt(item.visibility),
                  0
                ) / platforms.length
              ).toFixed(1)}
              %
            </p>
          </div>
        </div>

        <section className="rounded-xl border border-slate-800 bg-slate-900 p-6">
          <div className="mb-6 flex items-center gap-3">
            <Activity className="text-blue-400" />
            <div>
              <h3 className="text-lg font-semibold">
                Platform Visibility
              </h3>
              <p className="text-sm text-slate-400">
                Illustrative brand performance by platform.
              </p>
            </div>
          </div>

          <div className="space-y-7">
            {platforms.map((platform) => (
              <div key={platform.name}>
                <div className="mb-2 flex items-center justify-between">
                  <div>
                    <p className="font-medium">{platform.name}</p>
                    <p className="mt-1 text-xs text-slate-500">
                      {platform.mentions} sample mentions
                    </p>
                  </div>
                  <span className="font-semibold">
                    {platform.visibility}
                  </span>
                </div>

                <div className="h-2.5 overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full bg-blue-500"
                    style={{ width: platform.visibility }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <p className="mt-6 text-xs text-slate-500">
          Demo environment · All platform figures are simulated sample data,
          not actual AI platform measurements.
        </p>
      </section>
    </main>
  );
}
