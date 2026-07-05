import { NextRequest, NextResponse } from "next/server";
import { deleteGuestById, getGuestById, updateGuestById } from "@/data/guest-storage";

export async function GET(_request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const guest = await getGuestById(id);
  if (!guest) {
    return NextResponse.json({ error: "Guest not found" }, { status: 404 });
  }
  return NextResponse.json(guest);
}

export async function PUT(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const body = await request.json();
  const updates = {
    fullName: body.fullName,
    gender: body.gender,
    dob: body.dob,
    phone: body.phone,
    email: body.email || "",
    address: body.address,
    city: body.city,
    state: body.state,
    country: body.country,
    nationality: body.nationality,
    checkIn: body.checkIn,
    checkOut: body.checkOut || null,
    roomNumber: body.roomNumber,
    purpose: body.purpose,
    vehicleNumber: body.vehicleNumber || undefined,
    emergencyContact: body.emergencyContact,
    idType: body.idType,
    idNumber: body.idNumber,
    remarks: body.remarks || undefined,
    status: body.status,
  };

  const updated = await updateGuestById(id, updates);
  if (!updated) {
    return NextResponse.json({ error: "Guest not found" }, { status: 404 });
  }
  return NextResponse.json(updated);
}

export async function DELETE(_request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const deleted = await deleteGuestById(id);
  if (!deleted) {
    return NextResponse.json({ error: "Guest not found" }, { status: 404 });
  }
  return NextResponse.json({ success: true });
}
