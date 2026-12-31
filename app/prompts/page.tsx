
import Sidebar from "../../components/layout/Sidebar";
import DashboardHeader from "../../components/layout/DashboardHeader";
import { Search, MessageSquare, TrendingUp, Target } from "lucide-react";

const promptData = [
  {
    prompt: "Best project management tools for businesses",
    category: "Product Discovery",
    mentions: 42,
    visibility: "72%",
    status: "High",
  },
  {
    prompt: "Affordable software for small businesses",
    category: "Comparison",
    mentions: 35,
    visibility: "58%",
    status: "Medium",
  },
  {
    prompt: "Top productivity platforms in 2026",
    category: "Recommendations",
    mentions: 28,
    visibility: "46%",
    status: "Medium",
  },
  {
    prompt: "Alternatives to popular business software",
    category: "Competitor Research",
    mentions: 18,
    visibility: "30%",
    status: "Low",
  },
];

export default function PromptsPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 md:flex">
      <Sidebar />

      <section className="min-w-0 flex-1 p-5 md:p-8">
        <DashboardHeader />

        <div className="mb-8">
          <h3 className="text-xl font-semibold">Prompt Analytics</h3>
          <p className="mt-2 text-sm text-slate-400">
            Explore how your brand performs across tracked AI search prompts.
          </p>
        </div>

        <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <Search className="text-blue-400" size={22} />
            <p className="mt-4 text-sm text-slate-400">Tracked prompts</p>
            <p className="mt-2 text-3xl font-bold">120</p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <MessageSquare className="text-emerald-400" size={22} />
            <p className="mt-4 text-sm text-slate-400">Sample mentions</p>
            <p className="mt-2 text-3xl font-bold">123</p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <TrendingUp className="text-violet-400" size={22} />
            <p className="mt-4 text-sm text-slate-400">Average visibility</p>
            <p className="mt-2 text-3xl font-bold">51.5%</p>
          </div>
        </div>

        <section className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900">
          <div className="border-b border-slate-800 p-6">
            <div className="flex items-center gap-3">
              <Target className="text-blue-400" />
              <div>
                <h3 className="text-lg font-semibold">Tracked Prompts</h3>
                <p className="mt-1 text-sm text-slate-400">
                  Illustrative prompt performance data.
                </p>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-950 text-slate-400">
                <tr>
                  <th className="p-4 font-medium">Prompt</th>
                  <th className="p-4 font-medium">Category</th>
                  <th className="p-4 font-medium">Mentions</th>
                  <th className="p-4 font-medium">Visibility</th>
                  <th className="p-4 font-medium">Status</th>
                </tr>
              </thead>

              <tbody>
                {promptData.map((item) => (
                  <tr
                    key={item.prompt}
                    className="border-t border-slate-800"
                  >
                    <td className="min-w-64 p-4 font-medium">
                      {item.prompt}
                    </td>
                    <td className="p-4 text-slate-400">{item.category}</td>
                    <td className="p-4">{item.mentions}</td>
                    <td className="p-4">{item.visibility}</td>
                    <td className="p-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          item.status === "High"
                            ? "bg-emerald-500/10 text-emerald-400"
                            : item.status === "Medium"
                              ? "bg-amber-500/10 text-amber-400"
                              : "bg-red-500/10 text-red-400"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <p className="mt-6 text-xs text-slate-500">
          Demo environment · Prompt analytics are simulated sample data.
        </p>
      </section>
    </main>
  );
}
