
import Sidebar from "../../components/layout/Sidebar";
import DashboardHeader from "../../components/layout/DashboardHeader";
import {
  Lightbulb,
  TrendingUp,
  FileText,
  Target,
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

const recommendations = [
  {
    title: "Improve brand coverage in AI answers",
    description:
      "Create detailed, helpful content around topics where your sample visibility is currently low.",
    category: "Content Strategy",
    priority: "High",
    impact: "High impact",
    icon: TrendingUp,
  },
  {
    title: "Create competitor comparison content",
    description:
      "Develop factual comparison pages explaining your product features and differentiators.",
    category: "Competitor Strategy",
    priority: "High",
    impact: "High impact",
    icon: Target,
  },
  {
    title: "Strengthen frequently asked questions",
    description:
      "Add clear answers to common customer questions using structured headings and relevant information.",
    category: "Content Optimization",
    priority: "Medium",
    impact: "Medium impact",
    icon: FileText,
  },
];

export default function RecommendationsPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 md:flex">
      <Sidebar />

      <section className="min-w-0 flex-1 p-5 md:p-8">
        <DashboardHeader />

        <div className="mb-8">
          <h3 className="text-xl font-semibold">AI Recommendations</h3>
          <p className="mt-2 text-sm text-slate-400">
            Suggested actions to improve your brand visibility.
          </p>
        </div>

        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <Lightbulb className="text-blue-400" size={22} />
            <p className="mt-4 text-sm text-slate-400">Total suggestions</p>
            <p className="mt-2 text-3xl font-bold">12</p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <AlertCircle className="text-amber-400" size={22} />
            <p className="mt-4 text-sm text-slate-400">High priority</p>
            <p className="mt-2 text-3xl font-bold">4</p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <CheckCircle2 className="text-emerald-400" size={22} />
            <p className="mt-4 text-sm text-slate-400">Completed</p>
            <p className="mt-2 text-3xl font-bold">3</p>
          </div>
        </div>

        <div className="mb-6 flex items-center justify-between">
          <h3 className="text-lg font-semibold">Suggested Actions</h3>
          <span className="text-xs text-slate-500">Demo recommendations</span>
        </div>

        <div className="space-y-4">
          {recommendations.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="rounded-xl border border-slate-800 bg-slate-900 p-6 transition hover:border-slate-700"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                  <div className="rounded-lg bg-blue-500/10 p-3 text-blue-400">
                    <Icon size={22} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <h4 className="font-semibold">{item.title}</h4>
                      <span
                        className={`rounded-full px-3 py-1 text-xs ${
                          item.priority === "High"
                            ? "bg-red-500/10 text-red-400"
                            : "bg-amber-500/10 text-amber-400"
                        }`}
                      >
                        {item.priority} priority
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-6 text-slate-400">
                      {item.description}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-500">
                      <span>{item.category}</span>
                      <span>{item.impact}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="flex shrink-0 items-center gap-2 self-start rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-300 transition hover:bg-slate-800"
                  >
                    Review <ArrowUpRight size={16} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-6 text-xs text-slate-500">
          Demo environment · Recommendations are illustrative examples,
          not generated from real platform measurements.
        </p>
      </section>
    </main>
  );
}
