"use client";

import { PublicNavbar } from "@/components/layout/PublicNavbar";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ShieldCheck, Users, Search, ScanLine, QrCode, FileBarChart2, Database,
  Bell, Lock, CheckCircle2, ArrowRight, Fingerprint, Star, ChevronRight,
} from "lucide-react";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const features = [
  { icon: Users, title: "Guest Registration", desc: "Capture complete guest details in a clean, validated form." },
  { icon: Search, title: "Advanced Search", desc: "Find any past guest by ID, phone, room, or date range instantly." },
  { icon: ScanLine, title: "ID Proof Upload", desc: "Attach Aadhaar, Passport or Driving License with instant preview." },
  { icon: QrCode, title: "QR Guest Pass", desc: "Generate a scannable QR code for every guest ID, ready to print." },
  { icon: FileBarChart2, title: "Reports & Export", desc: "Daily, weekly and monthly reports — export to PDF or Excel." },
  { icon: Database, title: "Backup & Restore", desc: "Manual or scheduled backups, restorable in a couple of clicks." },
  { icon: Bell, title: "Real-time Alerts", desc: "Check-in, check-out and system notifications, all in one place." },
  { icon: Lock, title: "Role-Based Access", desc: "Admin, Manager, Receptionist and Viewer — scoped permissions." },
];

const stats = [
  { value: "12,400+", label: "Guests Recorded" },
  { value: "99.9%", label: "Uptime" },
  { value: "3,200+", label: "Reports Generated" },
  { value: "40+", label: "Properties Onboarded" },
];

const steps = [
  { title: "Register the guest", desc: "Front desk fills a validated form with ID proof upload in under a minute." },
  { title: "System records & verifies", desc: "GuestOS timestamps the entry, stores documents securely, assigns a Guest ID." },
  { title: "Track & manage the stay", desc: "Search, update or check the guest out anytime from the dashboard." },
  { title: "Report & reconcile", desc: "Pull daily or monthly reports for audits, police verification, or owners." },
];

const testimonials = [
  { name: "Anita Desai", role: "Owner, Riverside Stay, Agra", quote: "Cut our check-in paperwork time by more than half. Front desk actually enjoys using it now." },
  { name: "Imran Sheikh", role: "Manager, Heritage Inn, Jaipur", quote: "The search alone paid for itself — police verification requests take minutes now, not hours." },
  { name: "Kavita Rao", role: "Front Office Head, Lotus Hotel", quote: "Clean interface, and the ID upload with preview means far fewer data-entry mistakes." },
];

const faqPreview = [
  "What is Guest Record Keeping System?",
  "How secure is my data?",
  "Can I export reports?",
  "Can multiple users login?",
];

export default function HomePage() {
  return (
    <>
      <PublicNavbar />

      {/* HERO */}
      <section className="relative overflow-hidden pt-16 pb-24">
        <div className="absolute inset-0 -z-10 bg-aurora" />
        <div className="section grid items-center gap-12 lg:grid-cols-2">
          <motion.div {...fadeUp}>
            <span className="eyebrow">Front Desk, Reimagined</span>
            <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight text-ink dark:text-white md:text-5xl lg:text-6xl">
              Every guest,{" "}
              <span className="bg-gradient-to-r from-brand-600 to-sky-500 bg-clip-text text-transparent">
                recorded and reachable
              </span>{" "}
              in seconds.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-ink-dim dark:text-slate-400">
              GuestOS replaces the register book with a secure, searchable digital system —
              check-ins, ID proofs, room status and reports, all from one dashboard.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/register"><Button size="lg">Start Free <ArrowRight size={18} /></Button></Link>
              <Link href="/dashboard"><Button size="lg" variant="secondary">View Live Dashboard</Button></Link>
            </div>
            <div className="mt-8 flex items-center gap-6 text-sm text-ink-dim dark:text-slate-400">
              <span className="flex items-center gap-1.5"><CheckCircle2 size={16} className="text-emerald-500" /> No credit card</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 size={16} className="text-emerald-500" /> Setup in 10 minutes</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative"
          >
            <div className="glass-card animate-float p-6">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-display text-sm font-semibold text-ink dark:text-white">Live Front Desk</span>
                <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-600">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse-ring" /> Live
                </span>
              </div>
              {[
                { name: "Aarav Sharma", room: "204", action: "Checked in", time: "2 min ago" },
                { name: "Priya Nair", room: "118", action: "ID verified", time: "9 min ago" },
                { name: "Rohan Mehta", room: "310", action: "Checked out", time: "24 min ago" },
              ].map((g) => (
                <div key={g.name} className="flex items-center justify-between border-b border-slate-100 dark:border-white/5 py-3 last:border-0">
                  <div>
                    <p className="text-sm font-medium text-ink dark:text-white">{g.name}</p>
                    <p className="text-xs text-ink-dim dark:text-slate-400">Room {g.room} · {g.action}</p>
                  </div>
                  <span className="text-xs text-ink-dim dark:text-slate-500">{g.time}</span>
                </div>
              ))}
            </div>
            <div className="glass-card absolute -bottom-8 -left-8 hidden w-48 p-4 sm:block">
              <p className="text-xs text-ink-dim dark:text-slate-400">Today's Check-ins</p>
              <p className="font-display text-3xl font-bold text-brand-700 dark:text-sky-400">18</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* STATS */}
      <section className="section">
        <div className="glass-card grid grid-cols-2 gap-6 p-8 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-display text-3xl font-extrabold text-ink dark:text-white md:text-4xl">{s.value}</p>
              <p className="mt-1 text-sm text-ink-dim dark:text-slate-400">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="section py-24">
        <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Everything Front Desk Needs</span>
          <h2 className="mt-3 font-display text-3xl font-bold text-ink dark:text-white md:text-4xl">Built for the way you already work</h2>
          <p className="mt-4 text-ink-dim dark:text-slate-400">One dashboard for registration, documents, search, reporting and access control.</p>
        </motion.div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <motion.div key={f.title} {...fadeUp} transition={{ delay: i * 0.05 }}>
              <Card className="h-full">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-sky-500 text-white">
                  <f.icon size={20} />
                </div>
                <h3 className="font-display font-semibold text-ink dark:text-white">{f.title}</h3>
                <p className="mt-2 text-sm text-ink-dim dark:text-slate-400">{f.desc}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section grid gap-12 py-16 lg:grid-cols-2 lg:items-center">
        <motion.div {...fadeUp}>
          <span className="eyebrow">Why Choose GuestOS</span>
          <h2 className="mt-3 font-display text-3xl font-bold text-ink dark:text-white md:text-4xl">
            Less paperwork, fewer mistakes, faster front desk
          </h2>
          <div className="mt-8 space-y-5">
            {[
              ["Purpose-built for stays", "Every field maps to what a front desk actually records — not a generic form."],
              ["Works for your whole team", "Role-based access keeps receptionists, managers and admins each in their lane."],
              ["Audit-ready by default", "Every check-in, edit and export is timestamped for verification and compliance."],
            ].map(([t, d]) => (
              <div key={t} className="flex gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand-600" />
                <div>
                  <p className="font-medium text-ink dark:text-white">{t}</p>
                  <p className="text-sm text-ink-dim dark:text-slate-400">{d}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
        <motion.div {...fadeUp}>
          <Card className="p-8">
            <div className="grid grid-cols-2 gap-4">
              {[
                ["Setup time", "10 min"], ["Avg. check-in time", "48 sec"],
                ["Data fields covered", "20+"], ["Document types", "6"],
              ].map(([k, v]) => (
                <div key={k} className="rounded-xl bg-brand-50 dark:bg-white/5 p-4 text-center">
                  <p className="font-display text-2xl font-bold text-brand-700 dark:text-sky-400">{v}</p>
                  <p className="mt-1 text-xs text-ink-dim dark:text-slate-400">{k}</p>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </section>

      {/* SECURITY */}
      <section className="section py-16">
        <div className="glass-card relative overflow-hidden p-10 md:p-14">
          <div className="absolute inset-0 -z-10 bg-aurora opacity-60" />
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <motion.div {...fadeUp}>
              <span className="eyebrow">Security First</span>
              <h2 className="mt-3 font-display text-3xl font-bold text-ink dark:text-white">Your guests' data, protected end to end</h2>
              <p className="mt-4 text-ink-dim dark:text-slate-400">
                ID documents and personal details are encrypted at rest, access is role-scoped, and every action is logged for accountability.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <span className="glass rounded-full px-4 py-2 text-sm font-medium">Encrypted storage</span>
                <span className="glass rounded-full px-4 py-2 text-sm font-medium">Role-based access</span>
                <span className="glass rounded-full px-4 py-2 text-sm font-medium">Full activity logs</span>
              </div>
            </motion.div>
            <motion.div {...fadeUp} className="flex justify-center">
              <div className="flex h-40 w-40 items-center justify-center rounded-full bg-gradient-to-br from-brand-600 to-sky-500 shadow-glow">
                <ShieldCheck size={64} className="text-white" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section py-24">
        <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">How It Works</span>
          <h2 className="mt-3 font-display text-3xl font-bold text-ink dark:text-white md:text-4xl">From walk-in to checked-out record</h2>
        </motion.div>
        <div className="mt-14 grid gap-6 md:grid-cols-4">
          {steps.map((s, i) => (
            <motion.div key={s.title} {...fadeUp} transition={{ delay: i * 0.08 }} className="relative">
              <Card className="h-full">
                <span className="font-display text-3xl font-extrabold text-brand-200 dark:text-brand-700/60">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-display font-semibold text-ink dark:text-white">{s.title}</h3>
                <p className="mt-2 text-sm text-ink-dim dark:text-slate-400">{s.desc}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section py-16">
        <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Trusted by Front Desks</span>
          <h2 className="mt-3 font-display text-3xl font-bold text-ink dark:text-white md:text-4xl">What our users say</h2>
        </motion.div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div key={t.name} {...fadeUp} transition={{ delay: i * 0.08 }}>
              <Card className="h-full">
                <div className="flex gap-1 text-amber-400">
                  {Array.from({ length: 5 }).map((_, j) => <Star key={j} size={14} fill="currentColor" />)}
                </div>
                <p className="mt-4 text-sm text-ink-dim dark:text-slate-300">"{t.quote}"</p>
                <p className="mt-4 text-sm font-semibold text-ink dark:text-white">{t.name}</p>
                <p className="text-xs text-ink-dim dark:text-slate-500">{t.role}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FAQ PREVIEW */}
      <section className="section py-16">
        <div className="glass-card p-8 md:p-12">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <span className="eyebrow">Quick Answers</span>
              <h2 className="mt-3 font-display text-2xl font-bold text-ink dark:text-white md:text-3xl">Frequently asked questions</h2>
            </div>
            <Link href="/faq"><Button variant="secondary">View all FAQs <ChevronRight size={16} /></Button></Link>
          </div>
          <div className="mt-8 grid gap-3 md:grid-cols-2">
            {faqPreview.map((q) => (
              <div key={q} className="flex items-center gap-3 rounded-xl bg-white/60 dark:bg-white/5 px-4 py-3 text-sm font-medium text-ink dark:text-slate-200">
                <Fingerprint size={16} className="text-brand-600 dark:text-sky-400" /> {q}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="section py-16">
        <motion.div {...fadeUp} className="glass-card relative overflow-hidden p-10 text-center md:p-16">
          <div className="absolute inset-0 -z-10 bg-aurora" />
          <h2 className="font-display text-3xl font-bold text-ink dark:text-white md:text-4xl">Ready to retire the register book?</h2>
          <p className="mx-auto mt-4 max-w-lg text-ink-dim dark:text-slate-400">
            Set up GuestOS for your property in under 10 minutes — no credit card required.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/register"><Button size="lg">Create Free Account</Button></Link>
            <Link href="/contact"><Button size="lg" variant="secondary">Talk to Us</Button></Link>
          </div>
        </motion.div>
      </section>

      <PublicFooter />
    </>
  );
}
