"use client";

import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { monthlyGuestTrend, weeklyGuestTrend, dashboardStats } from "@/data/guests";
import {
  ResponsiveContainer, BarChart, Bar, LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend,
} from "recharts";

const visitorSplit = [
  { month: "Jan", visitors: 96 }, { month: "Feb", visitors: 118 }, { month: "Mar", visitors: 132 },
  { month: "Apr", visitors: 109 }, { month: "May", visitors: 154 }, { month: "Jun", visitors: 171 },
];

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-ink dark:text-white">Analytics</h1>
        <p className="text-sm text-ink-dim dark:text-slate-400">Guest trends and visitor patterns over time.</p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          ["Avg. Daily Guests", "24"], ["Avg. Stay Length", "2.3 days"],
          ["Occupancy Rate", "78%"], ["Repeat Guests", String(Math.round(dashboardStats.totalGuests * 0.18))],
        ].map(([label, value]) => (
          <Card key={label} className="text-center">
            <p className="font-display text-2xl font-bold text-ink dark:text-white">{value}</p>
            <p className="mt-1 text-xs text-ink-dim dark:text-slate-400">{label}</p>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader><CardTitle>Monthly Guests</CardTitle></CardHeader>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={monthlyGuestTrend}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
            <XAxis dataKey="month" stroke="#94A3B8" fontSize={12} />
            <YAxis stroke="#94A3B8" fontSize={12} />
            <Tooltip contentStyle={{ borderRadius: 12, border: "none" }} />
            <Bar dataKey="guests" fill="#4F46E5" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Daily Check-ins / Check-outs</CardTitle></CardHeader>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={weeklyGuestTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
              <XAxis dataKey="day" stroke="#94A3B8" fontSize={12} />
              <YAxis stroke="#94A3B8" fontSize={12} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "none" }} />
              <Legend />
              <Line type="monotone" dataKey="checkins" stroke="#4F46E5" strokeWidth={2} name="Check-ins" />
              <Line type="monotone" dataKey="checkouts" stroke="#38BDF8" strokeWidth={2} name="Check-outs" />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <CardHeader><CardTitle>Visitors Trend</CardTitle></CardHeader>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={visitorSplit}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
              <XAxis dataKey="month" stroke="#94A3B8" fontSize={12} />
              <YAxis stroke="#94A3B8" fontSize={12} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "none" }} />
              <Bar dataKey="visitors" fill="#38BDF8" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
}
