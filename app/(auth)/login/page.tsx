"use client";

import { AuthShell } from "@/components/layout/AuthShell";
import { Input, Label } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { Mail, Lock } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  return (
    <AuthShell
      title="Welcome back"
      subtitle="Log in to your GuestOS dashboard"
      footer={<>Don't have an account? <Link href="/register" className="font-medium text-brand-600 dark:text-sky-400">Create one</Link></>}
    >
      <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); router.push("/dashboard"); }}>
        <div>
          <Label required>Email</Label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input type="email" placeholder="you@example.com" className="pl-10" required />
          </div>
        </div>
        <div>
          <div className="flex items-center justify-between">
            <Label required>Password</Label>
            <Link href="/forgot-password" className="text-xs font-medium text-brand-600 dark:text-sky-400">Forgot password?</Link>
          </div>
          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input type="password" placeholder="••••••••" className="pl-10" required />
          </div>
        </div>
        <label className="flex items-center gap-2 text-sm text-ink-dim dark:text-slate-400">
          <input type="checkbox" className="rounded border-slate-300" /> Remember me for 30 days
        </label>
        <Button type="submit" className="w-full">Log In</Button>
      </form>
    </AuthShell>
  );
}
