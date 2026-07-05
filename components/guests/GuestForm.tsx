"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Input, Select, Textarea, Label } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { Guest, IdProofType } from "@/types";
import { UploadCloud, ImageIcon } from "lucide-react";

const idTypes: IdProofType[] = ["Aadhaar", "Passport", "Driving License", "Voter ID", "PAN Card", "Other"];

export function GuestForm({ initial, mode }: { initial?: Guest; mode: "add" | "edit" }) {
  const router = useRouter();
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [idPreview, setIdPreview] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const id = useMemo(() => initial?.id ?? `GST-${1000 + Math.floor(Math.random() * 9000)}`, [initial?.id]);

  function handleFile(e: React.ChangeEvent<HTMLInputElement>, setter: (v: string | null) => void) {
    const file = e.target.files?.[0];
    if (file) setter(URL.createObjectURL(file));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const payload = Object.fromEntries(formData.entries()) as Record<string, FormDataEntryValue>;

    const body = {
      id,
      fullName: payload.fullName?.toString() ?? "",
      gender: payload.gender?.toString() ?? "",
      dob: payload.dob?.toString() ?? "",
      phone: payload.phone?.toString() ?? "",
      email: payload.email?.toString() ?? "",
      address: payload.address?.toString() ?? "",
      city: payload.city?.toString() ?? "",
      state: payload.state?.toString() ?? "",
      country: payload.country?.toString() ?? "",
      nationality: payload.nationality?.toString() ?? "",
      checkIn: payload.checkIn?.toString() ?? "",
      checkOut: payload.checkOut?.toString() ?? null,
      roomNumber: payload.roomNumber?.toString() ?? "",
      purpose: payload.purpose?.toString() ?? "",
      vehicleNumber: payload.vehicleNumber?.toString() || undefined,
      emergencyContact: payload.emergencyContact?.toString() ?? "",
      idType: payload.idType?.toString() as IdProofType,
      idNumber: payload.idNumber?.toString() ?? "",
      remarks: payload.remarks?.toString() || undefined,
      status: payload.status?.toString() as Guest["status"],
    };

    const url = mode === "add" ? "/api/guests" : `/api/guests/${encodeURIComponent(id)}`;
    const method = mode === "add" ? "POST" : "PUT";

    try {
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        const result = await response.json().catch(() => null);
        setError(result?.error || "Unable to save guest.");
        setSubmitting(false);
        return;
      }

      router.push("/dashboard/guests");
    } catch {
      setError("Unable to save guest.");
      setSubmitting(false);
    }
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <input type="hidden" name="id" value={id} />

      <Card>
        <CardHeader><CardTitle>Guest Information</CardTitle></CardHeader>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <Label>Guest ID</Label>
            <Input value={id} disabled className="font-mono opacity-70" />
          </div>
          <div><Label required>Full Name</Label><Input name="fullName" defaultValue={initial?.fullName} placeholder="Aarav Sharma" required /></div>
          <div>
            <Label required>Gender</Label>
            <Select name="gender" defaultValue={initial?.gender ?? ""} required>
              <option value="" disabled>Select gender</option>
              <option>Male</option><option>Female</option><option>Other</option>
            </Select>
          </div>
          <div><Label required>Date of Birth</Label><Input name="dob" type="date" defaultValue={initial?.dob} required /></div>
          <div><Label required>Phone Number</Label><Input name="phone" defaultValue={initial?.phone} placeholder="+91 98765 43210" required /></div>
          <div><Label>Email</Label><Input name="email" type="email" defaultValue={initial?.email} placeholder="guest@example.com" /></div>
        </div>
      </Card>

      <Card>
        <CardHeader><CardTitle>Address</CardTitle></CardHeader>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="sm:col-span-2 lg:col-span-3"><Label required>Address</Label><Input name="address" defaultValue={initial?.address} placeholder="House no., street, area" required /></div>
          <div><Label required>City</Label><Input name="city" defaultValue={initial?.city} required /></div>
          <div><Label required>State</Label><Input name="state" defaultValue={initial?.state} required /></div>
          <div><Label required>Country</Label><Input name="country" defaultValue={initial?.country ?? "India"} required /></div>
          <div><Label required>Nationality</Label><Input name="nationality" defaultValue={initial?.nationality ?? "Indian"} required /></div>
        </div>
      </Card>

      <Card>
        <CardHeader><CardTitle>Stay Details</CardTitle></CardHeader>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div><Label required>Check-in Date</Label><Input name="checkIn" type="date" defaultValue={initial?.checkIn} required /></div>
          <div><Label>Check-out Date</Label><Input name="checkOut" type="date" defaultValue={initial?.checkOut ?? ""} /></div>
          <div><Label required>Room Number</Label><Input name="roomNumber" defaultValue={initial?.roomNumber} placeholder="204" required /></div>
          <div>
            <Label required>Purpose of Visit</Label>
            <Select name="purpose" defaultValue={initial?.purpose ?? ""} required>
              <option value="" disabled>Select purpose</option>
              {["Business", "Leisure", "Family Visit", "Medical", "Conference", "Transit"].map((p) => <option key={p}>{p}</option>)}
            </Select>
          </div>
          <div><Label>Vehicle Number</Label><Input name="vehicleNumber" defaultValue={initial?.vehicleNumber} placeholder="UP80 AB 1234" /></div>
          <div><Label required>Emergency Contact</Label><Input name="emergencyContact" defaultValue={initial?.emergencyContact} required /></div>
          <div>
            <Label required>Status</Label>
            <Select name="status" defaultValue={initial?.status ?? "checked-in"} required>
              <option value="checked-in">Checked In</option>
              <option value="checked-out">Checked Out</option>
              <option value="reserved">Reserved</option>
            </Select>
          </div>
        </div>
      </Card>

      <Card>
        <CardHeader><CardTitle>Identity & Documents</CardTitle></CardHeader>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <Label required>ID Type</Label>
            <Select name="idType" defaultValue={initial?.idType ?? ""} required>
              <option value="" disabled>Select ID type</option>
              {idTypes.map((t) => <option key={t}>{t}</option>)}
            </Select>
          </div>
          <div><Label required>ID Number</Label><Input name="idNumber" defaultValue={initial?.idNumber} placeholder="XXXX-XXXX-1234" required /></div>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <UploadBox label="Guest Photo" preview={photoPreview} onChange={(e) => handleFile(e, setPhotoPreview)} />
          <UploadBox label="ID Proof Upload" preview={idPreview} onChange={(e) => handleFile(e, setIdPreview)} />
        </div>

        <div className="mt-4"><Label>Remarks</Label><Textarea name="remarks" defaultValue={initial?.remarks} placeholder="Any special notes about this guest..." /></div>
      </Card>

      {error ? <p className="text-sm text-red-500">{error}</p> : null}

      <div className="flex justify-end gap-3">
        <Button type="button" variant="secondary" onClick={() => router.back()}>Cancel</Button>
        <Button type="submit" disabled={submitting}>{mode === "add" ? "Register Guest" : "Save Changes"}</Button>
      </div>
    </form>
  );
}

function UploadBox({ label, preview, onChange }: { label: string; preview: string | null; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div>
      <Label>{label}</Label>
      <label className="flex h-32 cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 dark:border-white/15 bg-white/50 dark:bg-white/5 text-center hover:border-brand-400 transition-colors overflow-hidden">
        {preview ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={preview} alt={label} className="h-full w-full object-cover" />
        ) : (
          <>
            {label.includes("Photo") ? <ImageIcon className="text-slate-400" size={22} /> : <UploadCloud className="text-slate-400" size={22} />}
            <span className="text-xs text-ink-dim dark:text-slate-400">Click to upload</span>
          </>
        )}
        <input type="file" accept="image/*" className="hidden" onChange={onChange} />
      </label>
    </div>
  );
}
