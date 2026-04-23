import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b px-6 py-4 flex items-center justify-between">
        <h1 className="text-xl font-bold text-gray-900">TableBook</h1>
        <div className="flex gap-3">
          <Link
            href="/login"
            className="px-4 py-2 text-sm text-gray-700 hover:text-gray-900"
          >
            Log in
          </Link>
          <Link
            href="/register"
            className="px-4 py-2 text-sm bg-gray-900 text-white rounded-lg hover:bg-gray-700"
          >
            Sign up
          </Link>
        </div>
      </nav>

      <section className="max-w-4xl mx-auto px-6 py-24 text-center">
        <h2 className="text-5xl font-bold text-gray-900 mb-6">
          Book a table at your favourite spot
        </h2>
        <p className="text-xl text-gray-500 mb-10">
          Discover restaurants and pubs near you and reserve a table in seconds.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/venues"
            className="px-6 py-3 bg-gray-900 text-white rounded-xl text-sm font-medium hover:bg-gray-700"
          >
            Browse Venues
          </Link>
          <Link
            href="/register?role=venue"
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl text-sm font-medium hover:bg-gray-50"
          >
            List Your Venue
          </Link>
        </div>
      </section>
    </main>
  );
}
