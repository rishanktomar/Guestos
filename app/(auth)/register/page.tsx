"use client";

import { AuthShell } from "@/components/layout/AuthShell";
import { Input, Label } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  return (
    <AuthShell
      title="Create your account"
      subtitle="Set up GuestOS for your property in minutes"
      footer={<>Already have an account? <Link href="/login" className="font-medium text-brand-600 dark:text-sky-400">Log in</Link></>}
    >
      <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); router.push("/dashboard"); }}>
        <div className="grid gap-4 sm:grid-cols-2">
          <div><Label required>Full Name</Label><Input placeholder="Komal Chauhan" required /></div>
          <div><Label required>Property Name</Label><Input placeholder="Riverside Stay" required /></div>
        </div>
        <div><Label required>Work Email</Label><Input type="email" placeholder="you@example.com" required /></div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div><Label required>Password</Label><Input type="password" placeholder="••••••••" required /></div>
          <div><Label required>Confirm Password</Label><Input type="password" placeholder="••••••••" required /></div>
        </div>
        <label className="flex items-start gap-2 text-sm text-ink-dim dark:text-slate-400">
          <input type="checkbox" className="mt-0.5 rounded border-slate-300" required />
          I agree to the <Link href="/privacy-policy" className="text-brand-600 dark:text-sky-400">Privacy Policy</Link>
        </label>
        <Button type="submit" className="w-full">Create Account</Button>
      </form>
    </AuthShell>
  );
}
