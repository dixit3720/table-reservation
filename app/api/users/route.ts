import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { id, email, name, role } = await req.json();

  if (!id || !email || !name) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const user = await db.user.upsert({
    where: { id },
    update: {},
    create: { id, email, name, role: role ?? "CUSTOMER" },
  });

  return NextResponse.json(user, { status: 201 });
}
