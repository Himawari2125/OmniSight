
"use client";

import { useState } from "react";
import Sidebar from "../../components/layout/Sidebar";
import DashboardHeader from "../../components/layout/DashboardHeader";
import {
  Settings2,
  User,
  Building2,
  Bell,
  ShieldCheck,
  Save,
  RotateCcw,
  CheckCircle2,
} from "lucide-react";

type WorkspaceSettings = {
  workspace: string;
  brand: string;
  website: string;
};

const initialSettings: WorkspaceSettings = {
  workspace: "OmniSight Demo",
  brand: "Your Brand",
  website: "",
};

const STORAGE_KEY = "omnisight-workspace-settings";

function loadSettings(): WorkspaceSettings {
  if (typeof window === "undefined") {
    return initialSettings;
  }

  try {
    const storedSettings = localStorage.getItem(STORAGE_KEY);

    if (storedSettings) {
      const parsed: unknown = JSON.parse(storedSettings);

      if (
        typeof parsed === "object" &&
        parsed !== null &&
        "workspace" in parsed &&
        "brand" in parsed &&
        "website" in parsed &&
        typeof parsed.workspace === "string" &&
        typeof parsed.brand === "string" &&
        typeof parsed.website === "string"
      ) {
        return {
          workspace: parsed.workspace,
          brand: parsed.brand,
          website: parsed.website,
        };
      }
    }
  } catch {
    // Use default settings if stored data is invalid.
  }

  return initialSettings;
}

export default function SettingsPage() {
  const [savedSettings, setSavedSettings] =
    useState<WorkspaceSettings>(loadSettings);

  const [settings, setSettings] =
    useState<WorkspaceSettings>(() => ({ ...savedSettings }));

  const [message, setMessage] = useState("");

  const hasChanges =
    JSON.stringify(settings) !== JSON.stringify(savedSettings);

  function updateField(field: keyof WorkspaceSettings, value: string) {
    setSettings((current) => ({
      ...current,
      [field]: value,
    }));

    setMessage("");
  }

  function saveChanges() {
    if (!settings.workspace.trim() || !settings.brand.trim()) {
      setMessage("Workspace name and brand name are required.");
      return;
    }

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
      setSavedSettings({ ...settings });
      setMessage("Your workspace settings have been saved successfully.");
    } catch {
      setMessage("Unable to save settings. Please check browser storage.");
    }
  }

  function resetChanges() {
    setSettings({ ...savedSettings });
    setMessage("Changes have been reset to the last saved values.");
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 md:flex">
      <Sidebar />

      <section className="min-w-0 flex-1 p-5 md:p-8">
        <DashboardHeader />

        <div className="mb-8">
          <h3 className="text-xl font-semibold">Settings</h3>
          <p className="mt-2 text-sm text-slate-400">
            Manage your OmniSight workspace and preferences.
          </p>
        </div>

        <div className="grid gap-6 xl:grid-cols-3">
          <div className="space-y-3">
            <div className="rounded-xl border border-blue-500/30 bg-blue-500/10 p-4">
              <div className="flex items-center gap-3 text-blue-400">
                <Building2 size={19} />
                <span className="text-sm font-medium">Workspace Profile</span>
              </div>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
              <div className="flex items-center gap-3 text-slate-400">
                <User size={19} />
                <span className="text-sm">Account Preferences</span>
              </div>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
              <div className="flex items-center gap-3 text-slate-400">
                <Bell size={19} />
                <span className="text-sm">Notifications</span>
              </div>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
              <div className="flex items-center gap-3 text-slate-400">
                <ShieldCheck size={19} />
                <span className="text-sm">Privacy & Security</span>
              </div>
            </div>
          </div>

          <section className="rounded-xl border border-slate-800 bg-slate-900 p-6 xl:col-span-2">
            <div className="mb-6 flex items-center gap-3">
              <Settings2 className="text-blue-400" />
              <div>
                <h3 className="text-lg font-semibold">Workspace Profile</h3>
                <p className="mt-1 text-sm text-slate-400">
                  Basic information about your demo workspace.
                </p>
              </div>
            </div>

            <div className="space-y-5">
              <div>
                <label htmlFor="workspace" className="mb-2 block text-sm text-slate-300">
                  Workspace Name
                </label>
                <input
                  id="workspace"
                  type="text"
                  value={settings.workspace}
                  onChange={(event) => updateField("workspace", event.target.value)}
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label htmlFor="brand" className="mb-2 block text-sm text-slate-300">
                  Brand Name
                </label>
                <input
                  id="brand"
                  type="text"
                  value={settings.brand}
                  onChange={(event) => updateField("brand", event.target.value)}
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label htmlFor="website" className="mb-2 block text-sm text-slate-300">
                  Website URL
                </label>
                <input
                  id="website"
                  type="url"
                  value={settings.website}
                  onChange={(event) => updateField("website", event.target.value)}
                  placeholder="https://example.com"
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm outline-none focus:border-blue-500"
                />
              </div>

              {message && (
                <div
                  role="status"
                  className={`flex items-start gap-2 rounded-lg border p-3 text-sm ${
                    message.includes("required") || message.includes("Unable")
                      ? "border-red-500/30 bg-red-500/10 text-red-400"
                      : "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                  }`}
                >
                  <CheckCircle2 size={17} className="mt-0.5 shrink-0" />
                  {message}
                </div>
              )}

              <div className="border-t border-slate-800 pt-5">
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={saveChanges}
                    disabled={!hasChanges}
                    className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Save size={17} />
                    Save Changes
                  </button>

                  <button
                    type="button"
                    onClick={resetChanges}
                    disabled={!hasChanges}
                    className="flex items-center gap-2 rounded-lg border border-slate-700 px-5 py-3 text-sm text-slate-300 transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <RotateCcw size={16} />
                    Reset
                  </button>
                </div>

                <p className="mt-3 text-xs text-slate-500">
                  {hasChanges
                    ? "You have unsaved changes."
                    : "Your settings are saved in this browser."}
                </p>
              </div>
            </div>
          </section>
        </div>

        <p className="mt-6 text-xs text-slate-500">
          OmniSight · Workspace Settings · Demo Environment
        </p>
      </section>
    </main>
  );
}
