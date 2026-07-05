import { getGuestById } from "@/data/guest-storage";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { formatDate } from "@/lib/utils";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Pencil, QrCode, Printer, Phone, Mail, MapPin, Car, ShieldAlert } from "lucide-react";

export default async function GuestDetailsPage({ params }: { params: { id: string } }) {
  const guest = await getGuestById(params.id);
  if (!guest) notFound();

  const detailGroups = [
    { title: "Personal Details", rows: [
      ["Gender", guest.gender], ["Date of Birth", formatDate(guest.dob)],
      ["Nationality", guest.nationality], ["Country", guest.country],
    ]},
    { title: "Stay Details", rows: [
      ["Room Number", guest.roomNumber], ["Purpose of Visit", guest.purpose],
      ["Check-in", formatDate(guest.checkIn)], ["Check-out", guest.checkOut ? formatDate(guest.checkOut) : "—"],
    ]},
    { title: "Identity", rows: [
      ["ID Type", guest.idType], ["ID Number", guest.idNumber],
    ]},
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink dark:text-white">{guest.fullName}</h1>
          <p className="font-mono text-sm text-ink-dim dark:text-slate-400">{guest.id}</p>
        </div>
        <div className="flex gap-2">
          <Link href={`/dashboard/guests/${guest.id}/edit`}><Button variant="secondary"><Pencil size={15} /> Edit</Button></Link>
          <Button variant="secondary"><QrCode size={15} /> QR Pass</Button>
          <Button variant="secondary"><Printer size={15} /> Print</Button>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <div className="flex flex-col items-center text-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-brand-600 to-sky-500 font-display text-2xl font-bold text-white">
              {guest.fullName.split(" ").map((n) => n[0]).join("")}
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold text-ink dark:text-white">{guest.fullName}</h3>
            <Badge status={guest.status} className="mt-2" />
          </div>
          <div className="mt-6 space-y-3 text-sm">
            <p className="flex items-center gap-2.5 text-ink-dim dark:text-slate-400"><Phone size={15} /> {guest.phone}</p>
            <p className="flex items-center gap-2.5 text-ink-dim dark:text-slate-400"><Mail size={15} /> {guest.email}</p>
            <p className="flex items-center gap-2.5 text-ink-dim dark:text-slate-400"><MapPin size={15} /> {guest.address}, {guest.city}, {guest.state}</p>
            {guest.vehicleNumber && <p className="flex items-center gap-2.5 text-ink-dim dark:text-slate-400"><Car size={15} /> {guest.vehicleNumber}</p>}
            <p className="flex items-center gap-2.5 text-ink-dim dark:text-slate-400"><ShieldAlert size={15} /> Emergency: {guest.emergencyContact}</p>
          </div>
        </Card>

        <div className="space-y-5 lg:col-span-2">
          {detailGroups.map((group) => (
            <Card key={group.title}>
              <CardHeader><CardTitle>{group.title}</CardTitle></CardHeader>
              <div className="grid gap-4 sm:grid-cols-2">
                {group.rows.map(([label, value]) => (
                  <div key={label}>
                    <p className="text-xs uppercase tracking-wide text-ink-dim dark:text-slate-500">{label}</p>
                    <p className="mt-0.5 font-medium text-ink dark:text-white">{value}</p>
                  </div>
                ))}
              </div>
            </Card>
          ))}

          {guest.remarks && (
            <Card>
              <CardHeader><CardTitle>Remarks</CardTitle></CardHeader>
              <p className="text-sm text-ink-dim dark:text-slate-400">{guest.remarks}</p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
