import { db } from "@/lib/db";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const dbUser = await db.user.findUnique({ where: { id: user.id } });
  if (!dbUser || dbUser.role !== "VENUE_OWNER") redirect("/venues");

  const venue = await db.venue.findUnique({
    where: { ownerId: user.id },
    include: {
      reservations: {
        include: { user: { select: { name: true, email: true } } },
        orderBy: { date: "asc" },
      },
    },
  });

  return (
    <main className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-gray-900">TableBook</Link>
        <span className="text-sm text-gray-500">Venue Dashboard</span>
      </nav>

      <div className="max-w-4xl mx-auto px-6 py-12">
        {!venue ? (
          <div className="bg-white rounded-2xl border p-12 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Set up your venue</h2>
            <p className="text-gray-500 mb-6">Add your restaurant details to start receiving bookings.</p>
            <Link
              href="/dashboard/setup"
              className="px-6 py-3 bg-gray-900 text-white rounded-xl text-sm font-medium hover:bg-gray-700"
            >
              Create Venue Profile
            </Link>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">{venue.name}</h1>
                <p className="text-gray-500 mt-1">{venue.address}</p>
              </div>
              <Link
                href="/dashboard/setup"
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm hover:bg-gray-50"
              >
                Edit Venue
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-10">
              {[
                { label: "Total Reservations", value: venue.reservations.length },
                { label: "Pending", value: venue.reservations.filter(r => r.status === "PENDING").length },
                { label: "Confirmed", value: venue.reservations.filter(r => r.status === "CONFIRMED").length },
              ].map((stat) => (
                <div key={stat.label} className="bg-white rounded-2xl border p-6">
                  <p className="text-sm text-gray-500">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{stat.value}</p>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-2xl border">
              <div className="px-6 py-4 border-b">
                <h2 className="font-semibold text-gray-900">Reservations</h2>
              </div>
              {venue.reservations.length === 0 ? (
                <div className="px-6 py-12 text-center text-gray-400 text-sm">
                  No reservations yet
                </div>
              ) : (
                <div className="divide-y">
                  {venue.reservations.map((r) => (
                    <div key={r.id} className="px-6 py-4 flex items-center justify-between">
                      <div>
                        <p className="font-medium text-gray-900">{r.user.name}</p>
                        <p className="text-sm text-gray-500">
                          {new Date(r.date).toLocaleDateString()} at {r.time} · {r.guests} guests
                        </p>
                        {r.note && <p className="text-xs text-gray-400 mt-1">{r.note}</p>}
                      </div>
                      <ReservationActions id={r.id} status={r.status} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </main>
  );
}

function ReservationActions({ id, status }: { id: string; status: string }) {
  const statusColors: Record<string, string> = {
    PENDING: "bg-yellow-50 text-yellow-700 border-yellow-200",
    CONFIRMED: "bg-green-50 text-green-700 border-green-200",
    CANCELLED: "bg-red-50 text-red-700 border-red-200",
  };

  return (
    <span className={`text-xs px-3 py-1 rounded-full border font-medium ${statusColors[status]}`}>
      {status}
    </span>
  );
}
