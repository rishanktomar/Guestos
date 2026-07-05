import { cn } from "@/lib/utils";

const styles: Record<string, string> = {
  "checked-in": "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400",
  "checked-out": "bg-slate-200 text-slate-700 dark:bg-white/10 dark:text-slate-300",
  reserved: "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400",
  active: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400",
  suspended: "bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-400",
  Admin: "bg-brand-100 text-brand-700 dark:bg-brand-500/20 dark:text-brand-300",
  Manager: "bg-sky-100 text-sky-700 dark:bg-sky-500/20 dark:text-sky-300",
  Receptionist: "bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300",
  Viewer: "bg-slate-200 text-slate-700 dark:bg-white/10 dark:text-slate-300",
};

const labels: Record<string, string> = {
  "checked-in": "Checked In",
  "checked-out": "Checked Out",
  reserved: "Reserved",
};

export function Badge({ status, className }: { status: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium",
        styles[status] ?? "bg-slate-100 text-slate-700",
        className
      )}
    >
      {labels[status] ?? status}
    </span>
  );
}
