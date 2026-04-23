import { db } from "@/lib/db";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import VenueForm from "./VenueForm";

export default async function VenueSetupPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const venue = await db.venue.findUnique({ where: { ownerId: user.id } });

  return (
    <main className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b px-6 py-4">
        <a href="/dashboard" className="text-sm text-gray-500 hover:text-gray-900">
          ← Back to dashboard
        </a>
      </nav>
      <div className="max-w-2xl mx-auto px-6 py-12">
        <h1 className="text-2xl font-bold text-gray-900 mb-8">
          {venue ? "Edit Venue" : "Create Venue Profile"}
        </h1>
        <div className="bg-white rounded-2xl border p-8">
          <VenueForm existing={venue} />
        </div>
      </div>
    </main>
  );
}
