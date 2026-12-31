
"use client";

import { useEffect, useMemo, useState } from "react";
import Sidebar from "../../components/layout/Sidebar";
import DashboardHeader from "../../components/layout/DashboardHeader";
import {
  Activity,
  Bot,
  Eye,
  MessageSquare,
  Search,
  ArrowDownUp,
  TrendingUp,
  X,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";

type Platform = {
  name: string;
  mentions: number;
  visibility: string;
};

const API_URL = "http://127.0.0.1:8000/api/platforms/";

export default function PlatformsPage() {
  const [platforms, setPlatforms] = useState<Platform[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchQuery, setSearchQuery] = useState("");
  const [visibilityFilter, setVisibilityFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState("visibility");
  const [selectedPlatform, setSelectedPlatform] = useState("ChatGPT");

  // Fetch platform data from FastAPI
  useEffect(() => {
    const fetchPlatforms = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Failed to load platform data.");
        }

        const data: Platform[] = await response.json();

        setPlatforms(data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong while loading platforms."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPlatforms();
  }, []);

  const totalMentions = platforms.reduce(
    (total, item) => total + item.mentions,
    0
  );

  const averageVisibility =
    platforms.length > 0
      ? platforms.reduce(
          (total, item) =>
            total + Number.parseFloat(item.visibility),
          0
        ) / platforms.length
      : 0;

  const filteredPlatforms = useMemo(() => {
    return platforms
      .filter((platform) =>
        platform.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
      .filter((platform) => {
        const score = Number.parseFloat(platform.visibility);

        if (visibilityFilter === "high") return score >= 50;
        if (visibilityFilter === "medium") return score >= 40 && score < 50;
        if (visibilityFilter === "low") return score < 40;

        return true;
      })
      .sort((a, b) => {
        if (sortOrder === "visibility") {
          return (
            Number.parseFloat(b.visibility) -
            Number.parseFloat(a.visibility)
          );
        }

        if (sortOrder === "mentions") {
          return b.mentions - a.mentions;
        }

        return a.name.localeCompare(b.name);
      });
  }, [platforms, searchQuery, visibilityFilter, sortOrder]);

  const selected = platforms.find(
    (platform) => platform.name === selectedPlatform
  );

  const highestVisibility = Math.max(
    ...platforms.map((item) =>
      Number.parseFloat(item.visibility)
    ),
    0
  );

  const clearSearch = () => setSearchQuery("");

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 md:flex">
      <Sidebar />

      <section className="min-w-0 flex-1 p-5 md:p-8">
        <DashboardHeader />

        {/* Page heading */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold">
            AI Platform Monitoring
          </h3>

          <p className="mt-2 text-sm text-slate-400">
            Explore and compare your brand visibility across major AI platforms.
          </p>
        </div>

        {/* Loading state */}
        {loading && (
          <div className="mb-6 flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900 p-6 text-blue-400">
            <Loader2 size={20} className="animate-spin" />
            <span className="text-sm">
              Loading platform data from backend...
            </span>
          </div>
        )}

        {/* Error state */}
        {error && (
          <div className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 p-5">
            <div className="flex items-center gap-3 text-red-400">
              <AlertCircle size={20} />
              <p className="font-medium">Unable to load platforms</p>
            </div>

            <p className="mt-2 text-sm text-red-300">
              {error} Make sure the FastAPI backend is running.
            </p>
          </div>
        )}

        {/* Platform content */}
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

            {/* Overview metrics */}
            <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
                <div className="flex items-center gap-3 text-blue-400">
                  <Bot size={20} />
                  <span className="text-sm">Monitored platforms</span>
                </div>

                <p className="mt-4 text-3xl font-bold">
                  {platforms.length}
                </p>

                <p className="mt-2 text-xs text-slate-500">
                  Platforms in sample dataset
                </p>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
                <div className="flex items-center gap-3 text-emerald-400">
                  <MessageSquare size={20} />
                  <span className="text-sm">Sample mentions</span>
                </div>

                <p className="mt-4 text-3xl font-bold">
                  {totalMentions}
                </p>

                <p className="mt-2 text-xs text-slate-500">
                  Combined illustrative mentions
                </p>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
                <div className="flex items-center gap-3 text-violet-400">
                  <Eye size={20} />
                  <span className="text-sm">Average visibility</span>
                </div>

                <p className="mt-4 text-3xl font-bold">
                  {averageVisibility.toFixed(1)}%
                </p>

                <p className="mt-2 text-xs text-slate-500">
                  Average across all platforms
                </p>
              </div>
            </div>

            {/* Platform performance */}
            <section className="mb-6 rounded-xl border border-slate-800 bg-slate-900 p-6">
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
                  <button
                    type="button"
                    key={platform.name}
                    onClick={() => setSelectedPlatform(platform.name)}
                    className={`block w-full rounded-lg p-3 text-left transition ${
                      selectedPlatform === platform.name
                        ? "bg-blue-500/5 ring-1 ring-blue-500/40"
                        : "hover:bg-slate-800/50"
                    }`}
                  >
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <div>
                        <p className="font-medium">
                          {platform.name}
                        </p>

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
                        className="h-full rounded-full bg-blue-500 transition-all duration-500"
                        style={{ width: platform.visibility }}
                      />
                    </div>
                  </button>
                ))}
              </div>

              <p className="mt-5 text-xs text-slate-500">
                Select a platform above to view its detailed metrics below.
              </p>
            </section>

            {/* Selected platform details */}
            {selected && (
              <section className="mb-6 rounded-xl border border-slate-800 bg-slate-900 p-6">
                <div className="mb-5 flex items-center justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold">
                      {selected.name} Overview
                    </h3>

                    <p className="mt-1 text-sm text-slate-400">
                      Selected platform performance.
                    </p>
                  </div>

                  <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-400">
                    Selected
                  </span>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="rounded-lg border border-slate-800 bg-slate-950 p-4">
                    <MessageSquare size={19} className="text-blue-400" />

                    <p className="mt-3 text-sm text-slate-400">
                      Sample mentions
                    </p>

                    <p className="mt-2 text-2xl font-bold">
                      {selected.mentions}
                    </p>
                  </div>

                  <div className="rounded-lg border border-slate-800 bg-slate-950 p-4">
                    <Eye size={19} className="text-violet-400" />

                    <p className="mt-3 text-sm text-slate-400">
                      Visibility score
                    </p>

                    <p className="mt-2 text-2xl font-bold">
                      {selected.visibility}
                    </p>
                  </div>

                  <div className="rounded-lg border border-slate-800 bg-slate-950 p-4">
                    <TrendingUp size={19} className="text-emerald-400" />

                    <p className="mt-3 text-sm text-slate-400">
                      Relative to highest score
                    </p>

                    <p className="mt-2 text-2xl font-bold">
                      {highestVisibility > 0
                        ? `${(
                            (Number.parseFloat(selected.visibility) /
                              highestVisibility) *
                            100
                          ).toFixed(1)}%`
                        : "0%"}
                    </p>
                  </div>
                </div>
              </section>
            )}

            {/* Search and filters */}
            <section className="rounded-xl border border-slate-800 bg-slate-900 p-6">
              <div className="mb-5">
                <h3 className="text-lg font-semibold">
                  Platform Directory
                </h3>

                <p className="mt-1 text-sm text-slate-400">
                  Search, filter and sort monitored platforms.
                </p>
              </div>

              <div className="mb-5 grid gap-3 md:grid-cols-3">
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
                    placeholder="Search platforms..."
                    aria-label="Search platforms"
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 py-3 pl-10 pr-10 text-sm text-slate-200 outline-none focus:border-blue-500"
                  />

                  {searchQuery && (
                    <button
                      type="button"
                      onClick={clearSearch}
                      aria-label="Clear search"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                    >
                      <X size={16} />
                    </button>
                  )}
                </div>

                <select
                  value={visibilityFilter}
                  onChange={(event) =>
                    setVisibilityFilter(event.target.value)
                  }
                  aria-label="Filter by visibility"
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-200 outline-none focus:border-blue-500"
                >
                  <option value="all">All visibility levels</option>
                  <option value="high">High (50% and above)</option>
                  <option value="medium">Medium (40–49%)</option>
                  <option value="low">Low (below 40%)</option>
                </select>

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
                    aria-label="Sort platforms"
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 py-3 pl-10 pr-3 text-sm text-slate-200 outline-none focus:border-blue-500"
                  >
                    <option value="visibility">
                      Highest visibility first
                    </option>

                    <option value="mentions">
                      Most mentions first
                    </option>

                    <option value="name">
                      Alphabetical order
                    </option>
                  </select>
                </div>
              </div>

              <div className="mb-4 flex items-center justify-between">
                <p className="text-xs text-slate-500">
                  Showing {filteredPlatforms.length} of {platforms.length} platforms
                </p>

                {(searchQuery ||
                  visibilityFilter !== "all" ||
                  sortOrder !== "visibility") && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setVisibilityFilter("all");
                      setSortOrder("visibility");
                    }}
                    className="text-xs text-blue-400 hover:text-blue-300"
                  >
                    Reset filters
                  </button>
                )}
              </div>

              <div className="space-y-3">
                {filteredPlatforms.length > 0 ? (
                  filteredPlatforms.map((platform) => (
                    <button
                      type="button"
                      key={platform.name}
                      onClick={() => setSelectedPlatform(platform.name)}
                      className={`flex w-full items-center justify-between gap-4 rounded-lg border p-4 text-left transition ${
                        selectedPlatform === platform.name
                          ? "border-blue-500/50 bg-blue-500/5"
                          : "border-slate-800 bg-slate-950 hover:border-slate-700"
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <CheckCircle2
                          size={18}
                          className="shrink-0 text-blue-400"
                        />

                        <div className="min-w-0">
                          <p className="font-medium">
                            {platform.name}
                          </p>

                          <p className="mt-1 text-xs text-slate-500">
                            {platform.mentions} sample mentions
                          </p>
                        </div>
                      </div>

                      <span className="shrink-0 text-lg font-semibold">
                        {platform.visibility}
                      </span>
                    </button>
                  ))
                ) : (
                  <div className="rounded-lg border border-slate-800 bg-slate-950 p-8 text-center">
                    <Search
                      size={25}
                      className="mx-auto text-slate-500"
                    />

                    <p className="mt-3 text-sm font-medium">
                      No platforms found
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      Try changing your search or filters.
                    </p>
                  </div>
                )}
              </div>
            </section>

            <p className="mt-6 text-xs text-slate-500">
              Demo environment · All platform figures are simulated sample data,
              not actual AI platform measurements.
            </p>
          </>
        )}
      </section>
    </main>
  );
}
