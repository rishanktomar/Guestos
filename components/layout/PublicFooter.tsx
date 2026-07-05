import Link from "next/link";
import { ShieldCheck, Mail, Phone, MapPin } from "lucide-react";

export function PublicFooter() {
  return (
    <footer className="mt-24 border-t border-slate-200 dark:border-white/10">
      <div className="section grid gap-10 py-14 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 font-display text-lg font-bold text-ink dark:text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-sky-500 text-white">
              <ShieldCheck size={18} />
            </span>
            GuestOS
          </div>
          <p className="mt-3 text-sm text-ink-dim dark:text-slate-400">
            A secure, modern guest record keeping system for hotels, hostels and front desks.
          </p>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold text-ink dark:text-white">Product</h4>
          <ul className="mt-3 space-y-2 text-sm text-ink-dim dark:text-slate-400">
            <li><Link href="/#features" className="hover:text-brand-600">Features</Link></li>
            <li><Link href="/about" className="hover:text-brand-600">About Us</Link></li>
            <li><Link href="/faq" className="hover:text-brand-600">FAQ</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold text-ink dark:text-white">Legal</h4>
          <ul className="mt-3 space-y-2 text-sm text-ink-dim dark:text-slate-400">
            <li><Link href="/privacy-policy" className="hover:text-brand-600">Privacy Policy</Link></li>
            <li><Link href="/contact" className="hover:text-brand-600">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold text-ink dark:text-white">Reach Us</h4>
          <ul className="mt-3 space-y-2 text-sm text-ink-dim dark:text-slate-400">
            <li className="flex items-center gap-2"><Mail size={14} /> support@guestos.app</li>
            <li className="flex items-center gap-2"><Phone size={14} /> +91 98765 43210</li>
            <li className="flex items-center gap-2"><MapPin size={14} /> Agra, Uttar Pradesh, India</li>
          </ul>
        </div>
      </div>
      <div className="section border-t border-slate-200 dark:border-white/10 py-6 text-center text-xs text-ink-dim dark:text-slate-500">
        © 2026 GuestOS. All rights reserved.
      </div>
    </footer>
  );
}
