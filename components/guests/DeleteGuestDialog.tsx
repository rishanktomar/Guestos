"use client";

import { AlertTriangle, X } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function DeleteGuestDialog({ guestId, onClose, onDelete }: { guestId: string | null; onClose: () => void; onDelete: (guestId: string) => void }) {
  if (!guestId) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="glass-card w-full max-w-sm p-6 text-center">
        <button onClick={onClose} className="absolute right-4 top-4 text-slate-400 hover:text-slate-600"><X size={18} /></button>
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-100 dark:bg-red-500/15 text-red-600">
          <AlertTriangle size={26} />
        </div>
        <h3 className="mt-4 font-display text-lg font-semibold text-ink dark:text-white">Delete this guest record?</h3>
        <p className="mt-2 text-sm text-ink-dim dark:text-slate-400">
          This will permanently remove <span className="font-mono">{guestId}</span> and its documents. This action can't be undone.
        </p>
        <div className="mt-6 flex gap-3">
          <Button variant="secondary" className="flex-1" onClick={onClose}>Cancel</Button>
          <Button variant="destructive" className="flex-1" onClick={() => onDelete(guestId)}>Delete</Button>
        </div>
      </div>
    </div>
  );
}
