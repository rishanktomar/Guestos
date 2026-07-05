export type GuestStatus = "checked-in" | "checked-out" | "reserved";

export type IdProofType =
  | "Aadhaar"
  | "Passport"
  | "Driving License"
  | "Voter ID"
  | "PAN Card"
  | "Other";

export interface Guest {
  id: string; // e.g. GST-1042
  fullName: string;
  gender: "Male" | "Female" | "Other";
  dob: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  country: string;
  nationality: string;
  checkIn: string;
  checkOut: string | null;
  roomNumber: string;
  purpose: string;
  vehicleNumber?: string;
  emergencyContact: string;
  photoUrl?: string;
  idType: IdProofType;
  idNumber: string;
  remarks?: string;
  status: GuestStatus;
}

export type UserRole = "Admin" | "Receptionist" | "Manager" | "Viewer";

export interface AppUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: "active" | "suspended";
  lastLogin: string;
  avatarUrl?: string;
}

export interface ActivityLogEntry {
  id: string;
  actor: string;
  action: string;
  target: string;
  timestamp: string;
}
