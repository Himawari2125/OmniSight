
"use client";

import { useState } from "react";

type Prompt = {
  id: number;
  prompt: string;
  category: string;
  platform: string;
  mentions: number;
  visibility: number;
  status: "High" | "Medium" | "Low";
};

type PromptFormProps = {
  onSaved: () => void;
  onCancel: () => void;
  initialData?: Prompt;
};

export default function PromptForm({
  onSaved,
  onCancel,
  initialData,
}: PromptFormProps) {
  const isEditing = Boolean(initialData);

  const [prompt, setPrompt] = useState(initialData?.prompt ?? "");
  const [category, setCategory] = useState(
    initialData?.category ?? "Product Discovery"
  );
  const [platform, setPlatform] = useState(
    initialData?.platform ?? "ChatGPT"
  );
  const [mentions, setMentions] = useState(
    String(initialData?.mentions ?? 0)
  );
  const [visibility, setVisibility] = useState(
    String(initialData?.visibility ?? 0)
  );
  const [status, setStatus] = useState<"High" | "Medium" | "Low">(
    initialData?.status ?? "Low"
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const visibilityValue = Number(visibility);
    const mentionsValue = Number(mentions);

    if (
      !Number.isInteger(mentionsValue) ||
      mentionsValue < 0 ||
      !Number.isInteger(visibilityValue) ||
      visibilityValue < 0 ||
      visibilityValue > 100
    ) {
      setError(
        "Enter valid numbers. Mentions must be 0 or more and visibility must be between 0 and 100."
      );
      return;
    }

    try {
      setLoading(true);

      const url = initialData
        ? `${"http://127.0.0.1:8000/api/prompts/"}${initialData.id}`
        : "http://127.0.0.1:8000/api/prompts/";

      const response = await fetch(url, {
        method: isEditing ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: prompt.trim(),
          category,
          platform,
          mentions: mentionsValue,
          visibility: visibilityValue,
          status,
        }),
      });

      if (!response.ok) {
        const result = await response.json();
        throw new Error(
          result.detail ||
            `Failed to ${isEditing ? "update" : "create"} prompt.`
        );
      }

      onSaved();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-xl border border-slate-800 bg-slate-900 p-6"
    >
      <h3 className="text-lg font-semibold text-slate-100">
        {isEditing ? "Edit Prompt" : "Add New Prompt"}
      </h3>

      <div>
        <label className="mb-2 block text-sm text-slate-300">
          Prompt
        </label>
        <input
          required
          maxLength={500}
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
          placeholder="Enter the AI search prompt"
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-slate-200 outline-none focus:border-blue-500"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm text-slate-300">
            Category
          </label>
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-slate-200 outline-none focus:border-blue-500"
          >
            <option>Product Discovery</option>
            <option>Comparison</option>
            <option>Recommendations</option>
            <option>Competitor Research</option>
            <option>General Research</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm text-slate-300">
            AI Platform
          </label>
          <select
            value={platform}
            onChange={(event) => setPlatform(event.target.value)}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-slate-200 outline-none focus:border-blue-500"
          >
            <option>ChatGPT</option>
            <option>Gemini</option>
            <option>Claude</option>
            <option>Perplexity</option>
            <option>Google AI</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm text-slate-300">
            Mentions
          </label>
          <input
            type="number"
            min="0"
            step="1"
            required
            value={mentions}
            onChange={(event) => setMentions(event.target.value)}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-slate-200 outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm text-slate-300">
            Visibility (%)
          </label>
          <input
            type="number"
            min="0"
            max="100"
            step="1"
            required
            value={visibility}
            onChange={(event) => setVisibility(event.target.value)}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-slate-200 outline-none focus:border-blue-500"
          />
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm text-slate-300">
          Status
        </label>
        <select
          value={status}
          onChange={(event) =>
            setStatus(event.target.value as "High" | "Medium" | "Low")
          }
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-slate-200 outline-none focus:border-blue-500"
        >
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-400">
          {error}
        </p>
      )}

      <div className="flex flex-wrap justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          disabled={loading}
          className="rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-300 hover:bg-slate-800 disabled:opacity-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500 disabled:opacity-50"
        >
          {loading
            ? "Saving..."
            : isEditing
              ? "Update Prompt"
              : "Save Prompt"}
        </button>
      </div>
    </form>
  );
}
