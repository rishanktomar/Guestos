"use client";

import { useEffect, useMemo, useState } from "react";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import {
  Users, UserCheck, UserX, LogIn, LogOut, FileText, Users2, Activity,
} from "lucide-react";
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid,
  PieChart, Pie, Cell,
} from "recharts";
import { weeklyGuestTrend, recentActivity } from "@/data/guests";
import { Guest } from "@/types";

const pieColors = ["#4F46E5", "#94A3B8", "#F59E0B"];

export default function DashboardHome() {
  const [guests, setGuests] = useState<Guest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadGuests() {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch("/api/guests");
        if (!response.ok) throw new Error("Unable to load dashboard data.");
        setGuests((await response.json()) as Guest[]);
      } catch {
        setError("Unable to load dashboard data.");
      } finally {
        setLoading(false);
      }
    }

    loadGuests();
  }, []);

  const totalGuests = guests.length;
  const currentGuests = guests.filter((g) => g.status === "checked-in").length;
  const checkedOutGuests = guests.filter((g) => g.status === "checked-out").length;
  const todayCheckIns = guests.filter((g) => g.checkIn === new Date().toISOString().slice(0, 10)).length;
  const todayCheckOuts = guests.filter((g) => g.checkOut === new Date().toISOString().slice(0, 10)).length;
  const totalDocuments = guests.length;

  const statCards = [
    { label: "Total Guests", value: totalGuests, icon: Users, color: "from-brand-600 to-sky-500" },
    { label: "Current Guests", value: currentGuests, icon: UserCheck, color: "from-emerald-500 to-teal-400" },
    { label: "Checked Out", value: checkedOutGuests, icon: UserX, color: "from-slate-500 to-slate-400" },
    { label: "Today's Check-ins", value: todayCheckIns, icon: LogIn, color: "from-brand-600 to-indigo-400" },
    { label: "Today's Check-outs", value: todayCheckOuts, icon: LogOut, color: "from-amber-500 to-orange-400" },
    { label: "Total Documents", value: totalDocuments, icon: FileText, color: "from-sky-500 to-cyan-400" },
    { label: "Total Users", value: 12, icon: Users2, color: "from-violet-500 to-purple-400" },
  ];

  const roomStatusSplit = useMemo(
    () => [
      { name: "Checked In", value: currentGuests },
      { name: "Checked Out", value: checkedOutGuests },
      { name: "Reserved", value: guests.filter((g) => g.status === "reserved").length },
    ],
    [currentGuests, checkedOutGuests, guests]
  );

  if (loading) {
    return <div className="p-6 text-slate-500">Loading dashboard data...</div>;
  }

  if (error) {
    return <div className="p-6 text-red-600">{error}</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-ink dark:text-white">Welcome back, Komal 👋</h1>
        <p className="text-sm text-ink-dim dark:text-slate-400">Here's what's happening at your property today.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((s) => (
          <Card key={s.label} className="p-5">
            <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${s.color} text-white`}>
              <s.icon size={18} />
            </div>
            <p className="font-display text-2xl font-bold text-ink dark:text-white">{s.value}</p>
            <p className="text-xs text-ink-dim dark:text-slate-400">{s.label}</p>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle>Weekly Check-ins vs Check-outs</CardTitle></CardHeader>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={weeklyGuestTrend}>
              <defs>
                <linearGradient id="ci" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4F46E5" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#4F46E5" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="co" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#38BDF8" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#38BDF8" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
              <XAxis dataKey="day" stroke="#94A3B8" fontSize={12} />
              <YAxis stroke="#94A3B8" fontSize={12} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 8px 30px rgba(0,0,0,0.12)" }} />
              <Area type="monotone" dataKey="checkins" stroke="#4F46E5" fill="url(#ci)" strokeWidth={2} name="Check-ins" />
              <Area type="monotone" dataKey="checkouts" stroke="#38BDF8" fill="url(#co)" strokeWidth={2} name="Check-outs" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <CardHeader><CardTitle>Room Status</CardTitle></CardHeader>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={roomStatusSplit} dataKey="value" nameKey="name" innerRadius={55} outerRadius={80} paddingAngle={3}>
                {roomStatusSplit.map((_, i) => <Cell key={i} fill={pieColors[i]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-2 space-y-1.5">
            {roomStatusSplit.map((r, i) => (
              <div key={r.name} className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-ink-dim dark:text-slate-400">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: pieColors[i] }} /> {r.name}
                </span>
                <span className="font-medium text-ink dark:text-white">{r.value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle>Recent Activity</CardTitle></CardHeader>
        <div className="space-y-1">
          {recentActivity.map((a) => (
            <div key={a.id} className="flex items-start gap-3 border-b border-slate-100 dark:border-white/5 py-3 last:border-0">
              <div className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-brand-50 dark:bg-white/5 text-brand-600 dark:text-sky-400">
                <Activity size={14} />
              </div>
              <div className="flex-1 text-sm">
                <span className="font-medium text-ink dark:text-white">{a.actor}</span>{" "}
                <span className="text-ink-dim dark:text-slate-400">{a.action}</span>{" "}
                <span className="font-medium text-ink dark:text-white">{a.target}</span>
              </div>
              <span className="whitespace-nowrap text-xs text-ink-dim dark:text-slate-500">{a.timestamp}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
