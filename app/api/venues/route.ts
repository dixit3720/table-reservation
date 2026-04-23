import { db } from "@/lib/db";
import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const { name, description, address, phone, totalTables, openTime, closeTime } = body;

  if (!name || !address || !phone) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const venue = await db.venue.create({
    data: { name, description, address, phone, totalTables, openTime, closeTime, ownerId: user.id },
  });

  return NextResponse.json(venue, { status: 201 });
}

export async function PUT(req: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const { name, description, address, phone, totalTables, openTime, closeTime } = body;

  const venue = await db.venue.update({
    where: { ownerId: user.id },
    data: { name, description, address, phone, totalTables, openTime, closeTime },
  });

  return NextResponse.json(venue);
}
