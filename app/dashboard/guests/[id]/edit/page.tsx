import { getGuestById } from "@/data/guest-storage";
import { GuestForm } from "@/components/guests/GuestForm";
import { notFound } from "next/navigation";

export default async function EditGuestPage({ params }: { params: { id: string } }) {
  const guest = await getGuestById(params.id);
  if (!guest) notFound();

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-2xl font-bold text-ink dark:text-white">Edit Guest</h1>
        <p className="font-mono text-sm text-ink-dim dark:text-slate-400">{guest.id}</p>
      </div>
      <GuestForm mode="edit" initial={guest} />
    </div>
  );
}
