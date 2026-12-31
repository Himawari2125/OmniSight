
"use client";

import { useEffect, useMemo, useState } from "react";
import Sidebar from "../../components/layout/Sidebar";
import DashboardHeader from "../../components/layout/DashboardHeader";
import PromptForm from "../../components/prompts/PromptForm";

import {
  Search,
  MessageSquare,
  TrendingUp,
  Target,
  X,
  AlertCircle,
  Loader2,
  Plus,
  Pencil,
  Trash2,
} from "lucide-react";

type Prompt = {
  id: number;
  prompt: string;
  category: string;
  platform: string;
  mentions: number;
  visibility: number;
  status: "High" | "Medium" | "Low";
};

const API_URL = "http://127.0.0.1:8000/api/prompts/";

const platforms = [
  "All Platforms",
  "ChatGPT",
  "Gemini",
  "Claude",
  "Perplexity",
  "Google AI",
];

const statuses = ["All Statuses", "High", "Medium", "Low"];

export default function PromptsPage() {
  const [promptData, setPromptData] = useState<Prompt[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPlatform, setSelectedPlatform] =
    useState("All Platforms");
  const [selectedStatus, setSelectedStatus] =
    useState("All Statuses");

  const [showAddForm, setShowAddForm] = useState(false);
  const [editingPrompt, setEditingPrompt] = useState<Prompt | null>(null);

  useEffect(() => {
    async function fetchPrompts() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Failed to load prompt data.");
        }

        const data: Prompt[] = await response.json();
        setPromptData(data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong while loading prompts."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchPrompts();
  }, []);

  async function refreshPrompts() {
    try {
      setError("");

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Failed to refresh prompts.");
      }

      const data: Prompt[] = await response.json();

      setPromptData(data);
      setShowAddForm(false);
      setEditingPrompt(null);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to refresh prompts."
      );
    }
  }

  async function deletePrompt(item: Prompt) {
    const confirmed = window.confirm(
      `Are you sure you want to delete this prompt?\n\n"${item.prompt}"\n\nThis action cannot be undone.`
    );

    if (!confirmed) return;

    try {
      setDeletingId(item.id);
      setError("");

      const response = await fetch(`${API_URL}${item.id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        const result = await response.json().catch(() => null);
        throw new Error(
          result?.detail || "Failed to delete the prompt."
        );
      }

      if (editingPrompt?.id === item.id) {
        closeForm();
      }

      await refreshPrompts();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while deleting the prompt."
      );
    } finally {
      setDeletingId(null);
    }
  }

  const filteredPrompts = useMemo(() => {
    return promptData.filter((item) => {
      const matchesSearch =
        item.prompt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesPlatform =
        selectedPlatform === "All Platforms" ||
        item.platform === selectedPlatform;

      const matchesStatus =
        selectedStatus === "All Statuses" ||
        item.status === selectedStatus;

      return matchesSearch && matchesPlatform && matchesStatus;
    });
  }, [
    promptData,
    searchQuery,
    selectedPlatform,
    selectedStatus,
  ]);

  const totalMentions = promptData.reduce(
    (total, item) => total + item.mentions,
    0
  );

  const averageVisibility =
    promptData.length > 0
      ? promptData.reduce(
          (total, item) => total + item.visibility,
          0
        ) / promptData.length
      : 0;

  const hasActiveFilters =
    searchQuery !== "" ||
    selectedPlatform !== "All Platforms" ||
    selectedStatus !== "All Statuses";

  function clearFilters() {
    setSearchQuery("");
    setSelectedPlatform("All Platforms");
    setSelectedStatus("All Statuses");
  }

  function openAddForm() {
    setEditingPrompt(null);
    setShowAddForm((previous) => !previous);
  }

  function openEditForm(item: Prompt) {
    setShowAddForm(false);
    setEditingPrompt(item);
  }

  function closeForm() {
    setShowAddForm(false);
    setEditingPrompt(null);
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 md:flex">
      <Sidebar />

      <section className="min-w-0 flex-1 p-5 md:p-8">
        <DashboardHeader />

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-semibold">
              Prompt Analytics
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              Explore how your brand performs across tracked AI
              search prompts.
            </p>
          </div>

          <button
            type="button"
            onClick={openAddForm}
            aria-expanded={showAddForm}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-500"
          >
            <Plus size={18} />
            {showAddForm ? "Close Form" : "Add Prompt"}
          </button>
        </div>

        {(showAddForm || editingPrompt) && (
          <div className="mb-6">
            <PromptForm
              key={editingPrompt?.id ?? "new-prompt"}
              initialData={editingPrompt ?? undefined}
              onSaved={refreshPrompts}
              onCancel={closeForm}
            />
          </div>
        )}

        <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <Search className="text-blue-400" size={22} />
            <p className="mt-4 text-sm text-slate-400">
              Tracked prompts
            </p>
            <p className="mt-2 text-3xl font-bold">
              {promptData.length}
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <MessageSquare className="text-emerald-400" size={22} />
            <p className="mt-4 text-sm text-slate-400">
              Sample mentions
            </p>
            <p className="mt-2 text-3xl font-bold">
              {totalMentions}
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <TrendingUp className="text-violet-400" size={22} />
            <p className="mt-4 text-sm text-slate-400">
              Average visibility
            </p>
            <p className="mt-2 text-3xl font-bold">
              {averageVisibility.toFixed(1)}%
            </p>
          </div>
        </div>

        <section className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900">
          <div className="border-b border-slate-800 p-6">
            <div className="flex flex-wrap items-center gap-3">
              <Target className="text-blue-400" />

              <div>
                <h3 className="text-lg font-semibold">
                  Tracked Prompts
                </h3>
                <p className="mt-1 text-sm text-slate-400">
                  Illustrative prompt performance data.
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-3 border-b border-slate-800 p-4 md:grid-cols-3">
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
                placeholder="Search prompts..."
                aria-label="Search prompts"
                className="w-full rounded-lg border border-slate-700 bg-slate-950 py-2.5 pl-10 pr-3 text-sm text-slate-200 outline-none transition placeholder:text-slate-500 focus:border-blue-500"
              />
            </div>

            <select
              value={selectedPlatform}
              onChange={(event) =>
                setSelectedPlatform(event.target.value)
              }
              aria-label="Filter by AI platform"
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-slate-200 outline-none focus:border-blue-500"
            >
              {platforms.map((platform) => (
                <option key={platform} value={platform}>
                  {platform}
                </option>
              ))}
            </select>

            <select
              value={selectedStatus}
              onChange={(event) =>
                setSelectedStatus(event.target.value)
              }
              aria-label="Filter by visibility status"
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-slate-200 outline-none focus:border-blue-500"
            >
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
            <p className="text-sm text-slate-400">
              Showing{" "}
              <span className="font-semibold text-slate-200">
                {filteredPrompts.length}
              </span>{" "}
              of {promptData.length} sample prompts
            </p>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="flex items-center gap-2 text-sm text-blue-400 transition hover:text-blue-300"
              >
                <X size={15} />
                Clear filters
              </button>
            )}
          </div>

          {!loading && error && (
            <div className="flex flex-col items-center justify-center p-6 text-center">
              <AlertCircle
                className="mb-3 text-red-400"
                size={28}
              />
              <p className="font-medium text-red-400">
                Prompt operation failed
              </p>
              <p className="mt-2 text-sm text-slate-400">
                {error}
              </p>
            </div>
          )}

          {loading && (
            <div className="flex items-center justify-center gap-3 p-12 text-slate-400">
              <Loader2 className="animate-spin" size={22} />
              Loading prompt data...
            </div>
          )}

          {!loading && (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-950 text-slate-400">
                  <tr>
                    <th className="p-4 font-medium">Prompt</th>
                    <th className="p-4 font-medium">Category</th>
                    <th className="p-4 font-medium">AI Platform</th>
                    <th className="p-4 font-medium">Mentions</th>
                    <th className="p-4 font-medium">Visibility</th>
                    <th className="p-4 font-medium">Status</th>
                    <th className="p-4 font-medium">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {!error && filteredPrompts.length > 0 ? (
                    filteredPrompts.map((item) => (
                      <tr
                        key={item.id}
                        className="border-t border-slate-800 transition hover:bg-slate-800/40"
                      >
                        <td className="min-w-64 p-4 font-medium">
                          {item.prompt}
                        </td>

                        <td className="p-4 text-slate-400">
                          {item.category}
                        </td>

                        <td className="p-4 text-slate-300">
                          {item.platform}
                        </td>

                        <td className="p-4">
                          {item.mentions}
                        </td>

                        <td className="p-4">
                          {item.visibility}%
                        </td>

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

                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => openEditForm(item)}
                              disabled={deletingId !== null}
                              aria-label={`Edit prompt: ${item.prompt}`}
                              className="flex items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-xs font-medium text-blue-400 transition hover:border-blue-500 hover:bg-blue-500/10 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              <Pencil size={14} />
                              Edit
                            </button>

                            <button
                              type="button"
                              onClick={() => deletePrompt(item)}
                              disabled={deletingId !== null}
                              aria-label={`Delete prompt: ${item.prompt}`}
                              className="flex items-center gap-2 rounded-lg border border-red-900/70 px-3 py-2 text-xs font-medium text-red-400 transition hover:border-red-500 hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              {deletingId === item.id ? (
                                <Loader2
                                  size={14}
                                  className="animate-spin"
                                />
                              ) : (
                                <Trash2 size={14} />
                              )}
                              {deletingId === item.id
                                ? "Deleting..."
                                : "Delete"}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan={7}
                        className="p-10 text-center text-slate-400"
                      >
                        <Search
                          className="mx-auto mb-3 text-slate-500"
                          size={25}
                        />

                        <p className="font-medium text-slate-300">
                          No prompts found
                        </p>

                        <p className="mt-1 text-xs">
                          Try changing your search or filters.
                        </p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <p className="mt-6 text-xs text-slate-500">
          Demo environment · Prompt analytics and AI platform
          assignments are simulated sample data, not real platform
          measurements.
        </p>
      </section>
    </main>
  );
}
