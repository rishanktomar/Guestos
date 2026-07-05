"use client";

import { AuthShell } from "@/components/layout/AuthShell";
import { Input, Label } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { useRouter } from "next/navigation";

export default function ResetPasswordPage() {
  const router = useRouter();
  return (
    <AuthShell title="Set a new password" subtitle="Choose a strong password you haven't used before">
      <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); router.push("/login"); }}>
        <div><Label required>New Password</Label><Input type="password" placeholder="••••••••" required /></div>
        <div><Label required>Confirm New Password</Label><Input type="password" placeholder="••••••••" required /></div>
        <Button type="submit" className="w-full">Reset Password</Button>
      </form>
    </AuthShell>
  );
}
