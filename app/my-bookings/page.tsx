import { db } from "@/lib/db";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function MyBookingsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const reservations = await db.reservation.findMany({
    where: { userId: user.id },
    include: { venue: { select: { name: true, address: true } } },
    orderBy: { date: "desc" },
  });

  const statusColors: Record<string, string> = {
    PENDING: "bg-yellow-50 text-yellow-700 border-yellow-200",
    CONFIRMED: "bg-green-50 text-green-700 border-green-200",
    CANCELLED: "bg-red-50 text-red-700 border-red-200",
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-gray-900">TableBook</Link>
        <Link href="/venues" className="text-sm text-gray-500 hover:text-gray-900">
          Browse Venues
        </Link>
      </nav>

      <div className="max-w-3xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">My Bookings</h1>

        {reservations.length === 0 ? (
          <div className="bg-white rounded-2xl border p-12 text-center">
            <p className="text-gray-400 mb-4">No reservations yet</p>
            <Link
              href="/venues"
              className="px-5 py-2.5 bg-gray-900 text-white rounded-xl text-sm font-medium hover:bg-gray-700"
            >
              Find a venue
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {reservations.map((r) => (
              <div key={r.id} className="bg-white rounded-2xl border p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="font-semibold text-gray-900">{r.venue.name}</h2>
                    <p className="text-sm text-gray-500 mt-0.5">{r.venue.address}</p>
                    <p className="text-sm text-gray-600 mt-3">
                      {new Date(r.date).toLocaleDateString("en-GB", {
                        weekday: "long",
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}{" "}
                      at {r.time}
                    </p>
                    <p className="text-sm text-gray-500">{r.guests} guests</p>
                    {r.note && <p className="text-xs text-gray-400 mt-2 italic">{r.note}</p>}
                  </div>
                  <span className={`text-xs px-3 py-1 rounded-full border font-medium ${statusColors[r.status]}`}>
                    {r.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
