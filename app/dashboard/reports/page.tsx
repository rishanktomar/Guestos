import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { FileDown, FileSpreadsheet, Printer } from "lucide-react";

const reportCards = [
  { title: "Today's Report", desc: "Check-ins, check-outs and occupancy for today." },
  { title: "Weekly Report", desc: "Guest activity summary for the last 7 days." },
  { title: "Monthly Report", desc: "Full monthly guest and revenue-relevant summary." },
  { title: "Yearly Report", desc: "Annual guest trends, ready for audits." },
];

export default function ReportsPage() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-2xl font-bold text-ink dark:text-white">Reports</h1>
        <p className="text-sm text-ink-dim dark:text-slate-400">Generate and export guest activity reports.</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {reportCards.map((r) => (
          <Card key={r.title}>
            <h3 className="font-display font-semibold text-ink dark:text-white">{r.title}</h3>
            <p className="mt-1.5 text-sm text-ink-dim dark:text-slate-400">{r.desc}</p>
            <Button size="sm" variant="secondary" className="mt-4 w-full">Generate</Button>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader><CardTitle>Export Options</CardTitle></CardHeader>
        <div className="flex flex-wrap gap-3">
          <Button variant="secondary"><FileDown size={16} /> Export PDF</Button>
          <Button variant="secondary"><FileSpreadsheet size={16} /> Export Excel</Button>
          <Button variant="secondary"><Printer size={16} /> Print</Button>
        </div>
      </Card>
    </div>
  );
}
