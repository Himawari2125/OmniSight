
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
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
  BarChart3,
  TrendingUp,
  Target,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
} from "recharts";

import Sidebar from "../../components/layout/Sidebar";
import DashboardHeader from "../../components/layout/DashboardHeader";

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

type CompetitorAnalytics = {
  competitor_id: number;
  competitor_name: string;
  record_count: number;
  total_mentions: number;
  average_visibility: number;
  average_position: number;
};

type PlatformAnalytics = {
  platform_id: number;
  platform_name: string;
  data_source: string;
  date_range_days: number | null;
  total_records: number;
  total_mentions: number;
  average_visibility: number;
  average_position: number;
  competitors: CompetitorAnalytics[];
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

  const [analyticsPlatform, setAnalyticsPlatform] = useState("1");
  const [dateRange, setDateRange] = useState("7");
  const [analytics, setAnalytics] = useState<PlatformAnalytics | null>(null);
  const [analyticsLoading, setAnalyticsLoading] = useState(true);
  const [analyticsError, setAnalyticsError] = useState("");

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

  const fetchAnalytics = useCallback(
    async (
      platformId: string,
      range: string,
      signal?: AbortSignal
    ) => {
      try {
        setAnalyticsLoading(true);
        setAnalyticsError("");

        const dateParameter =
          range === "all" ? "" : `?days=${range}`;

        const response = await fetch(
          `${API_URL}analytics/platform/${platformId}${dateParameter}`,
          { signal }
        );

        if (!response.ok) {
          throw new Error("Failed to load platform analytics.");
        }

        const data: PlatformAnalytics = await response.json();

        if (!signal?.aborted) {
          setAnalytics(data);
        }
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }

        if (!signal?.aborted) {
          setAnalytics(null);
          setAnalyticsError(
            err instanceof Error
              ? err.message
              : "Unable to load platform analytics."
          );
        }
      } finally {
        if (!signal?.aborted) {
          setAnalyticsLoading(false);
        }
      }
    },
    []
  );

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

  useEffect(() => {
    const controller = new AbortController();

    const timer = window.setTimeout(() => {
      void fetchAnalytics(
        analyticsPlatform,
        dateRange,
        controller.signal
      );
    }, 0);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [analyticsPlatform, dateRange, fetchAnalytics]);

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

            <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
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

            {/* Platform analytics */}
            <section className="mb-8 rounded-xl border border-slate-800 bg-slate-900 p-5 md:p-6">
              <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <div className="flex items-center gap-2">
                    <BarChart3 className="text-blue-400" size={21} />
                    <h3 className="text-lg font-semibold">
                      Platform Analytics
                    </h3>
                  </div>
                  <p className="mt-1 text-sm text-slate-400">
                    Analyze brand performance on an individual AI platform.
                  </p>
                </div>

                <div className="grid w-full gap-3 sm:w-auto sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="analytics-platform"
                      className="mb-2 block text-xs font-medium text-slate-400"
                    >
                      Select AI platform
                    </label>

                    <select
                      id="analytics-platform"
                      value={analyticsPlatform}
                      onChange={(event) =>
                        setAnalyticsPlatform(event.target.value)
                      }
                      className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm outline-none focus:border-blue-500"
                    >
                      {Object.entries(platforms).map(([id, name]) => (
                        <option key={id} value={id}>
                          {name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="analytics-date-range"
                      className="mb-2 block text-xs font-medium text-slate-400"
                    >
                      Date range
                    </label>

                    <select
                      id="analytics-date-range"
                      value={dateRange}
                      onChange={(event) => setDateRange(event.target.value)}
                      className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm outline-none focus:border-blue-500"
                    >
                      <option value="7">Last 7 days</option>
                      <option value="30">Last 30 days</option>
                      <option value="90">Last 90 days</option>
                      <option value="all">All time</option>
                    </select>
                  </div>
                </div>
              </div>

              {analyticsLoading && (
                <div className="flex items-center gap-3 rounded-lg border border-slate-800 bg-slate-950 p-6 text-blue-400">
                  <Loader2 size={20} className="animate-spin" />
                  <span className="text-sm">
                    Loading platform analytics...
                  </span>
                </div>
              )}

              {analyticsError && !analyticsLoading && (
                <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-5">
                  <div className="flex items-center gap-2 text-red-400">
                    <AlertCircle size={18} />
                    <p className="text-sm font-medium">
                      Unable to load platform analytics
                    </p>
                  </div>
                  <p className="mt-2 text-sm text-red-300">
                    {analyticsError}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      void fetchAnalytics(analyticsPlatform, dateRange)
                    }
                    className="mt-3 flex items-center gap-2 text-sm text-red-300 hover:text-red-200"
                  >
                    <RefreshCw size={14} />
                    Retry
                  </button>
                </div>
              )}

              {!analyticsLoading && !analyticsError && analytics && (
                <>
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h4 className="text-base font-semibold">
                        {analytics.platform_name}
                      </h4>
                      <p className="mt-1 text-xs text-slate-500">
                        Platform-specific simulated performance ·{" "}
                        {dateRange === "all"
                          ? "All available time"
                          : `Last ${dateRange} days`}
                      </p>
                    </div>

                    <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs text-amber-400">
                      Simulated Analytics
                    </span>
                  </div>

                  <div className="mb-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <Metric
                      title="Total Records"
                      value={analytics.total_records}
                      icon={<Database size={19} />}
                      color="text-blue-400"
                    />

                    <Metric
                      title="Total Mentions"
                      value={analytics.total_mentions}
                      icon={<MessageSquare size={19} />}
                      color="text-emerald-400"
                    />

                    <Metric
                      title="Average Visibility"
                      value={`${analytics.average_visibility.toFixed(1)}%`}
                      icon={<TrendingUp size={19} />}
                      color="text-violet-400"
                    />

                    <Metric
                      title="Average Position"
                      value={analytics.average_position.toFixed(2)}
                      icon={<Target size={19} />}
                      color="text-amber-400"
                    />
                  </div>

                  {/* Competitor visibility chart */}
                  <div className="mb-7 rounded-xl border border-slate-800 bg-slate-950/60 p-4 md:p-5">
                    <div className="mb-5">
                      <h4 className="font-semibold">
                        Competitor Visibility Chart
                      </h4>
                      <p className="mt-1 text-xs text-slate-500">
                        Average simulated visibility score by brand on{" "}
                        {analytics.platform_name}.
                      </p>
                    </div>

                    {analytics.competitors.length > 0 ? (
                      <div className="h-[280px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart
                            data={analytics.competitors}
                            layout="vertical"
                            margin={{
                              top: 5,
                              right: 25,
                              left: 15,
                              bottom: 5,
                            }}
                          >
                            <CartesianGrid
                              stroke="#334155"
                              strokeDasharray="3 3"
                              horizontal={false}
                            />

                            <XAxis
                              type="number"
                              domain={[0, 100]}
                              tick={{ fill: "#94a3b8", fontSize: 12 }}
                              axisLine={{ stroke: "#475569" }}
                              tickLine={false}
                              tickFormatter={(value: number) => `${value}%`}
                            />

                            <YAxis
                              type="category"
                              dataKey="competitor_name"
                              width={105}
                              tick={{ fill: "#cbd5e1", fontSize: 12 }}
                              axisLine={false}
                              tickLine={false}
                            />

                            <Tooltip
                              cursor={{ fill: "#1e293b", opacity: 0.5 }}
                              contentStyle={{
                                backgroundColor: "#0f172a",
                                border: "1px solid #334155",
                                borderRadius: "10px",
                                color: "#f1f5f9",
                              }}
                              formatter={(value) => [
                                `${Number(value).toFixed(1)}%`,
                                "Visibility",
                              ]}
                            />

                            <Bar
                              dataKey="average_visibility"
                              name="Visibility"
                              radius={[0, 6, 6, 0]}
                              barSize={25}
                            >
                              {analytics.competitors.map((item) => (
                                <Cell
                                  key={item.competitor_id}
                                  fill={
                                    item.competitor_id === 1
                                      ? "#3b82f6"
                                      : "#64748b"
                                  }
                                />
                              ))}
                            </Bar>
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    ) : (
                      <p className="py-10 text-center text-sm text-slate-500">
                        No competitor analytics available for this platform.
                      </p>
                    )}

                    <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-slate-400">
                      <span className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-sm bg-blue-500" />
                        Your Brand
                      </span>
                      <span className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-sm bg-slate-500" />
                        Competitors
                      </span>
                    </div>
                  </div>

                  {/* Competitor comparison table */}
                  <div className="overflow-hidden rounded-xl border border-slate-800">
                    <div className="border-b border-slate-800 px-4 py-4">
                      <h4 className="font-semibold">
                        Competitor Visibility Comparison
                      </h4>
                      <p className="mt-1 text-xs text-slate-500">
                        Higher visibility scores indicate stronger simulated performance.
                      </p>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[650px] text-left text-sm">
                        <thead className="bg-slate-950 text-xs uppercase tracking-wider text-slate-500">
                          <tr>
                            <th className="px-4 py-4">Brand</th>
                            <th className="px-4 py-4">Mentions</th>
                            <th className="px-4 py-4">Visibility</th>
                            <th className="px-4 py-4">Avg. Position</th>
                          </tr>
                        </thead>

                        <tbody>
                          {analytics.competitors.map((item) => (
                            <tr
                              key={item.competitor_id}
                              className="border-t border-slate-800/70 hover:bg-slate-800/40"
                            >
                              <td className="px-4 py-4 font-medium">
                                <div className="flex items-center gap-2">
                                  {item.competitor_name}
                                  {item.competitor_id === 1 && (
                                    <span className="rounded-full bg-blue-500/10 px-2 py-1 text-[10px] text-blue-400">
                                      Your Brand
                                    </span>
                                  )}
                                </div>
                              </td>

                              <td className="px-4 py-4">
                                {item.total_mentions}
                              </td>

                              <td className="px-4 py-4">
                                <div className="flex items-center gap-3">
                                  <div className="h-1.5 w-20 overflow-hidden rounded-full bg-slate-800">
                                    <div
                                      className="h-full rounded-full bg-blue-500"
                                      style={{
                                        width: `${Math.min(
                                          Math.max(item.average_visibility, 0),
                                          100
                                        )}%`,
                                      }}
                                    />
                                  </div>
                                  <span>
                                    {item.average_visibility.toFixed(1)}%
                                  </span>
                                </div>
                              </td>

                              <td className="px-4 py-4 text-slate-300">
                                {item.average_position.toFixed(2)}
                              </td>
                            </tr>
                          ))}

                          {analytics.competitors.length === 0 && (
                            <tr>
                              <td
                                colSpan={4}
                                className="px-4 py-8 text-center text-slate-500"
                              >
                                No analytics records available for this platform.
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </>
              )}
            </section>

            {/* Monitoring results */}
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
                      <option key={id} value={id}>
                        {name}
                      </option>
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
                    <option key={id} value={id}>
                      {name}
                    </option>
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
                        <td
                          colSpan={7}
                          className="px-3 py-10 text-center text-slate-500"
                        >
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
