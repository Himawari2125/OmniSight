
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "../../components/layout/Sidebar";
import DashboardHeader from "../../components/layout/DashboardHeader";
import {
  Activity,
  Eye,
  MessageSquare,
  Database,
  Search,
  Filter,
  Loader2,
  AlertCircle,
  RefreshCw,
  ExternalLink,
} from "lucide-react";

type MonitoringResult = {
  id: number;
  platform_id: number;
  competitor_id: number | null;
  prompt: string;
  mentions: number;
  visibility_score: number;
  position: number | null;
  response_excerpt: string | null;
  data_source: string;
  checked_at: string;
};

const API_URL = "http://127.0.0.1:8000/api/monitoring/";

const platforms: Record<number, string> = {
  1: "ChatGPT",
  2: "Gemini",
  3: "Claude",
  4: "Perplexity",
  5: "Google AI Overviews",
};

const competitors: Record<number, string> = {
  1: "Your Brand",
  2: "Competitor A",
  3: "Competitor B",
  4: "Competitor C",
};

export default function MonitoringPage() {
  const router = useRouter();

  const [results, setResults] = useState<MonitoringResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [platformFilter, setPlatformFilter] = useState("all");
  const [brandFilter, setBrandFilter] = useState("all");

  const fetchResults = useCallback(async (signal?: AbortSignal) => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(API_URL, { signal });

      if (!response.ok) {
        throw new Error("Failed to load monitoring results.");
      }

      const data: MonitoringResult[] = await response.json();

      if (!signal?.aborted) {
        setResults(data);
      }
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") {
        return;
      }

      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while loading monitoring results."
      );
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    const timer = window.setTimeout(() => {
      void fetchResults(controller.signal);
    }, 0);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [fetchResults]);

  const totalMentions = results.reduce(
    (total, item) => total + item.mentions,
    0
  );

  const averageVisibility =
    results.length > 0
      ? results.reduce(
          (total, item) => total + item.visibility_score,
          0
        ) / results.length
      : 0;

  const brandResults = results.filter(
    (item) => item.competitor_id === 1
  );

  const filteredResults = useMemo(() => {
    return results.filter((item) => {
      const platformName = platforms[item.platform_id] || "Unknown";
      const brandName =
        competitors[item.competitor_id ?? 0] || "Unknown";

      const query = searchQuery.toLowerCase();

      const matchesSearch =
        platformName.toLowerCase().includes(query) ||
        brandName.toLowerCase().includes(query) ||
        item.prompt.toLowerCase().includes(query);

      const matchesPlatform =
        platformFilter === "all" ||
        String(item.platform_id) === platformFilter;

      const matchesBrand =
        brandFilter === "all" ||
        String(item.competitor_id) === brandFilter;

      return matchesSearch && matchesPlatform && matchesBrand;
    });
  }, [results, searchQuery, platformFilter, brandFilter]);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 md:flex">
      <Sidebar />

      <section className="min-w-0 flex-1 p-5 md:p-8">
        <DashboardHeader />

        <div className="mb-8">
          <h3 className="text-xl font-semibold">AI Monitoring</h3>
          <p className="mt-2 text-sm text-slate-400">
            Explore simulated brand visibility across AI platforms and competitors.
          </p>
        </div>

        {loading && (
          <div className="mb-6 flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900 p-6 text-blue-400">
            <Loader2 size={20} className="animate-spin" />
            <span className="text-sm">
              Loading monitoring results from backend...
            </span>
          </div>
        )}

        {error && (
          <div className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 p-5">
            <div className="flex items-center gap-3 text-red-400">
              <AlertCircle size={20} />
              <p className="font-medium">
                Unable to load monitoring results
              </p>
            </div>

            <p className="mt-2 text-sm text-red-300">{error}</p>

            <button
              type="button"
              onClick={() => void fetchResults()}
              className="mt-4 flex items-center gap-2 rounded-lg bg-red-500/10 px-4 py-2 text-sm text-red-300 hover:bg-red-500/20"
            >
              <RefreshCw size={15} />
              Try again
            </button>
          </div>
        )}

        {!loading && !error && (
          <>
            <div className="mb-5 flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-400">
                Backend Connected
              </span>

              <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs text-amber-400">
                Simulated Data
              </span>
            </div>

            {/* Metrics */}
            <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <Metric
                title="Monitoring Records"
                value={results.length}
                icon={<Database size={20} />}
                color="text-blue-400"
              />

              <Metric
                title="Sample Mentions"
                value={totalMentions}
                icon={<MessageSquare size={20} />}
                color="text-emerald-400"
              />

              <Metric
                title="Average Visibility"
                value={`${averageVisibility.toFixed(1)}%`}
                icon={<Eye size={20} />}
                color="text-violet-400"
              />

              <Metric
                title="Your Brand Records"
                value={brandResults.length}
                icon={<Activity size={20} />}
                color="text-amber-400"
              />
            </div>

            {/* Monitoring table */}
            <section className="rounded-xl border border-slate-800 bg-slate-900 p-5 md:p-6">
              <div className="mb-6">
                <h3 className="text-lg font-semibold">
                  Monitoring Results
                </h3>

                <p className="mt-1 text-sm text-slate-400">
                  Select any record to view its complete monitoring details.
                </p>
              </div>

              {/* Filters */}
              <div className="mb-5 grid gap-3 md:grid-cols-3">
                <div className="relative">
                  <Search
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                  />

                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Search records..."
                    aria-label="Search monitoring records"
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 py-3 pl-10 pr-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                <div className="relative">
                  <Filter
                    size={16}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                  />

                  <select
                    value={platformFilter}
                    onChange={(event) => setPlatformFilter(event.target.value)}
                    aria-label="Filter by platform"
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 py-3 pl-10 pr-3 text-sm outline-none focus:border-blue-500"
                  >
                    <option value="all">All platforms</option>
                    {Object.entries(platforms).map(([id, name]) => (
                      <option key={id} value={id}>{name}</option>
                    ))}
                  </select>
                </div>

                <select
                  value={brandFilter}
                  onChange={(event) => setBrandFilter(event.target.value)}
                  aria-label="Filter by competitor"
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm outline-none focus:border-blue-500"
                >
                  <option value="all">All brands</option>
                  {Object.entries(competitors).map(([id, name]) => (
                    <option key={id} value={id}>{name}</option>
                  ))}
                </select>
              </div>

              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-slate-500">
                  Showing {filteredResults.length} of {results.length} records
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setPlatformFilter("all");
                    setBrandFilter("all");
                  }}
                  className="text-xs text-blue-400 hover:text-blue-300"
                >
                  Reset filters
                </button>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full min-w-[750px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-800 text-xs uppercase tracking-wider text-slate-500">
                      <th className="px-3 py-4">Brand</th>
                      <th className="px-3 py-4">Platform</th>
                      <th className="px-3 py-4">Mentions</th>
                      <th className="px-3 py-4">Visibility</th>
                      <th className="px-3 py-4">Position</th>
                      <th className="px-3 py-4">Source</th>
                      <th className="px-3 py-4">Details</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredResults.map((item) => (
                      <tr
                        key={item.id}
                        className="border-b border-slate-800/70 transition hover:bg-slate-800/50"
                      >
                        <td className="px-3 py-4 font-medium">
                          {competitors[item.competitor_id ?? 0] || "Unknown"}
                        </td>

                        <td className="px-3 py-4 text-slate-300">
                          {platforms[item.platform_id] || "Unknown"}
                        </td>

                        <td className="px-3 py-4">{item.mentions}</td>

                        <td className="px-3 py-4">
                          <div className="flex items-center gap-2">
                            <div className="h-1.5 w-16 overflow-hidden rounded-full bg-slate-800">
                              <div
                                className="h-full rounded-full bg-blue-500"
                                style={{
                                  width: `${Math.min(
                                    Math.max(item.visibility_score, 0),
                                    100
                                  )}%`,
                                }}
                              />
                            </div>
                            <span>{item.visibility_score}%</span>
                          </div>
                        </td>

                        <td className="px-3 py-4 text-slate-300">
                          {item.position ?? "—"}
                        </td>

                        <td className="px-3 py-4">
                          <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-1 text-xs text-amber-400">
                            {item.data_source}
                          </span>
                        </td>

                        <td className="px-3 py-4">
                          <button
                            type="button"
                            onClick={() => router.push(`/monitoring/${item.id}`)}
                            aria-label={`View monitoring record ${item.id}`}
                            className="inline-flex items-center gap-2 rounded-lg border border-blue-500/30 bg-blue-500/10 px-3 py-2 text-xs font-medium text-blue-400 transition hover:bg-blue-500/20"
                          >
                            View
                            <ExternalLink size={13} />
                          </button>
                        </td>
                      </tr>
                    ))}

                    {filteredResults.length === 0 && (
                      <tr>
                        <td colSpan={7} className="px-3 py-10 text-center text-slate-500">
                          No monitoring records found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>

            <p className="mt-6 text-xs text-slate-500">
              Demo environment · All monitoring figures are simulated sample data,
              not actual AI platform measurements.
            </p>
          </>
        )}
      </section>
    </main>
  );
}

function Metric({
  title,
  value,
  icon,
  color,
}: {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color: string;
}) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
      <div className={`flex items-center gap-3 ${color}`}>
        {icon}
        <span className="text-sm">{title}</span>
      </div>

      <p className="mt-4 text-3xl font-bold">{value}</p>

      <p className="mt-2 text-xs text-slate-500">
        Based on sample database records
      </p>
    </div>
  );
}
