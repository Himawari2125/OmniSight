
"use client";

import { useEffect, useMemo, useState } from "react";
import Sidebar from "../../components/layout/Sidebar";
import DashboardHeader from "../../components/layout/DashboardHeader";
import CompetitorCard from "../../components/dashboard/CompetitorCard";
import {
  Search,
  ArrowDownUp,
  Trophy,
  Target,
  TrendingUp,
  X,
  AlertCircle,
  Loader2,
} from "lucide-react";

type Competitor = {
  name: string;
  score: number;
  color: string;
};

const API_URL = "http://127.0.0.1:8000/api/competitors/";

export default function CompetitorsPage() {
  const [competitors, setCompetitors] = useState<Competitor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("highest");
  const [selectedCompetitor, setSelectedCompetitor] =
    useState("Competitor A");

  // Fetch competitors from FastAPI
  useEffect(() => {
    const fetchCompetitors = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Failed to load competitor data.");
        }

        const data: Competitor[] = await response.json();
        setCompetitors(data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong while loading competitors."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCompetitors();
  }, []);

  const yourBrand = competitors.find(
    (item) => item.name === "Your Brand"
  );

  const competitorList = competitors.filter(
    (item) => item.name !== "Your Brand"
  );

  const filteredCompetitors = useMemo(() => {
    return competitorList
      .filter((item) =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
      .sort((a, b) =>
        sortOrder === "highest"
          ? b.score - a.score
          : a.score - b.score
      );
  }, [competitorList, searchQuery, sortOrder]);

  const selected = competitorList.find(
    (item) => item.name === selectedCompetitor
  );

  const difference =
    yourBrand && selected
      ? yourBrand.score - selected.score
      : 0;

  const highestCompetitor =
    competitorList.length > 0
      ? Math.max(...competitorList.map((item) => item.score))
      : 0;

  function clearSearch() {
    setSearchQuery("");
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 md:flex">
      <Sidebar />

      <section className="min-w-0 flex-1 p-5 md:p-8">
        <DashboardHeader />

        <div className="mb-8">
          <h3 className="text-xl font-semibold">
            Competitor Analysis
          </h3>

          <p className="mt-2 text-sm text-slate-400">
            Compare your brand&apos;s illustrative AI visibility against competitors.
          </p>
        </div>

        {/* Loading state */}
        {loading && (
          <div className="mb-6 flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900 p-6 text-blue-400">
            <Loader2 size={20} className="animate-spin" />
            <span className="text-sm">
              Loading competitor data from backend...
            </span>
          </div>
        )}

        {/* Error state */}
        {error && (
          <div className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 p-5">
            <div className="flex items-center gap-3 text-red-400">
              <AlertCircle size={20} />
              <p className="font-medium">
                Unable to load competitors
              </p>
            </div>

            <p className="mt-2 text-sm text-red-300">
              {error} Make sure the FastAPI backend is running.
            </p>
          </div>
        )}

        {!loading && !error && (
          <>
            {/* Backend status */}
            <div className="mb-5 flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-400">
                Backend Connected
              </span>

              <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs text-amber-400">
                Simulated Data
              </span>
            </div>

            {/* Comparison overview */}
            <div className="mb-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
                <Target className="text-blue-400" size={22} />

                <p className="mt-4 text-sm text-slate-400">
                  Your brand score
                </p>

                <p className="mt-2 text-3xl font-bold">
                  {yourBrand?.score ?? 0}%
                </p>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
                <Trophy className="text-amber-400" size={22} />

                <p className="mt-4 text-sm text-slate-400">
                  Highest competitor score
                </p>

                <p className="mt-2 text-3xl font-bold">
                  {highestCompetitor}%
                </p>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
                <TrendingUp className="text-emerald-400" size={22} />

                <p className="mt-4 text-sm text-slate-400">
                  Advantage over selected competitor
                </p>

                <p
                  className={`mt-2 text-3xl font-bold ${
                    difference >= 0
                      ? "text-emerald-400"
                      : "text-red-400"
                  }`}
                >
                  {difference > 0 ? "+" : ""}
                  {difference} points
                </p>
              </div>
            </div>

            <div className="grid gap-6 xl:grid-cols-2">
              {/* Competitor chart */}
              <div>
                <CompetitorCard competitors={competitors} />
              </div>

              {/* Competitive insights */}
              <section className="rounded-xl border border-slate-800 bg-slate-900 p-6">
                <h3 className="text-lg font-semibold">
                  Competitive Insights
                </h3>

                <p className="mt-2 text-sm text-slate-400">
                  Explore the visibility gap between your brand and competitors.
                </p>

                <div className="mt-6">
                  <label
                    htmlFor="competitor-select"
                    className="mb-2 block text-sm text-slate-400"
                  >
                    Select competitor to compare
                  </label>

                  <select
                    id="competitor-select"
                    value={selectedCompetitor}
                    onChange={(event) =>
                      setSelectedCompetitor(event.target.value)
                    }
                    disabled={competitorList.length === 0}
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-200 outline-none focus:border-blue-500"
                  >
                    {competitorList.map((item) => (
                      <option key={item.name} value={item.name}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                </div>

                {selected && yourBrand && (
                  <div className="mt-6 space-y-4">
                    <div className="rounded-lg border border-slate-800 bg-slate-950 p-4">
                      <p className="text-sm text-slate-400">
                        Your Brand
                      </p>

                      <p className="mt-2 text-2xl font-bold text-blue-400">
                        {yourBrand.score}%
                      </p>
                    </div>

                    <div className="rounded-lg border border-slate-800 bg-slate-950 p-4">
                      <p className="text-sm text-slate-400">
                        {selected.name}
                      </p>

                      <p className="mt-2 text-2xl font-bold">
                        {selected.score}%
                      </p>
                    </div>

                    <div className="rounded-lg border border-slate-800 bg-slate-950 p-4">
                      <p className="text-sm text-slate-400">
                        Comparison result
                      </p>

                      <p
                        className={`mt-2 text-lg font-semibold ${
                          difference >= 0
                            ? "text-emerald-400"
                            : "text-red-400"
                        }`}
                      >
                        {difference > 0
                          ? `Your brand leads by ${difference} points`
                          : difference < 0
                            ? `${selected.name} leads by ${Math.abs(difference)} points`
                            : "Both have equal visibility"}
                      </p>
                    </div>
                  </div>
                )}
              </section>
            </div>

            {/* Competitor directory */}
            <section className="mt-6 rounded-xl border border-slate-800 bg-slate-900 p-6">
              <div className="mb-5">
                <h3 className="text-lg font-semibold">
                  Competitor Directory
                </h3>

                <p className="mt-1 text-sm text-slate-400">
                  Search and sort your tracked competitors.
                </p>
              </div>

              <div className="mb-5 grid gap-3 sm:grid-cols-2">
                <div className="relative">
                  <Search
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                  />

                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(event) =>
                      setSearchQuery(event.target.value)
                    }
                    placeholder="Search competitors..."
                    aria-label="Search competitors"
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 py-3 pl-10 pr-10 text-sm text-slate-200 outline-none focus:border-blue-500"
                  />

                  {searchQuery && (
                    <button
                      type="button"
                      onClick={clearSearch}
                      aria-label="Clear competitor search"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                    >
                      <X size={16} />
                    </button>
                  )}
                </div>

                <div className="relative">
                  <ArrowDownUp
                    size={17}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                  />

                  <select
                    value={sortOrder}
                    onChange={(event) =>
                      setSortOrder(event.target.value)
                    }
                    aria-label="Sort competitors by visibility"
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 py-3 pl-10 pr-3 text-sm text-slate-200 outline-none focus:border-blue-500"
                  >
                    <option value="highest">
                      Highest visibility first
                    </option>

                    <option value="lowest">
                      Lowest visibility first
                    </option>
                  </select>
                </div>
              </div>

              <p className="mb-4 text-xs text-slate-500">
                Showing {filteredCompetitors.length} of{" "}
                {competitorList.length} competitors
              </p>

              <div className="space-y-3">
                {filteredCompetitors.length > 0 ? (
                  filteredCompetitors.map((item) => (
                    <button
                      type="button"
                      key={item.name}
                      onClick={() =>
                        setSelectedCompetitor(item.name)
                      }
                      className={`flex w-full items-center justify-between gap-4 rounded-lg border p-4 text-left transition ${
                        selectedCompetitor === item.name
                          ? "border-blue-500/60 bg-blue-500/5"
                          : "border-slate-800 bg-slate-950 hover:border-slate-700"
                      }`}
                    >
                      <div>
                        <p className="font-medium">
                          {item.name}
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                          Click to compare with your brand
                        </p>
                      </div>

                      <span className="text-lg font-semibold">
                        {item.score}%
                      </span>
                    </button>
                  ))
                ) : (
                  <div className="rounded-lg border border-slate-800 bg-slate-950 p-8 text-center text-sm text-slate-400">
                    No competitors found. Try another search.
                  </div>
                )}
              </div>
            </section>

            <p className="mt-6 text-xs text-slate-500">
              Demo environment · All competitor figures are simulated
              sample data. They do not represent actual AI platform
              measurements.
            </p>
          </>
        )}
      </section>
    </main>
  );
}
