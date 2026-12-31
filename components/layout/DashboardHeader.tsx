
"use client";

import { Bell, Sparkles } from "lucide-react";
import { usePathname } from "next/navigation";

const pageDetails: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Dashboard",
    description: "Monitor how your brand appears across AI platforms.",
  },
  "/platforms": {
    title: "AI Platforms",
    description: "Explore your brand visibility across AI platforms.",
  },
  "/competitors": {
    title: "Competitor Analysis",
    description: "Compare your brand visibility against competitors.",
  },
  "/prompts": {
    title: "Prompt Analytics",
    description: "Track prompts and understand brand mentions.",
  },
  "/recommendations": {
    title: "Recommendations",
    description: "Discover opportunities to improve your AI visibility.",
  },
  "/settings": {
    title: "Settings",
    description: "Manage your workspace and brand information.",
  },
};

export default function DashboardHeader() {
  const pathname = usePathname();

  const currentPage = pageDetails[pathname] ?? {
    title: "OmniSight",
    description: "AI Brand Intelligence Dashboard.",
  };

  return (
    <header className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5 sm:mb-8 sm:pb-6">
      {/* Page information */}
      <div className="min-w-0 flex-1">
        <div className="mb-2 flex items-center gap-2 text-xs font-medium text-slate-400 sm:text-sm">
          <span>Workspace</span>
          <span>/</span>
          <span className="truncate text-blue-600">
            {currentPage.title}
          </span>
        </div>

        <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          {currentPage.title}
        </h2>

        <p className="mt-1.5 max-w-xl text-xs leading-5 text-slate-500 sm:mt-2 sm:text-sm">
          {currentPage.description}
        </p>
      </div>

      {/* Header actions */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <div className="hidden items-center gap-2 rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-xs font-medium text-blue-700 sm:flex sm:px-4 sm:text-sm">
          <Sparkles size={16} className="shrink-0 text-blue-500" />
          Demo mode
        </div>

        <button
          type="button"
          aria-label="Notifications"
          title="Notifications"
          className="relative rounded-lg border border-slate-200 bg-white p-2.5 text-slate-500 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-blue-600 sm:p-3"
        >
          <Bell size={18} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-blue-500 ring-2 ring-white" />
        </button>

        <div
          aria-label="OmniSight profile"
          title="OmniSight profile"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white shadow-sm sm:h-10 sm:w-10 sm:text-sm"
        >
          OS
        </div>
      </div>
    </header>
  );
}
