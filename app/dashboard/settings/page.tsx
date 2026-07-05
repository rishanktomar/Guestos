"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Input, Label } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { cn } from "@/lib/utils";

const tabs = ["General", "Profile", "Security", "Notifications", "Appearance", "Backup"];

export default function SettingsPage() {
  const [active, setActive] = useState("General");
  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-2xl font-bold text-ink dark:text-white">Settings</h1>
        <p className="text-sm text-ink-dim dark:text-slate-400">Manage your property and account preferences.</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setActive(t)}
            className={cn(
              "rounded-xl px-4 py-2 text-sm font-medium transition-colors",
              active === t ? "bg-gradient-to-r from-brand-600 to-sky-500 text-white shadow-glow" : "glass text-ink-dim dark:text-slate-300"
            )}
          >
            {t}
          </button>
        ))}
      </div>

      <Card>
        {active === "General" && (
          <div className="space-y-4">
            <div><Label>Property Name</Label><Input defaultValue="Riverside Stay" /></div>
            <div><Label>Time Zone</Label><Input defaultValue="Asia/Kolkata (GMT+5:30)" /></div>
            <Button>Save Changes</Button>
          </div>
        )}
        {active === "Profile" && (
          <div className="space-y-4">
            <div><Label>Full Name</Label><Input defaultValue="Komal Chauhan" /></div>
            <div><Label>Email</Label><Input defaultValue="komal.chauhan@guestos.com" /></div>
            <Button>Update Profile</Button>
          </div>
        )}
        {active === "Security" && (
          <div className="space-y-4">
            <div><Label>Current Password</Label><Input type="password" /></div>
            <div><Label>New Password</Label><Input type="password" /></div>
            <Button>Change Password</Button>
          </div>
        )}
        {active === "Notifications" && (
          <div className="space-y-3">
            {["Email notifications", "SMS notifications", "Check-in alerts", "Backup alerts"].map((n) => (
              <label key={n} className="flex items-center justify-between rounded-xl bg-white/50 dark:bg-white/5 px-4 py-3 text-sm">
                {n} <input type="checkbox" defaultChecked className="rounded" />
              </label>
            ))}
          </div>
        )}
        {active === "Appearance" && (
          <div className="flex items-center justify-between rounded-xl bg-white/50 dark:bg-white/5 px-4 py-3">
            <span className="text-sm font-medium">Theme</span>
            <ThemeToggle />
          </div>
        )}
        {active === "Backup" && (
          <div className="space-y-4">
            <p className="text-sm text-ink-dim dark:text-slate-400">Last backup: July 5, 2026, 6:00 AM</p>
            <div className="flex gap-3">
              <Button>Run Manual Backup</Button>
              <Button variant="secondary">Restore from Backup</Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
