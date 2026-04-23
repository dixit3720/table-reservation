import { db } from "@/lib/db";
import Link from "next/link";

export default async function VenuesPage() {
  const venues = await db.venue.findMany({
    include: { owner: { select: { name: true } } },
    orderBy: { createdAt: "desc" },
  });

  return (
    <main className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-gray-900">
          TableBook
        </Link>
        <div className="flex gap-3">
          <Link href="/my-bookings" className="px-4 py-2 text-sm text-gray-700 hover:text-gray-900">
            My Bookings
          </Link>
          <Link href="/login" className="px-4 py-2 text-sm text-gray-700 hover:text-gray-900">
            Log in
          </Link>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Browse Venues</h1>
        <p className="text-gray-500 mb-8">Find and book a table at the best spots near you</p>

        {venues.length === 0 ? (
          <div className="text-center py-24 text-gray-400">
            No venues listed yet. Be the first to{" "}
            <Link href="/register?role=venue" className="text-gray-900 underline">
              add yours
            </Link>
            .
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {venues.map((venue) => (
              <Link
                key={venue.id}
                href={`/venues/${venue.id}`}
                className="bg-white rounded-2xl border hover:shadow-md transition-shadow overflow-hidden"
              >
                <div className="h-40 bg-gray-100 flex items-center justify-center text-gray-300 text-4xl">
                  🍽️
                </div>
                <div className="p-5">
                  <h2 className="font-semibold text-gray-900 text-lg">{venue.name}</h2>
                  <p className="text-sm text-gray-500 mt-1 line-clamp-2">{venue.description}</p>
                  <p className="text-xs text-gray-400 mt-3">{venue.address}</p>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                      {venue.totalTables} tables
                    </span>
                    <span className="text-xs text-gray-400">
                      {venue.openTime} – {venue.closeTime}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
