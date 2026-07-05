import { AppUser } from "@/types";

export const users: AppUser[] = [
  { id: "USR-01", name: "Komal Chauhan", email: "komal.chauhan@guestos.com", role: "Admin", status: "active", lastLogin: "2026-07-05" },
  { id: "USR-02", name: "Meera Joshi", email: "meera.joshi@guestos.com", role: "Receptionist", status: "active", lastLogin: "2026-07-05" },
  { id: "USR-03", name: "Vikram Singh", email: "vikram.singh@guestos.com", role: "Manager", status: "active", lastLogin: "2026-07-04" },
  { id: "USR-04", name: "Sneha Reddy", email: "sneha.reddy@guestos.com", role: "Receptionist", status: "active", lastLogin: "2026-07-04" },
  { id: "USR-05", name: "Karan Malhotra", email: "karan.malhotra@guestos.com", role: "Viewer", status: "suspended", lastLogin: "2026-06-20" },
  { id: "USR-06", name: "Ananya Iyer", email: "ananya.iyer@guestos.com", role: "Manager", status: "active", lastLogin: "2026-07-03" },
];

export const rolePermissions: Record<AppUser["role"], string[]> = {
  Admin: ["Full access", "User management", "Backup & restore", "All reports"],
  Manager: ["Guest management", "Reports", "Analytics"],
  Receptionist: ["Guest check-in/out", "Guest search"],
  Viewer: ["Read-only guest records"],
};
