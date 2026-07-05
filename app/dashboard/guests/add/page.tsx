import { GuestForm } from "@/components/guests/GuestForm";

export default function AddGuestPage() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-2xl font-bold text-ink dark:text-white">Add New Guest</h1>
        <p className="text-sm text-ink-dim dark:text-slate-400">Fill in the details below to register a new guest.</p>
      </div>
      <GuestForm mode="add" />
    </div>
  );
}
