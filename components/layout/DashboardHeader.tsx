
import { Bell, Sparkles } from "lucide-react";

export default function DashboardHeader() {
  return (
    <header className="mb-8 flex flex-wrap items-center justify-between gap-5">
      <div>
        <div className="mb-2 flex items-center gap-2 text-sm text-slate-400">
          <span>Workspace</span>
          <span>/</span>
          <span className="text-blue-400">Overview</span>
        </div>

        <h2 className="text-3xl font-bold tracking-tight">
          Dashboard
        </h2>

        <p className="mt-2 text-sm text-slate-400">
          Monitor how your brand appears across AI platforms.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-300 sm:flex">
          <Sparkles size={16} className="text-blue-400" />
          Demo mode
        </div>

        <button
          type="button"
          aria-label="Notifications"
          className="rounded-lg border border-slate-700 bg-slate-900 p-3 text-slate-400 transition hover:bg-slate-800 hover:text-white"
        >
          <Bell size={18} />
        </button>

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-sm font-bold">
          OS
        </div>
      </div>
    </header>
  );
}
