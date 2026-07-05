import { NextRequest, NextResponse } from "next/server";
import { createGuest, readGuestDb } from "@/data/guest-storage";
import { Guest } from "@/types";

export async function GET() {
  const guests = await readGuestDb();
  return NextResponse.json(guests);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const guest: Guest = {
      id: body.id,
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

    const created = await createGuest(guest);
    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to save guest." },
      { status: 500 }
    );
  }
}
