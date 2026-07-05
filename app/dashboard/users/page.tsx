"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input, Select, Label } from "@/components/ui/Field";
import { users, rolePermissions } from "@/data/users";
import { formatDate } from "@/lib/utils";
import { UserPlus, Pencil, Trash2, X } from "lucide-react";
import { UserRole } from "@/types";

export default function UserManagementPage() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink dark:text-white">User Management</h1>
          <p className="text-sm text-ink-dim dark:text-slate-400">Admin only — manage staff accounts and permissions.</p>
        </div>
        <Button onClick={() => setShowForm(true)}><UserPlus size={16} /> Create User</Button>
      </div>

      <div className="grid gap-5 lg:grid-cols-4">
        {(Object.keys(rolePermissions) as UserRole[]).map((role) => (
          <Card key={role}>
            <Badge status={role} className="mb-3" />
            <ul className="space-y-1.5 text-sm text-ink-dim dark:text-slate-400">
              {rolePermissions[role].map((p) => <li key={p}>• {p}</li>)}
            </ul>
          </Card>
        ))}
      </div>

      <Card className="overflow-x-auto p-0">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100 dark:border-white/5 text-left text-xs uppercase tracking-wide text-ink-dim dark:text-slate-500">
              <th className="px-5 py-3">Name</th><th className="px-5 py-3">Email</th>
              <th className="px-5 py-3">Role</th><th className="px-5 py-3">Status</th>
              <th className="px-5 py-3">Last Login</th><th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-b border-slate-50 dark:border-white/5 last:border-0 hover:bg-brand-50/40 dark:hover:bg-white/5">
                <td className="px-5 py-3 font-medium text-ink dark:text-white">{u.name}</td>
                <td className="px-5 py-3 text-ink-dim dark:text-slate-400">{u.email}</td>
                <td className="px-5 py-3"><Badge status={u.role} /></td>
                <td className="px-5 py-3"><Badge status={u.status} /></td>
                <td className="px-5 py-3 text-ink-dim dark:text-slate-400">{formatDate(u.lastLogin)}</td>
                <td className="px-5 py-3">
                  <div className="flex justify-end gap-1.5">
                    <Button variant="ghost" size="icon"><Pencil size={15} /></Button>
                    <Button variant="ghost" size="icon"><Trash2 size={15} className="text-red-500" /></Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <Card className="relative w-full max-w-md">
            <button onClick={() => setShowForm(false)} className="absolute right-4 top-4 text-slate-400"><X size={18} /></button>
            <CardHeader><CardTitle>Create User</CardTitle></CardHeader>
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setShowForm(false); }}>
              <div><Label required>Full Name</Label><Input placeholder="Jane Doe" required /></div>
              <div><Label required>Email</Label><Input type="email" placeholder="jane@guestos.com" required /></div>
              <div>
                <Label required>Role</Label>
                <Select required defaultValue="">
                  <option value="" disabled>Select role</option>
                  {(Object.keys(rolePermissions) as UserRole[]).map((r) => <option key={r}>{r}</option>)}
                </Select>
              </div>
              <Button type="submit" className="w-full">Create User</Button>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
}
