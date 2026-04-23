import { db } from "@/lib/db";
import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return NextResponse.json({ error: "Please log in to make a reservation" }, { status: 401 });

  const { venueId, date, time, guests, note } = await req.json();

  if (!venueId || !date || !time || !guests) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const reservation = await db.reservation.create({
    data: {
      venueId,
      userId: user.id,
      date: new Date(date),
      time,
      guests: Number(guests),
      note,
    },
  });

  return NextResponse.json(reservation, { status: 201 });
}

export async function GET() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const reservations = await db.reservation.findMany({
    where: { userId: user.id },
    include: { venue: { select: { name: true, address: true } } },
    orderBy: { date: "desc" },
  });

  return NextResponse.json(reservations);
}
