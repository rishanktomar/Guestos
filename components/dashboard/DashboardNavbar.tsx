"use client";

import { Bell, Menu, Search, ChevronDown } from "lucide-react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function DashboardNavbar({ onMenuClick }: { onMenuClick: () => void }) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <header className="glass sticky top-4 z-30 mx-4 mt-4 flex items-center gap-3 rounded-2xl px-4 py-3 lg:mx-0 lg:mt-0">
      <button onClick={onMenuClick} className="lg:hidden"><Menu size={20} /></button>

      <div className="relative hidden flex-1 max-w-md sm:block">
        <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          placeholder="Search guests, rooms, IDs..."
          className="w-full rounded-xl border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/5 py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
        />
      </div>

      <div className="ml-auto flex items-center gap-2">
        <ThemeToggle />

        <div className="relative">
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="relative flex h-10 w-10 items-center justify-center rounded-xl glass hover:bg-white/90 dark:hover:bg-slate-900/70"
          >
            <Bell size={18} />
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500" />
          </button>
          {notifOpen && (
            <div className="absolute right-0 top-12 w-72 rounded-2xl glass p-3 shadow-glass-lg">
              <p className="mb-2 px-1 text-xs font-semibold uppercase text-ink-dim dark:text-slate-400">Notifications</p>
              {[
                "Aarav Sharma checked in — Room 204",
                "Weekly report is ready to download",
                "Backup completed successfully",
              ].map((n) => (
                <div key={n} className="rounded-lg px-2 py-2 text-sm text-ink dark:text-slate-200 hover:bg-white/60 dark:hover:bg-white/5">{n}</div>
              ))}
            </div>
          )}
        </div>

        <div className="relative">
          <button onClick={() => setProfileOpen(!profileOpen)} className="flex items-center gap-2 rounded-xl glass px-2 py-1.5 pr-3 hover:bg-white/90 dark:hover:bg-slate-900/70">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-brand-600 to-sky-500 text-xs font-bold text-white">KC</span>
            <span className="hidden text-sm font-medium text-ink dark:text-white sm:block">Komal Chauhan</span>
            <ChevronDown size={14} className={cn("transition-transform", profileOpen && "rotate-180")} />
          </button>
          {profileOpen && (
            <div className="absolute right-0 top-14 w-48 rounded-2xl glass p-2 shadow-glass-lg">
              {["Profile", "Settings", "Log Out"].map((item) => (
                <button key={item} className="w-full rounded-lg px-3 py-2 text-left text-sm text-ink dark:text-slate-200 hover:bg-white/60 dark:hover:bg-white/5">{item}</button>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
