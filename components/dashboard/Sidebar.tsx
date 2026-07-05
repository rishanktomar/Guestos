"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Users, UserPlus, Search, FileBarChart2,
  ShieldCheck, Settings, Users2, LineChart, X,
} from "lucide-react";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/guests", label: "Guests", icon: Users },
  { href: "/dashboard/guests/add", label: "Add Guest", icon: UserPlus },
  { href: "/dashboard/search", label: "Advanced Search", icon: Search },
  { href: "/dashboard/analytics", label: "Analytics", icon: LineChart },
  { href: "/dashboard/reports", label: "Reports", icon: FileBarChart2 },
  { href: "/dashboard/users", label: "User Management", icon: Users2 },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

export function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();
  return (
    <>
      {open && <div className="fixed inset-0 z-40 bg-black/30 lg:hidden" onClick={onClose} />}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 transform p-4 transition-transform lg:static lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="glass flex h-full flex-col rounded-2xl p-4">
          <div className="mb-6 flex items-center justify-between px-2">
            <Link href="/" className="flex items-center gap-2 font-display text-base font-bold text-ink dark:text-white">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-600 to-sky-500 text-white">
                <ShieldCheck size={16} />
              </span>
              GuestOS
            </Link>
            <button onClick={onClose} className="lg:hidden"><X size={18} /></button>
          </div>
          <nav className="flex-1 space-y-1">
            {nav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                    active
                      ? "bg-gradient-to-r from-brand-600 to-sky-500 text-white shadow-glow"
                      : "text-ink-dim dark:text-slate-300 hover:bg-brand-50 dark:hover:bg-white/5 hover:text-brand-700 dark:hover:text-white"
                  )}
                >
                  <item.icon size={17} />
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 rounded-xl bg-brand-50 dark:bg-white/5 p-4 text-center">
            <p className="text-xs font-medium text-ink dark:text-slate-300">Role: Admin</p>
            <p className="mt-1 text-[11px] text-ink-dim dark:text-slate-500">Full system access</p>
          </div>
        </div>
      </aside>
    </>
  );
}
