"use client";

import { PublicNavbar } from "@/components/layout/PublicNavbar";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { Card } from "@/components/ui/Card";
import { Input, Textarea, Label } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { useState } from "react";

const infoCards = [
  { icon: MapPin, title: "Office Address", value: "12 Fatehabad Road, Agra, Uttar Pradesh, India" },
  { icon: Phone, title: "Phone", value: "+91 98765 43210" },
  { icon: Mail, title: "Email", value: "support@guestos.app" },
  { icon: Clock, title: "Working Hours", value: "Mon – Sat, 9:00 AM – 7:00 PM" },
];

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <>
      <PublicNavbar />
      <section className="section py-16 text-center">
        <h1 className="font-display text-4xl font-extrabold text-ink dark:text-white">Contact Us</h1>
        <p className="mt-3 text-ink-dim dark:text-slate-400">We'd love to hear from you — questions, demos, or feedback.</p>
      </section>

      <section className="section grid gap-5 pb-10 sm:grid-cols-2 lg:grid-cols-4">
        {infoCards.map((c) => (
          <Card key={c.title} className="text-center">
            <c.icon className="mx-auto h-8 w-8 text-brand-600" />
            <p className="mt-3 font-semibold text-ink dark:text-white">{c.title}</p>
            <p className="mt-1 text-sm text-ink-dim dark:text-slate-400">{c.value}</p>
          </Card>
        ))}
      </section>

      <section className="section grid gap-8 pb-24 lg:grid-cols-2">
        <Card>
          <h3 className="font-display text-lg font-semibold text-ink dark:text-white">Send us a message</h3>
          {sent ? (
            <div className="mt-6 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 p-6 text-center text-emerald-700 dark:text-emerald-400">
              Thanks! Your message has been sent — we'll get back within 24 hours.
            </div>
          ) : (
            <form
              className="mt-6 space-y-4"
              onSubmit={(e) => { e.preventDefault(); setSent(true); }}
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div><Label required>Name</Label><Input placeholder="Your full name" required /></div>
                <div><Label required>Email</Label><Input type="email" placeholder="you@example.com" required /></div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div><Label>Phone</Label><Input placeholder="+91 98765 43210" /></div>
                <div><Label required>Subject</Label><Input placeholder="How can we help?" required /></div>
              </div>
              <div><Label required>Message</Label><Textarea placeholder="Tell us more..." required /></div>
              <Button type="submit" className="w-full sm:w-auto">Send Message <Send size={16} /></Button>
            </form>
          )}
        </Card>

        <Card className="flex flex-col p-0 overflow-hidden">
          <div className="flex-1 min-h-[280px] bg-gradient-to-br from-brand-100 to-sky-100 dark:from-brand-900/40 dark:to-sky-900/30 flex items-center justify-center">
            <div className="text-center text-brand-700 dark:text-sky-300">
              <MapPin className="mx-auto h-10 w-10" />
              <p className="mt-2 text-sm font-medium">Map placeholder — Agra, Uttar Pradesh</p>
            </div>
          </div>
        </Card>
      </section>
      <PublicFooter />
    </>
  );
}
