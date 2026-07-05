import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { ReactNode } from "react";

export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10">
      <div className="absolute inset-0 -z-10 bg-aurora" />
      <div className="w-full max-w-md">
        <Link href="/" className="mb-8 flex items-center justify-center gap-2 font-display text-lg font-bold text-ink dark:text-white">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-sky-500 text-white">
            <ShieldCheck size={18} />
          </span>
          GuestOS
        </Link>
        <div className="glass-card p-8">
          <h1 className="font-display text-2xl font-bold text-ink dark:text-white">{title}</h1>
          <p className="mt-1.5 text-sm text-ink-dim dark:text-slate-400">{subtitle}</p>
          <div className="mt-6">{children}</div>
        </div>
        {footer && <div className="mt-6 text-center text-sm text-ink-dim dark:text-slate-400">{footer}</div>}
      </div>
    </main>
  );
}
