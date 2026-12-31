
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Monitor,
  Users,
  Search,
  Lightbulb,
  Settings,
  Sparkles,
} from "lucide-react";

const navigation = [
  { name: "Overview", href: "/", icon: LayoutDashboard },
  { name: "AI Platforms", href: "/platforms", icon: Monitor },
  { name: "Competitors", href: "/competitors", icon: Users },
  { name: "Prompt Analytics", href: "/prompts", icon: Search },
  { name: "Recommendations", href: "/recommendations", icon: Lightbulb },
  { name: "Settings", href: "/settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-full shrink-0 border-b border-slate-200 bg-slate-900 p-4 text-white md:min-h-screen md:w-60 md:border-b-0 md:border-r md:border-slate-800 md:p-6 lg:w-64">
      {/* Brand */}
      <div className="mb-5 md:mb-10">
        <Link href="/" className="flex items-center gap-2">
          <Sparkles className="h-7 w-7 shrink-0 text-blue-400" />
          <h1 className="text-2xl font-bold tracking-tight">
            Omni<span className="text-blue-400">Sight</span>
          </h1>
        </Link>

        <p className="mt-2 text-xs text-slate-400">
          AI Brand Intelligence
        </p>
      </div>

      {/* Navigation label */}
      <p className="mb-3 hidden text-xs font-semibold uppercase tracking-widest text-slate-500 md:block">
        Workspace
      </p>

      {/* Navigation */}
      <nav
        aria-label="Main navigation"
        className="flex gap-2 overflow-x-auto pb-2 md:flex-col md:gap-2 md:overflow-visible md:pb-0"
      >
        {navigation.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.name}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={`flex shrink-0 items-center gap-3 rounded-lg px-3 py-3 text-sm transition-colors duration-200 md:w-full md:px-4 ${
                isActive
                  ? "bg-blue-600 font-semibold text-white shadow-sm shadow-blue-950/20"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <Icon size={18} className="shrink-0" />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Demo workspace */}
      <div className="mt-10 hidden rounded-xl border border-slate-700 bg-slate-800/60 p-4 md:block">
        <p className="text-sm font-semibold">Demo Workspace</p>
        <p className="mt-2 text-xs leading-5 text-slate-400">
          Sample analytics data for your brand visibility project.
        </p>
      </div>
    </aside>
  );
}
