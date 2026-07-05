"use client";

import { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Input, Select, Label } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";
import { RotateCcw, Search as SearchIcon } from "lucide-react";
import Link from "next/link";
import { Guest } from "@/types";

const initialFilters = {
  guestId: "", name: "", phone: "", email: "", address: "", state: "", city: "",
  nationality: "", checkIn: "", checkOut: "", room: "", status: "all", docType: "all",
  dateFrom: "", dateTo: "",
};

export default function AdvancedSearchPage() {
  const [filters, setFilters] = useState(initialFilters);
  const [results, setResults] = useState<Guest[] | null>(null);
  const [allGuests, setAllGuests] = useState<Guest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadGuests() {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch("/api/guests");
        if (!response.ok) throw new Error("Unable to load guests.");
        setAllGuests((await response.json()) as Guest[]);
      } catch {
        setError("Unable to load guest records.");
      } finally {
        setLoading(false);
      }
    }

    loadGuests();
  }, []);

  function update(key: keyof typeof filters, value: string) {
    setFilters((f) => ({ ...f, [key]: value }));
  }

  function runSearch() {
    const r = allGuests.filter((g) => {
      if (filters.guestId && !g.id.toLowerCase().includes(filters.guestId.toLowerCase())) return false;
      if (filters.name && !g.fullName.toLowerCase().includes(filters.name.toLowerCase())) return false;
      if (filters.phone && !g.phone.includes(filters.phone)) return false;
      if (filters.email && !g.email.toLowerCase().includes(filters.email.toLowerCase())) return false;
      if (filters.state && g.state.toLowerCase() !== filters.state.toLowerCase()) return false;
      if (filters.city && g.city.toLowerCase() !== filters.city.toLowerCase()) return false;
      if (filters.nationality && g.nationality.toLowerCase() !== filters.nationality.toLowerCase()) return false;
      if (filters.room && !g.roomNumber.includes(filters.room)) return false;
      if (filters.status !== "all" && g.status !== filters.status) return false;
      if (filters.docType !== "all" && g.idType !== filters.docType) return false;
      return true;
    });
    setResults(r);
  }

  function reset() {
    setFilters(initialFilters);
    setResults(null);
  }

  const fields: [string, keyof typeof filters, "text" | "date"][] = [
    ["Guest ID", "guestId", "text"], ["Name", "name", "text"], ["Phone", "phone", "text"],
    ["Email", "email", "text"], ["Address", "address", "text"], ["State", "state", "text"],
    ["City", "city", "text"], ["Nationality", "nationality", "text"], ["Room Number", "room", "text"],
    ["Check-in", "checkIn", "date"], ["Check-out", "checkOut", "date"],
  ];

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-2xl font-bold text-ink dark:text-white">Advanced Search</h1>
        <p className="text-sm text-ink-dim dark:text-slate-400">Filter guest records by any combination of fields.</p>
      </div>

      <Card>
        <CardHeader><CardTitle>Filters</CardTitle></CardHeader>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {fields.map(([label, key, type]) => (
            <div key={key}>
              <Label>{label}</Label>
              <Input type={type} value={filters[key]} onChange={(e) => update(key, e.target.value)} />
            </div>
          ))}
          <div>
            <Label>Status</Label>
            <Select value={filters.status} onChange={(e) => update("status", e.target.value)}>
              <option value="all">All</option>
              <option value="checked-in">Checked In</option>
              <option value="checked-out">Checked Out</option>
              <option value="reserved">Reserved</option>
            </Select>
          </div>
          <div>
            <Label>Document Type</Label>
            <Select value={filters.docType} onChange={(e) => update("docType", e.target.value)}>
              <option value="all">All</option>
              {["Aadhaar", "Passport", "Driving License", "Voter ID", "PAN Card", "Other"].map((t) => <option key={t}>{t}</option>)}
            </Select>
          </div>
          <div>
            <Label>Date Range — From</Label>
            <Input type="date" value={filters.dateFrom} onChange={(e) => update("dateFrom", e.target.value)} />
          </div>
          <div>
            <Label>Date Range — To</Label>
            <Input type="date" value={filters.dateTo} onChange={(e) => update("dateTo", e.target.value)} />
          </div>
        </div>
        <div className="mt-5 flex gap-3">
          <Button onClick={runSearch}><SearchIcon size={16} /> Search</Button>
          <Button variant="secondary" onClick={reset}><RotateCcw size={16} /> Reset</Button>
        </div>
      </Card>

      {loading ? (
        <Card className="p-8 text-center text-slate-500">Loading guest records...</Card>
      ) : error ? (
        <Card className="p-8 text-center text-red-600">{error}</Card>
      ) : results ? (
        <Card className="overflow-x-auto p-0">
          <div className="border-b border-slate-100 dark:border-white/5 px-5 py-3 text-sm font-medium text-ink dark:text-white">
            {results.length} result{results.length !== 1 && "s"} found
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wide text-ink-dim dark:text-slate-500">
                <th className="px-5 py-3">Guest ID</th><th className="px-5 py-3">Name</th>
                <th className="px-5 py-3">Room</th><th className="px-5 py-3">Check-in</th><th className="px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {results.map((g) => (
                <tr key={g.id} className="border-t border-slate-50 dark:border-white/5 hover:bg-brand-50/40 dark:hover:bg-white/5">
                  <td className="px-5 py-3 font-mono text-xs text-ink-dim">{g.id}</td>
                  <td className="px-5 py-3"><Link href={`/dashboard/guests/${g.id}`} className="font-medium text-ink dark:text-white hover:text-brand-600">{g.fullName}</Link></td>
                  <td className="px-5 py-3 text-ink-dim dark:text-slate-400">{g.roomNumber}</td>
                  <td className="px-5 py-3 text-ink-dim dark:text-slate-400">{formatDate(g.checkIn)}</td>
                  <td className="px-5 py-3"><Badge status={g.status} /></td>
                </tr>
              ))}
              {results.length === 0 && (
                <tr><td colSpan={5} className="px-5 py-10 text-center text-ink-dim dark:text-slate-400">No records match your filters.</td></tr>
              )}
            </tbody>
          </table>
        </Card>
      ) : null}
    </div>
  );
}
