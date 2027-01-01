
"use client";

import {
  Suspense,
  useCallback,
  useEffect,
  useState,
} from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import Sidebar from "../../../components/layout/Sidebar";
import DashboardHeader from "../../../components/layout/DashboardHeader";
import {
  ArrowLeft,
  Activity,
  Eye,
  MessageSquare,
  Database,
  Loader2,
  AlertCircle,
  RefreshCw,
  Calendar,
  Hash,
  Monitor,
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

export default function MonitoringDetailPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-slate-950 p-8 text-blue-400">
          <div className="flex items-center gap-3">
            <Loader2 size={20} className="animate-spin" />
            Loading monitoring details...
          </div>
        </main>
      }
    >
      <MonitoringDetailContent />
    </Suspense>
  );
}

function MonitoringDetailContent() {
  const params = useParams();
  const id = params.id as string;

  const [result, setResult] = useState<MonitoringResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchResult = useCallback(async (signal?: AbortSignal) => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}${id}`, { signal });

      if (response.status === 404) {
        throw new Error("Monitoring record not found.");
      }

      if (!response.ok) {
        throw new Error("Failed to load monitoring record.");
      }

      const data: MonitoringResult = await response.json();

      if (!signal?.aborted) {
        setResult(data);
      }
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") {
        return;
      }

      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while loading the record."
      );
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, [id]);

  useEffect(() => {
    const controller = new AbortController();

    const timer = window.setTimeout(() => {
      void fetchResult(controller.signal);
    }, 0);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [fetchResult]);

  const platformName = result
    ? platforms[result.platform_id] || "Unknown Platform"
    : "";

  const brandName = result
    ? competitors[result.competitor_id ?? 0] || "Unknown Brand"
    : "";

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 md:flex">
      <Sidebar />

      <section className="min-w-0 flex-1 p-5 md:p-8">
        <DashboardHeader />

        <Link
          href="/monitoring"
          className="mb-6 inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-blue-400"
        >
          <ArrowLeft size={16} />
          Back to Monitoring
        </Link>

        <div className="mb-8">
          <h1 className="text-2xl font-bold">Monitoring Details</h1>
          <p className="mt-2 text-sm text-slate-400">
            Detailed information about an individual simulated monitoring record.
          </p>
        </div>

        {loading && (
          <div className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900 p-6 text-blue-400">
            <Loader2 size={20} className="animate-spin" />
            Loading monitoring record...
          </div>
        )}

        {error && (
          <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-5">
            <div className="flex items-center gap-3 text-red-400">
              <AlertCircle size={20} />
              <p className="font-medium">
                Unable to load monitoring record
              </p>
            </div>

            <p className="mt-2 text-sm text-red-300">{error}</p>

            <button
              type="button"
              onClick={() => void fetchResult()}
              className="mt-4 flex items-center gap-2 rounded-lg bg-red-500/10 px-4 py-2 text-sm text-red-300 transition hover:bg-red-500/20"
            >
              <RefreshCw size={15} />
              Try again
            </button>
          </div>
        )}

        {!loading && !error && result && (
          <>
            <div className="mb-6 flex flex-wrap gap-2">
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-400">
                Record Found
              </span>

              <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs text-amber-400">
                Simulated Data
              </span>
            </div>

            {/* Metrics */}
            <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <Metric
                title="Mentions"
                value={result.mentions}
                icon={<MessageSquare size={20} />}
                color="text-emerald-400"
              />

              <Metric
                title="Visibility Score"
                value={`${result.visibility_score}%`}
                icon={<Eye size={20} />}
                color="text-violet-400"
              />

              <Metric
                title="Position"
                value={result.position ?? "—"}
                icon={<Activity size={20} />}
                color="text-blue-400"
              />

              <Metric
                title="Record ID"
                value={`#${result.id}`}
                icon={<Database size={20} />}
                color="text-amber-400"
              />
            </div>

            {/* Record information */}
            <div className="grid gap-6 xl:grid-cols-2">
              <section className="rounded-xl border border-slate-800 bg-slate-900 p-6">
                <h2 className="mb-5 text-lg font-semibold">
                  Record Information
                </h2>

                <InfoRow
                  icon={<Hash size={17} />}
                  label="Record ID"
                  value={`#${result.id}`}
                />

                <InfoRow
                  icon={<Monitor size={17} />}
                  label="AI Platform"
                  value={platformName}
                />

                <InfoRow
                  icon={<Activity size={17} />}
                  label="Brand"
                  value={brandName}
                />

                <InfoRow
                  icon={<Database size={17} />}
                  label="Data Source"
                  value={result.data_source}
                />

                <InfoRow
                  icon={<Calendar size={17} />}
                  label="Checked At"
                  value={new Date(result.checked_at).toLocaleString()}
                />
              </section>

              {/* Visibility analysis */}
              <section className="rounded-xl border border-slate-800 bg-slate-900 p-6">
                <h2 className="mb-5 text-lg font-semibold">
                  Visibility Analysis
                </h2>

                <div className="mb-6">
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="text-slate-400">
                      Visibility score
                    </span>

                    <span className="font-semibold">
                      {result.visibility_score}%
                    </span>
                  </div>

                  <div className="h-3 overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-blue-500 transition-all"
                      style={{
                        width: `${Math.min(
                          Math.max(result.visibility_score, 0),
                          100
                        )}%`,
                      }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-lg bg-slate-950 p-4">
                    <p className="text-xs text-slate-500">Mentions</p>
                    <p className="mt-2 text-2xl font-bold">
                      {result.mentions}
                    </p>
                  </div>

                  <div className="rounded-lg bg-slate-950 p-4">
                    <p className="text-xs text-slate-500">Position</p>
                    <p className="mt-2 text-2xl font-bold">
                      {result.position ?? "—"}
                    </p>
                  </div>
                </div>
              </section>
            </div>

            {/* Tracked prompt */}
            <section className="mt-6 rounded-xl border border-slate-800 bg-slate-900 p-6">
              <h2 className="mb-4 text-lg font-semibold">
                Tracked Prompt
              </h2>

              <p className="rounded-lg border border-slate-800 bg-slate-950 p-4 text-sm leading-7 text-slate-300">
                {result.prompt}
              </p>
            </section>

            {/* Response excerpt */}
            <section className="mt-6 rounded-xl border border-slate-800 bg-slate-900 p-6">
              <h2 className="mb-4 text-lg font-semibold">
                Response Excerpt
              </h2>

              <p className="rounded-lg border border-slate-800 bg-slate-950 p-4 text-sm leading-7 text-slate-300">
                {result.response_excerpt || "No response excerpt available."}
              </p>

              <p className="mt-3 text-xs text-amber-400">
                This is simulated sample content, not a real AI platform response.
              </p>
            </section>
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

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-slate-800 py-4 last:border-0">
      <div className="flex items-center gap-3 text-sm text-slate-400">
        {icon}
        {label}
      </div>

      <span className="text-right text-sm font-medium">{value}</span>
    </div>
  );
}
