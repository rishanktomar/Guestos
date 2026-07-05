import { PublicNavbar } from "@/components/layout/PublicNavbar";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { Card } from "@/components/ui/Card";
import { Target, Eye, ListChecks, Sparkles } from "lucide-react";

const timeline = [
  { year: "2023", title: "The idea", desc: "Started as a spreadsheet fix for a friend's homestay in Agra." },
  { year: "2024", title: "First pilot", desc: "Piloted with 5 properties, replacing paper registers entirely." },
  { year: "2025", title: "Platform rebuild", desc: "Rebuilt as a full dashboard system with roles, search and reporting." },
  { year: "2026", title: "GuestOS today", desc: "Serving 40+ properties with a modern, secure guest record system." },
];

const team = [
  { name: "Komal Chauhan", role: "Founder & Product" },
  
];

const stack = ["Next.js 15", "TypeScript", "Tailwind CSS", "shadcn/ui", "Framer Motion", "Recharts"];

export default function AboutPage() {
  return (
    <>
      <PublicNavbar />
      <section className="section pt-16 pb-10 text-center">
        <span className="eyebrow">About GuestOS</span>
        <h1 className="mt-3 font-display text-4xl font-extrabold text-ink dark:text-white md:text-5xl">
          Built by front-desk people, for front-desk people
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-ink-dim dark:text-slate-400">
          GuestOS started as a way to get rid of one register book. It's now a complete system
          for recording, searching and reporting on every guest who walks through the door.
        </p>
      </section>

      <section className="section grid gap-6 py-10 md:grid-cols-3">
        <Card>
          <Target className="h-9 w-9 text-brand-600" />
          <h3 className="mt-4 font-display font-semibold text-ink dark:text-white">Mission</h3>
          <p className="mt-2 text-sm text-ink-dim dark:text-slate-400">
            Give every property, big or small, a secure and simple way to keep guest records without paper.
          </p>
        </Card>
        <Card>
          <Eye className="h-9 w-9 text-brand-600" />
          <h3 className="mt-4 font-display font-semibold text-ink dark:text-white">Vision</h3>
          <p className="mt-2 text-sm text-ink-dim dark:text-slate-400">
            A future where guest verification, reporting and compliance take minutes, not files of paper.
          </p>
        </Card>
        <Card>
          <ListChecks className="h-9 w-9 text-brand-600" />
          <h3 className="mt-4 font-display font-semibold text-ink dark:text-white">Objectives</h3>
          <ul className="mt-2 space-y-1 text-sm text-ink-dim dark:text-slate-400">
            <li>Digitise guest records end to end</li>
            <li>Cut check-in time under a minute</li>
            <li>Make audits and reports effortless</li>
          </ul>
        </Card>
      </section>

      <section className="section py-10">
        <Card>
          <div className="flex items-start gap-4">
            <Sparkles className="mt-1 h-8 w-8 flex-shrink-0 text-brand-600" />
            <div>
              <h3 className="font-display text-xl font-semibold text-ink dark:text-white">Why this system</h3>
              <p className="mt-2 text-sm text-ink-dim dark:text-slate-400">
                Most small and mid-sized properties still track guests on paper or in scattered spreadsheets —
                slow to search, easy to lose, and hard to secure. GuestOS replaces all of that with one
                dashboard: structured guest records, document uploads, role-based access and reports that
                are ready whenever an owner or inspector asks for them.
              </p>
            </div>
          </div>
        </Card>
      </section>

      <section className="section py-16">
        <h2 className="text-center font-display text-3xl font-bold text-ink dark:text-white">Our Journey</h2>
        <div className="mt-12 space-y-8 border-l-2 border-brand-200 dark:border-white/10 pl-8 md:mx-auto md:max-w-2xl">
          {timeline.map((t) => (
            <div key={t.year} className="relative">
              <span className="absolute -left-[41px] flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-brand-600 to-sky-500 text-[10px] font-bold text-white">•</span>
              <p className="font-display text-sm font-bold text-brand-600 dark:text-sky-400">{t.year}</p>
              <p className="font-semibold text-ink dark:text-white">{t.title}</p>
              <p className="text-sm text-ink-dim dark:text-slate-400">{t.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section py-10">
        <h2 className="text-center font-display text-3xl font-bold text-ink dark:text-white">Team</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 md:grid-cols-4">
          {team.map((m) => (
            <Card key={m.name} className="text-center">
              <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-brand-600 to-sky-500 font-display text-lg font-bold text-white">
                {m.name.split(" ").map((n) => n[0]).join("")}
              </div>
              <p className="font-semibold text-ink dark:text-white">{m.name}</p>
              <p className="text-xs text-ink-dim dark:text-slate-400">{m.role}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="section py-16">
        <h2 className="text-center font-display text-3xl font-bold text-ink dark:text-white">Technology Stack</h2>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {stack.map((s) => (
            <span key={s} className="glass rounded-full px-5 py-2.5 text-sm font-medium text-ink dark:text-slate-200">{s}</span>
          ))}
        </div>
      </section>

      <PublicFooter />
    </>
  );
}
