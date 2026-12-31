
"use client";

import { useEffect, useState } from "react";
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
  RotateCcw,
} from "lucide-react";

const recommendations = [
  {
    id: 1,
    title: "Improve brand coverage in AI answers",
    description:
      "Create detailed, helpful content around topics where your sample visibility is currently low.",
    category: "Content Strategy",
    priority: "High",
    impact: "High impact",
    icon: TrendingUp,
  },
  {
    id: 2,
    title: "Create competitor comparison content",
    description:
      "Develop factual comparison pages explaining your product features and differentiators.",
    category: "Competitor Strategy",
    priority: "High",
    impact: "High impact",
    icon: Target,
  },
  {
    id: 3,
    title: "Strengthen frequently asked questions",
    description:
      "Add clear answers to common customer questions using structured headings and relevant information.",
    category: "Content Optimization",
    priority: "Medium",
    impact: "Medium impact",
    icon: FileText,
  },
];

const STORAGE_KEY = "omnisight-reviewed-recommendations";

export default function RecommendationsPage() {
  const [reviewed, setReviewed] = useState<number[]>([]);

  // Load previously reviewed recommendations.
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);

      if (stored) {
        const parsed: unknown = JSON.parse(stored);

        if (
          Array.isArray(parsed) &&
          parsed.every(
            (id) =>
              typeof id === "number" &&
              recommendations.some((item) => item.id === id)
          )
        ) {
          queueMicrotask(() => setReviewed(parsed));
        }
      }
    } catch {
      console.error("Unable to load reviewed recommendations.");
    }
  }, []);

  const completed = reviewed.length;
  const pending = recommendations.length - completed;

  const highPriority = recommendations.filter(
    (item) => item.priority === "High" && !reviewed.includes(item.id)
  ).length;

  function toggleReviewed(id: number) {
    setReviewed((current) => {
      const updated = current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id];

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch {
        console.error("Unable to save recommendation status.");
      }

      return updated;
    });
  }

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
            <p className="mt-2 text-3xl font-bold">{recommendations.length}</p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <AlertCircle className="text-amber-400" size={22} />
            <p className="mt-4 text-sm text-slate-400">High priority pending</p>
            <p className="mt-2 text-3xl font-bold">{highPriority}</p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <CheckCircle2 className="text-emerald-400" size={22} />
            <p className="mt-4 text-sm text-slate-400">Reviewed</p>
            <p className="mt-2 text-3xl font-bold">{completed}</p>
          </div>
        </div>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold">Suggested Actions</h3>
            <p className="mt-1 text-xs text-slate-500">
              {pending} pending · {completed} reviewed
            </p>
          </div>

          <span className="text-xs text-slate-500">
            Demo recommendations
          </span>
        </div>

        <div className="space-y-4">
          {recommendations.map((item) => {
            const Icon = item.icon;
            const isReviewed = reviewed.includes(item.id);

            return (
              <article
                key={item.id}
                className={`rounded-xl border bg-slate-900 p-6 transition ${
                  isReviewed
                    ? "border-emerald-900/70"
                    : "border-slate-800 hover:border-slate-700"
                }`}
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

                      {isReviewed && (
                        <span className="flex items-center gap-1 rounded-full bg-emerald-500/10 px-3 py-1 text-xs text-emerald-400">
                          <CheckCircle2 size={13} />
                          Reviewed
                        </span>
                      )}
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
                    onClick={() => toggleReviewed(item.id)}
                    className={`flex shrink-0 items-center gap-2 self-start rounded-lg border px-4 py-2 text-sm transition ${
                      isReviewed
                        ? "border-emerald-800 text-emerald-400 hover:bg-emerald-500/10"
                        : "border-slate-700 text-slate-300 hover:bg-slate-800"
                    }`}
                  >
                    {isReviewed ? (
                      <>
                        Undo <RotateCcw size={15} />
                      </>
                    ) : (
                      <>
                        Mark reviewed <ArrowUpRight size={16} />
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-6 text-xs text-slate-500">
          Demo environment · Recommendations are illustrative examples,
          not generated from real platform measurements. Review status
          is saved locally in this browser.
        </p>
      </section>
    </main>
  );
}
