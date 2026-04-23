import { db } from "@/lib/db";
import { notFound } from "next/navigation";
import Link from "next/link";
import BookingForm from "./BookingForm";

export default async function VenuePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const venue = await db.venue.findUnique({ where: { id } });

  if (!venue) notFound();

  return (
    <main className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b px-6 py-4">
        <Link href="/venues" className="text-sm text-gray-500 hover:text-gray-900">
          ← Back to venues
        </Link>
      </nav>

      <div className="max-w-3xl mx-auto px-6 py-12">
        <div className="h-56 bg-gray-100 rounded-2xl flex items-center justify-center text-6xl mb-8">
          🍽️
        </div>

        <div className="bg-white rounded-2xl border p-8 mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{venue.name}</h1>
          {venue.description && (
            <p className="text-gray-500 mb-6">{venue.description}</p>
          )}
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gray-400">Address</span>
              <p className="font-medium text-gray-900">{venue.address}</p>
            </div>
            <div>
              <span className="text-gray-400">Phone</span>
              <p className="font-medium text-gray-900">{venue.phone}</p>
            </div>
            <div>
              <span className="text-gray-400">Hours</span>
              <p className="font-medium text-gray-900">
                {venue.openTime} – {venue.closeTime}
              </p>
            </div>
            <div>
              <span className="text-gray-400">Tables available</span>
              <p className="font-medium text-gray-900">{venue.totalTables}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border p-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Reserve a table</h2>
          <BookingForm venueId={venue.id} />
        </div>
      </div>
    </main>
  );
}
