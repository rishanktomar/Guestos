"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input, Select } from "@/components/ui/Field";
import { Badge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";
import { Search, UserPlus, Eye, Pencil, Trash2, ChevronLeft, ChevronRight } from "lucide-react";
import { DeleteGuestDialog } from "@/components/guests/DeleteGuestDialog";
import { Guest } from "@/types";

const PAGE_SIZE = 8;

export default function GuestListPage() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);
  const [toDelete, setToDelete] = useState<string | null>(null);
  const [guests, setGuests] = useState<Guest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    async function loadGuests() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch("/api/guests");
        if (!response.ok) throw new Error("Unable to load guests.");
        setGuests((await response.json()) as Guest[]);
      } catch {
        setError("Unable to load guest records.");
      } finally {
        setLoading(false);
      }
    }

    loadGuests();
  }, [refreshKey]);

  const filtered = useMemo(() => {
    return guests.filter((g) => {
      const matchesQuery =
        !query ||
        g.fullName.toLowerCase().includes(query.toLowerCase()) ||
        g.id.toLowerCase().includes(query.toLowerCase()) ||
        g.phone.includes(query) ||
        g.roomNumber.includes(query);
      const matchesStatus = status === "all" || g.status === status;
      return matchesQuery && matchesStatus;
    });
  }, [guests, query, status]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  async function handleDelete(guestId: string) {
    if (!guestId) return;

    try {
      const response = await fetch(`/api/guests/${encodeURIComponent(guestId)}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Delete failed");
      setToDelete(null);
      setRefreshKey((key) => key + 1);
    } catch {
      setError("Unable to delete guest record.");
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink dark:text-white">Guests</h1>
          <p className="text-sm text-ink-dim dark:text-slate-400">{loading ? "Loading guest records..." : `${filtered.length} guest records found`}</p>
        </div>
        <Link href="/dashboard/guests/add"><Button><UserPlus size={16} /> Add Guest</Button></Link>
      </div>

      {error ? <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div> : null}

      <Card className="p-4">
        <div className="flex flex-wrap gap-3">
          <div className="relative min-w-[220px] flex-1">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input
              className="pl-10"
              placeholder="Search by name, Guest ID, phone or room..."
              value={query}
              onChange={(e) => { setQuery(e.target.value); setPage(1); }}
            />
          </div>
          <Select className="max-w-[180px]" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
            <option value="all">All Statuses</option>
            <option value="checked-in">Checked In</option>
            <option value="checked-out">Checked Out</option>
            <option value="reserved">Reserved</option>
          </Select>
          <Link href="/dashboard/search"><Button variant="secondary">Advanced Search</Button></Link>
        </div>
      </Card>

      <Card className="overflow-x-auto p-0">
        {loading ? (
          <div className="p-8 text-center text-slate-500">Loading guest records...</div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 dark:border-white/5 text-left text-xs uppercase tracking-wide text-ink-dim dark:text-slate-500">
                <th className="px-5 py-3 font-medium">Guest ID</th>
                <th className="px-5 py-3 font-medium">Name</th>
                <th className="px-5 py-3 font-medium">Room</th>
                <th className="px-5 py-3 font-medium">Check-in</th>
                <th className="px-5 py-3 font-medium">Check-out</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {pageItems.map((g) => (
                <tr key={g.id} className="border-b border-slate-50 dark:border-white/5 last:border-0 hover:bg-brand-50/40 dark:hover:bg-white/5">
                  <td className="px-5 py-3 font-mono text-xs text-ink-dim dark:text-slate-400">{g.id}</td>
                  <td className="px-5 py-3 font-medium text-ink dark:text-white">{g.fullName}</td>
                  <td className="px-5 py-3 text-ink-dim dark:text-slate-400">{g.roomNumber}</td>
                  <td className="px-5 py-3 text-ink-dim dark:text-slate-400">{formatDate(g.checkIn)}</td>
                  <td className="px-5 py-3 text-ink-dim dark:text-slate-400">{g.checkOut ? formatDate(g.checkOut) : "—"}</td>
                  <td className="px-5 py-3"><Badge status={g.status} /></td>
                  <td className="px-5 py-3">
                    <div className="flex justify-end gap-1.5">
                      <Link href={`/dashboard/guests/${g.id}`}><Button variant="ghost" size="icon"><Eye size={15} /></Button></Link>
                      <Link href={`/dashboard/guests/${g.id}/edit`}><Button variant="ghost" size="icon"><Pencil size={15} /></Button></Link>
                      <Button variant="ghost" size="icon" onClick={() => setToDelete(g.id)}><Trash2 size={15} className="text-red-500" /></Button>
                    </div>
                  </td>
                </tr>
              ))}
              {pageItems.length === 0 && (
                <tr><td colSpan={7} className="px-5 py-10 text-center text-ink-dim dark:text-slate-400">No guests match your filters.</td></tr>
              )}
            </tbody>
          </table>
        )}
      </Card>

      <div className="flex items-center justify-between text-sm text-ink-dim dark:text-slate-400">
        <span>Page {page} of {totalPages}</span>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm" disabled={page === 1} onClick={() => setPage((p) => p - 1)}><ChevronLeft size={15} /></Button>
          <Button variant="secondary" size="sm" disabled={page === totalPages} onClick={() => setPage((p) => p + 1)}><ChevronRight size={15} /></Button>
        </div>
      </div>

      <DeleteGuestDialog guestId={toDelete} onClose={() => setToDelete(null)} onDelete={handleDelete} />
    </div>
  );
}
