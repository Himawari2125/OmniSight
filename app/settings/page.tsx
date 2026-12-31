
import Sidebar from "../../components/layout/Sidebar";
import DashboardHeader from "../../components/layout/DashboardHeader";
import {
  Settings2,
  User,
  Building2,
  Bell,
  ShieldCheck,
  Save,
} from "lucide-react";

export default function SettingsPage() {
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
                <label
                  htmlFor="workspace"
                  className="mb-2 block text-sm text-slate-300"
                >
                  Workspace Name
                </label>
                <input
                  id="workspace"
                  type="text"
                  defaultValue="OmniSight Demo"
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label
                  htmlFor="brand"
                  className="mb-2 block text-sm text-slate-300"
                >
                  Brand Name
                </label>
                <input
                  id="brand"
                  type="text"
                  defaultValue="Your Brand"
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label
                  htmlFor="website"
                  className="mb-2 block text-sm text-slate-300"
                >
                  Website URL
                </label>
                <input
                  id="website"
                  type="url"
                  placeholder="https://example.com"
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div className="border-t border-slate-800 pt-5">
                <button
                  type="button"
                  className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
                >
                  <Save size={17} />
                  Save Changes
                </button>
                <p className="mt-3 text-xs text-slate-500">
                  Demo form only. Changes are not saved yet.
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
