"use client";

import { useState } from "react";
import { PublicNavbar } from "@/components/layout/PublicNavbar";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { ChevronDown, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  { q: "What is Guest Record Keeping System?", a: "It's a digital system that replaces paper registers — recording guest details, ID proof, check-in/check-out and stay history in one searchable dashboard." },
  { q: "How secure is my data?", a: "All guest data and uploaded documents are encrypted at rest, access is scoped by user role, and every action is logged for accountability." },
  { q: "Can I upload Aadhaar?", a: "Yes. GuestOS supports Aadhaar, Passport, Driving License, Voter ID and PAN Card uploads with instant image preview." },
  { q: "Can I search old records?", a: "Yes — search by Guest ID, name, phone, room number, date range, city, or document type from the Advanced Search page." },
  { q: "Can I export reports?", a: "Daily, weekly, monthly and yearly reports can be exported to PDF or Excel, or printed directly." },
  { q: "Can multiple users login?", a: "Yes, with role-based access — Admin, Manager, Receptionist and Viewer each see only what they need." },
  { q: "How backup works?", a: "You can trigger a manual backup anytime, or schedule automatic backups. Backup history is kept for easy restore." },
  { q: "Can this system work offline?", a: "The current version needs an internet connection; offline-first sync is on our roadmap." },
];

export default function FaqPage() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <>
      <PublicNavbar />
      <section className="section py-16 text-center">
        <HelpCircle className="mx-auto h-10 w-10 text-brand-600" />
        <h1 className="mt-4 font-display text-4xl font-extrabold text-ink dark:text-white">Frequently Asked Questions</h1>
        <p className="mt-3 text-ink-dim dark:text-slate-400">Everything you need to know about GuestOS.</p>
      </section>
      <section className="section mx-auto max-w-3xl pb-24">
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <div key={f.q} className="glass-card overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between px-6 py-4 text-left"
              >
                <span className="font-medium text-ink dark:text-white">{f.q}</span>
                <ChevronDown className={cn("h-5 w-5 flex-shrink-0 text-brand-600 transition-transform", open === i && "rotate-180")} />
              </button>
              {open === i && (
                <div className="px-6 pb-5 text-sm text-ink-dim dark:text-slate-400">{f.a}</div>
              )}
            </div>
          ))}
        </div>
      </section>
      <PublicFooter />
    </>
  );
}
