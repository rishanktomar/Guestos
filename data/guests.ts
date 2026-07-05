import { Guest } from "@/types";

const names = [
  "Aarav Sharma", "Priya Nair", "Rohan Mehta", "Ishita Kapoor", "Vikram Singh",
  "Ananya Iyer", "Karan Malhotra", "Sneha Reddy", "Aditya Gupta", "Meera Joshi",
  "Rahul Verma", "Divya Pillai", "Arjun Rao", "Neha Bhatt", "Sameer Khan",
  "Pooja Desai", "Manish Chawla", "Ritu Agarwal", "Siddharth Menon", "Kavya Pandey",
];
const cities = ["Agra", "Jaipur", "Delhi", "Mumbai", "Lucknow", "Bengaluru", "Pune", "Kolkata"];
const states = ["Uttar Pradesh", "Rajasthan", "Delhi", "Maharashtra", "Karnataka", "West Bengal"];
const idTypes: Guest["idType"][] = ["Aadhaar", "Passport", "Driving License", "Voter ID", "PAN Card"];
const statuses: Guest["status"][] = ["checked-in", "checked-out", "reserved"];
const purposes = ["Business", "Leisure", "Family Visit", "Medical", "Conference", "Transit"];

function pick<T>(arr: T[], seed: number) {
  return arr[seed % arr.length];
}

export const guests: Guest[] = Array.from({ length: 48 }, (_, i) => {
  const status = pick(statuses, i);
  const checkInDay = 1 + (i % 27);
  const checkIn = `2026-06-${String(checkInDay).padStart(2, "0")}`;
  const checkOut =
    status === "checked-out"
      ? `2026-06-${String(Math.min(checkInDay + 2, 28)).padStart(2, "0")}`
      : null;
  return {
    id: `GST-${1000 + i}`,
    fullName: pick(names, i),
    gender: i % 3 === 0 ? "Female" : "Male",
    dob: `19${80 + (i % 20)}-0${(i % 9) + 1}-1${i % 9}`,
    phone: `9${String(800000000 + i * 137).slice(0, 9)}`,
    email: `${pick(names, i).toLowerCase().replace(" ", ".")}@example.com`,
    address: `${i + 12}, Green Park Colony`,
    city: pick(cities, i),
    state: pick(states, i),
    country: "India",
    nationality: "Indian",
    checkIn,
    checkOut,
    roomNumber: `${1 + (i % 4)}0${(i % 9) + 1}`,
    purpose: pick(purposes, i),
    vehicleNumber: i % 2 === 0 ? `UP80 AB ${1000 + i}` : undefined,
    emergencyContact: `9${String(700000000 + i * 91).slice(0, 9)}`,
    idType: pick(idTypes, i),
    idNumber: `XXXX-XXXX-${1000 + i}`,
    remarks: i % 5 === 0 ? "VIP guest, requested early check-in." : undefined,
    status,
  };
});

export function getGuestById(id: string) {
  return guests.find((g) => g.id === id);
}

export const dashboardStats = {
  totalGuests: guests.length,
  currentGuests: guests.filter((g) => g.status === "checked-in").length,
  checkedOutGuests: guests.filter((g) => g.status === "checked-out").length,
  todayCheckIns: 6,
  todayCheckOuts: 3,
  totalDocuments: guests.length * 1,
  totalUsers: 12,
};

export const weeklyGuestTrend = [
  { day: "Mon", checkins: 8, checkouts: 4 },
  { day: "Tue", checkins: 11, checkouts: 6 },
  { day: "Wed", checkins: 7, checkouts: 9 },
  { day: "Thu", checkins: 14, checkouts: 5 },
  { day: "Fri", checkins: 18, checkouts: 10 },
  { day: "Sat", checkins: 22, checkouts: 13 },
  { day: "Sun", checkins: 15, checkouts: 17 },
];

export const monthlyGuestTrend = [
  { month: "Jan", guests: 120 }, { month: "Feb", guests: 145 },
  { month: "Mar", guests: 160 }, { month: "Apr", guests: 138 },
  { month: "May", guests: 190 }, { month: "Jun", guests: 210 },
];

export const roomStatusSplit = [
  { name: "Checked In", value: dashboardStats.currentGuests },
  { name: "Checked Out", value: dashboardStats.checkedOutGuests },
  { name: "Reserved", value: guests.filter((g) => g.status === "reserved").length },
];

export const recentActivity = [
  { id: "1", actor: "Receptionist · Meera", action: "checked in", target: "Aarav Sharma (GST-1000)", timestamp: "10 min ago" },
  { id: "2", actor: "Admin · Komal", action: "updated", target: "Room 204 status", timestamp: "42 min ago" },
  { id: "3", actor: "Receptionist · Sneha", action: "checked out", target: "Priya Nair (GST-1001)", timestamp: "1 hr ago" },
  { id: "4", actor: "Manager · Vikram", action: "generated", target: "Weekly report", timestamp: "3 hr ago" },
  { id: "5", actor: "Admin · Komal", action: "added a new user", target: "Karan Malhotra", timestamp: "5 hr ago" },
];
