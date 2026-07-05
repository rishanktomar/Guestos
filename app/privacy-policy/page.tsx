import { PublicNavbar } from "@/components/layout/PublicNavbar";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { Card } from "@/components/ui/Card";

const sections = [
  { title: "1. Information We Collect", body: "We collect guest details you enter into the system — such as name, contact information, address, and identity document data — solely for the purpose of guest record keeping at your property." },
  { title: "2. How We Use Your Data", body: "Data is used to provide the guest management service: check-in/check-out tracking, search, reporting, and compliance with local guest-record regulations." },
  { title: "3. Data Storage & Security", body: "All records and uploaded identity documents are encrypted at rest and in transit. Access is restricted based on user roles configured by your organization's admin." },
  { title: "4. Data Sharing", body: "We do not sell or share guest data with third parties. Data may be disclosed only where required by law, such as police verification requests." },
  { title: "5. Data Retention", body: "Guest records are retained as long as your account is active, or as required by applicable regulations, after which they can be securely deleted on request." },
  { title: "6. Your Rights", body: "Property admins can access, export, or delete guest records stored under their account at any time via the dashboard." },
  { title: "7. Cookies", body: "We use minimal, functional cookies to keep you logged in and remember your theme preference. No third-party advertising cookies are used." },
  { title: "8. Changes to this Policy", body: "We may update this policy periodically. Continued use of GuestOS after changes means you accept the revised policy." },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PublicNavbar />
      <section className="section py-16 text-center">
        <h1 className="font-display text-4xl font-extrabold text-ink dark:text-white">Privacy Policy</h1>
        <p className="mt-3 text-sm text-ink-dim dark:text-slate-400">Last updated: July 1, 2026</p>
      </section>
      <section className="section mx-auto max-w-3xl space-y-5 pb-24">
        {sections.map((s) => (
          <Card key={s.title}>
            <h3 className="font-display font-semibold text-ink dark:text-white">{s.title}</h3>
            <p className="mt-2 text-sm text-ink-dim dark:text-slate-400">{s.body}</p>
          </Card>
        ))}
      </section>
      <PublicFooter />
    </>
  );
}
