import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, phone, email, service, serviceSlug, stylist, stylistSlug, date, time, branch, specialRequests, contactMethod } = body;

    if (!name || !phone || !service || !stylist || !date || !time) {
      return NextResponse.json({ ok: false, error: "Missing required fields" }, { status: 400 });
    }

    const booking = await db.booking.create({
      data: {
        name: String(name).trim(),
        phone: String(phone).trim(),
        email: email ? String(email).trim() : null,
        service: String(service),
        serviceSlug: serviceSlug || null,
        stylist: String(stylist),
        stylistSlug: stylistSlug || null,
        date: String(date),
        time: String(time),
        branch: branch || "Indiranagar",
        specialRequests: specialRequests ? String(specialRequests).trim() : null,
        contactMethod: contactMethod || "Phone",
        status: "confirmed",
      },
    });

    return NextResponse.json({ ok: true, booking });
  } catch (err) {
    console.error("Booking creation failed:", err);
    return NextResponse.json({ ok: false, error: "Could not create booking" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const bookings = await db.booking.findMany({ orderBy: { createdAt: "desc" }, take: 50 });
    return NextResponse.json({ ok: true, bookings });
  } catch (err) {
    console.error("Booking fetch failed:", err);
    return NextResponse.json({ ok: false, error: "Could not fetch bookings" }, { status: 500 });
  }
}
