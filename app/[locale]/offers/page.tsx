import { redirect } from "@/i18n/navigation";
import { auth } from "@/lib/auth";
import connectDB from "@/lib/db";
import Offer from "@/models/Offer";
import { Link } from "@/i18n/navigation";

interface OfferDoc {
  _id: string;
  partTitle: string;
  amount: number;
  status: "pending" | "accepted" | "rejected";
  createdAt: string;
}

async function getUserOffers(email: string): Promise<OfferDoc[]> {
  await connectDB();
  const offers = await Offer.find({ buyerEmail: email })
    .sort({ createdAt: -1 })
    .lean();
  return JSON.parse(JSON.stringify(offers));
}

export default async function OffersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const session = await auth();
  if (!session) redirect({ href: "/", locale });

  const offers = await getUserOffers(session!.user!.email!);

  const counts = {
    all: offers.length,
    pending: offers.filter((o) => o.status === "pending").length,
    accepted: offers.filter((o) => o.status === "accepted").length,
    rejected: offers.filter((o) => o.status === "rejected").length,
  };

  const statusBadge: Record<string, string> = {
    pending: "bg-amber-100 text-amber-700",
    accepted: "bg-accent/10 text-primary",
    rejected: "bg-red-100 text-red-600",
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-6 py-10">
        <h1 className="text-2xl font-extrabold text-zinc-900 mb-2">
          My Offers
        </h1>
        <p className="text-sm text-zinc-500 mb-8">
          Track the status of all your submitted offers.
        </p>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total", value: counts.all, color: "text-zinc-800" },
            {
              label: "Pending",
              value: counts.pending,
              color: "text-amber-600",
            },
            {
              label: "Accepted",
              value: counts.accepted,
              color: "text-primary",
            },
            {
              label: "Rejected",
              value: counts.rejected,
              color: "text-red-500",
            },
          ].map(({ label, value, color }) => (
            <div
              key={label}
              className="bg-white border border-zinc-200 rounded-xl p-4 text-center"
            >
              <p className={`text-2xl font-extrabold ${color}`}>{value}</p>
              <p className="text-xs text-zinc-500 mt-1 font-medium">{label}</p>
            </div>
          ))}
        </div>

        {/* Offers list */}
        {offers.length === 0 ? (
          <div className="bg-white border border-zinc-200 rounded-xl py-20 text-center">
            <p className="text-zinc-400 mb-4">
              You haven&apos;t made any offers yet.
            </p>
            <Link
              href="/parts"
              className="inline-flex items-center gap-1 text-sm font-bold text-primary hover:underline cursor-pointer"
            >
              Browse parts →
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {offers.map((offer) => (
              <div
                key={offer._id}
                className="bg-white border border-zinc-200 rounded-xl p-5 flex items-center justify-between gap-4"
              >
                <div className="min-w-0">
                  <p className="font-semibold text-zinc-900 truncate">
                    {offer.partTitle}
                  </p>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    {new Date(offer.createdAt).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                </div>

                <div className="flex items-center gap-4 shrink-0">
                  <span className="text-primary font-extrabold text-lg whitespace-nowrap">
                    {offer.amount.toLocaleString()} TND
                  </span>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold ${statusBadge[offer.status]}`}
                  >
                    {offer.status.charAt(0).toUpperCase() +
                      offer.status.slice(1)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Accepted offer notice */}
        {counts.accepted > 0 && (
          <div className="mt-6 bg-accent/5 border border-primary/20 rounded-xl p-4 text-sm text-primary font-medium">
            You have accepted offers! The seller will contact you via WhatsApp.
          </div>
        )}
      </div>
    </div>
  );
}
