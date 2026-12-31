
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
    <aside className="w-full border-b border-slate-800 bg-slate-900 p-6 md:min-h-screen md:w-64 md:border-b-0 md:border-r">
      <div className="mb-10">
        <div className="flex items-center gap-2">
          <Sparkles className="h-7 w-7 text-blue-400" />
          <h1 className="text-2xl font-bold tracking-tight">
            Omni<span className="text-blue-400">Sight</span>
          </h1>
        </div>
        <p className="mt-2 text-xs text-slate-400">
          AI Brand Intelligence
        </p>
      </div>

      <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-500">
        Workspace
      </p>

      <nav className="space-y-2">
        {navigation.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm transition ${
                isActive
                  ? "bg-blue-600 font-semibold text-white"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <Icon size={18} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="mt-10 rounded-xl border border-slate-700 bg-slate-800/60 p-4">
        <p className="text-sm font-semibold">Demo Workspace</p>
        <p className="mt-2 text-xs leading-5 text-slate-400">
          Sample analytics data for your brand visibility project.
        </p>
      </div>
    </aside>
  );
}
