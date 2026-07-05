"use client";

import { useState } from "react";
import { AuthShell } from "@/components/layout/AuthShell";
import { Input, Label } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { MailCheck } from "lucide-react";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);
  return (
    <AuthShell
      title="Forgot password?"
      subtitle="Enter your email and we'll send a reset link"
      footer={<>Remembered it? <Link href="/login" className="font-medium text-brand-600 dark:text-sky-400">Back to log in</Link></>}
    >
      {sent ? (
        <div className="flex flex-col items-center gap-3 py-4 text-center">
          <MailCheck className="h-10 w-10 text-emerald-500" />
          <p className="text-sm text-ink-dim dark:text-slate-400">Check your inbox — we've sent a password reset link.</p>
        </div>
      ) : (
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
          <div><Label required>Email</Label><Input type="email" placeholder="you@example.com" required /></div>
          <Button type="submit" className="w-full">Send Reset Link</Button>
        </form>
      )}
    </AuthShell>
  );
}
