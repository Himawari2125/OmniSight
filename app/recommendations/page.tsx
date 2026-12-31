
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
  Loader2,
} from "lucide-react";

type Recommendation = {
  id: number;
  title: string;
  description: string;
  category: string;
  priority: "High" | "Medium" | "Low";
  impact: string;
  status: "Pending" | "Reviewed";
};

const API_URL = "http://127.0.0.1:8000/api/recommendations/";

function getRecommendationIcon(category: string) {
  const normalized = category.toLowerCase();

  if (normalized.includes("competitor")) {
    return Target;
  }

  if (
    normalized.includes("content") ||
    normalized.includes("prompt")
  ) {
    return FileText;
  }

  return TrendingUp;
}

export default function RecommendationsPage() {
  const [recommendations, setRecommendations] = useState<
    Recommendation[]
  >([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState<number | null>(null);

  useEffect(() => {
    async function fetchRecommendations() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Failed to load recommendations.");
        }

        const data: Recommendation[] = await response.json();
        setRecommendations(data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong while loading recommendations."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchRecommendations();
  }, []);

  async function toggleReviewed(item: Recommendation) {
    const newStatus =
      item.status === "Reviewed" ? "Pending" : "Reviewed";

    try {
      setUpdatingId(item.id);
      setError("");

      const response = await fetch(`${API_URL}${item.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: item.title,
          description: item.description,
          category: item.category,
          priority: item.priority,
          impact: item.impact,
          status: newStatus,
        }),
      });

      if (!response.ok) {
        const result = await response.json().catch(() => null);

        throw new Error(
          result?.detail || "Failed to update recommendation status."
        );
      }

      const updatedRecommendation: Recommendation =
        await response.json();

      setRecommendations((current) =>
        current.map((recommendation) =>
          recommendation.id === item.id
            ? updatedRecommendation
            : recommendation
        )
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to update recommendation."
      );
    } finally {
      setUpdatingId(null);
    }
  }

  const completed = recommendations.filter(
    (item) => item.status === "Reviewed"
  ).length;

  const pending = recommendations.length - completed;

  const highPriority = recommendations.filter(
    (item) =>
      item.priority === "High" && item.status === "Pending"
  ).length;

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 md:flex">
      <Sidebar />

      <section className="min-w-0 flex-1 p-5 md:p-8">
        <DashboardHeader />

        <div className="mb-8">
          <h3 className="text-xl font-semibold">
            AI Recommendations
          </h3>

          <p className="mt-2 text-sm text-slate-400">
            Suggested actions to improve your brand visibility.
          </p>
        </div>

        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <Lightbulb className="text-blue-400" size={22} />
            <p className="mt-4 text-sm text-slate-400">
              Total suggestions
            </p>
            <p className="mt-2 text-3xl font-bold">
              {recommendations.length}
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <AlertCircle className="text-amber-400" size={22} />
            <p className="mt-4 text-sm text-slate-400">
              High priority pending
            </p>
            <p className="mt-2 text-3xl font-bold">
              {highPriority}
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <CheckCircle2 className="text-emerald-400" size={22} />
            <p className="mt-4 text-sm text-slate-400">
              Reviewed
            </p>
            <p className="mt-2 text-3xl font-bold">
              {completed}
            </p>
          </div>
        </div>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold">
              Suggested Actions
            </h3>

            <p className="mt-1 text-xs text-slate-500">
              {pending} pending · {completed} reviewed
            </p>
          </div>

          <span className="text-xs text-slate-500">
            Demo recommendations
          </span>
        </div>

        {loading && (
          <div className="flex items-center justify-center gap-3 rounded-xl border border-slate-800 bg-slate-900 p-12 text-slate-400">
            <Loader2 className="animate-spin" size={22} />
            Loading recommendations...
          </div>
        )}

        {!loading && error && (
          <div className="mb-4 flex items-start gap-3 rounded-xl border border-red-900/70 bg-red-500/5 p-5">
            <AlertCircle
              className="mt-0.5 shrink-0 text-red-400"
              size={22}
            />

            <div>
              <p className="font-medium text-red-400">
                Recommendation operation failed
              </p>
              <p className="mt-1 text-sm text-slate-400">
                {error}
              </p>
              <p className="mt-2 text-xs text-slate-500">
                Check that the FastAPI backend is running.
              </p>
            </div>
          </div>
        )}

        {!loading && !error && recommendations.length === 0 && (
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-10 text-center text-slate-400">
            No recommendations available.
          </div>
        )}

        {!loading && (
          <div className="space-y-4">
            {recommendations.map((item) => {
              const Icon = getRecommendationIcon(item.category);
              const isReviewed = item.status === "Reviewed";
              const isUpdating = updatingId === item.id;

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
                        <h4 className="font-semibold">
                          {item.title}
                        </h4>

                        <span
                          className={`rounded-full px-3 py-1 text-xs ${
                            item.priority === "High"
                              ? "bg-red-500/10 text-red-400"
                              : item.priority === "Medium"
                                ? "bg-amber-500/10 text-amber-400"
                                : "bg-blue-500/10 text-blue-400"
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
                        <span>{item.impact} impact</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleReviewed(item)}
                      disabled={updatingId !== null}
                      className={`flex shrink-0 items-center gap-2 self-start rounded-lg border px-4 py-2 text-sm transition disabled:cursor-not-allowed disabled:opacity-50 ${
                        isReviewed
                          ? "border-emerald-800 text-emerald-400 hover:bg-emerald-500/10"
                          : "border-slate-700 text-slate-300 hover:bg-slate-800"
                      }`}
                    >
                      {isUpdating ? (
                        <>
                          Saving...
                          <Loader2
                            size={15}
                            className="animate-spin"
                          />
                        </>
                      ) : isReviewed ? (
                        <>
                          Undo <RotateCcw size={15} />
                        </>
                      ) : (
                        <>
                          Mark reviewed
                          <ArrowUpRight size={16} />
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <p className="mt-6 text-xs text-slate-500">
          Demo environment · Recommendations are illustrative examples,
          not generated from real platform measurements. Review status
          is saved in the backend database.
        </p>
      </section>
    </main>
  );
}
