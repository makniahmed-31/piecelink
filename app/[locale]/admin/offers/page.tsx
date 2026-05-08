import connectDB from "@/lib/db";
import Offer from "@/models/Offer";
import OfferActions from "@/components/admin/OfferActions";
import { Link } from "@/i18n/navigation";

interface OfferDoc {
  _id: string;
  partTitle: string;
  buyerName: string;
  buyerEmail: string;
  buyerPhone: string;
  amount: number;
  status: "pending" | "accepted" | "rejected";
  createdAt: string;
}

async function getAllOffers(status?: string): Promise<OfferDoc[]> {
  await connectDB();
  const query = status && status !== "all" ? { status } : {};
  const offers = await Offer.find(query).sort({ createdAt: -1 }).lean();
  return JSON.parse(JSON.stringify(offers));
}

async function getCounts() {
  await connectDB();
  const [all, pending, accepted, rejected] = await Promise.all([
    Offer.countDocuments(),
    Offer.countDocuments({ status: "pending" }),
    Offer.countDocuments({ status: "accepted" }),
    Offer.countDocuments({ status: "rejected" }),
  ]);
  return { all, pending, accepted, rejected };
}

export default async function AdminOffersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const sp = await searchParams;
  const activeTab = sp.status ?? "all";

  const [offers, counts] = await Promise.all([
    getAllOffers(activeTab),
    getCounts(),
  ]);

  const tabs = [
    { key: "all", label: "All", count: counts.all },
    { key: "pending", label: "Pending", count: counts.pending },
    { key: "accepted", label: "Accepted", count: counts.accepted },
    { key: "rejected", label: "Rejected", count: counts.rejected },
  ];

  const statusBadge: Record<string, string> = {
    pending: "bg-amber-100 text-amber-700",
    accepted: "bg-accent/10 text-primary",
    rejected: "bg-zinc-100 text-zinc-500",
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-zinc-900 mb-6">Offers Received</h1>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-zinc-200 mb-6">
        {tabs.map(({ key, label, count }) => (
          <Link
            key={key}
            href={
              key === "all" ? "/admin/offers" : `/admin/offers?status=${key}`
            }
            className={`px-4 py-2.5 text-sm font-semibold rounded-t-lg transition-colors border-b-2 -mb-px ${
              activeTab === key
                ? "border-primary text-primary"
                : "border-transparent text-zinc-500 hover:text-zinc-800"
            }`}
          >
            {label}{" "}
            <span
              className={`ml-1 px-1.5 py-0.5 rounded-full text-xs ${
                activeTab === key
                  ? "bg-accent/10 text-primary"
                  : "bg-zinc-100 text-zinc-500"
              }`}
            >
              {count}
            </span>
          </Link>
        ))}
      </div>

      {offers.length === 0 ? (
        <div className="bg-white border border-zinc-200 rounded-xl p-12 text-center text-zinc-400">
          No offers found.
        </div>
      ) : (
        <>
          {/* Mobile cards */}
          <div className="md:hidden space-y-3">
            {offers.map((offer) => (
              <div key={offer._id} className="bg-white border border-zinc-200 rounded-xl p-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <p className="font-semibold text-zinc-900 text-sm leading-snug">{offer.partTitle}</p>
                  <span className={`shrink-0 px-2.5 py-1 rounded-full text-xs font-bold ${statusBadge[offer.status]}`}>
                    {offer.status.charAt(0).toUpperCase() + offer.status.slice(1)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div>
                    <p className="font-medium text-zinc-800">{offer.buyerName}</p>
                    <p className="text-xs text-zinc-400">{offer.buyerPhone}</p>
                  </div>
                  <p className="font-extrabold text-zinc-900">{offer.amount.toLocaleString()} TND</p>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-xs text-zinc-400">
                    {new Date(offer.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                  </p>
                  <OfferActions offerId={offer._id} status={offer.status} />
                </div>
              </div>
            ))}
          </div>

          {/* Desktop table */}
          <div className="hidden md:block bg-white border border-zinc-200 rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-zinc-50 border-b border-zinc-200">
                <tr className="text-left text-zinc-500 text-xs uppercase tracking-wider">
                  <th className="px-5 py-3">Part</th>
                  <th className="px-5 py-3">Buyer</th>
                  <th className="px-5 py-3">Offer Price</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3">Date</th>
                  <th className="px-5 py-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {offers.map((offer) => (
                  <tr key={offer._id} className="hover:bg-zinc-50 transition-colors">
                    <td className="px-5 py-4">
                      <div className="font-semibold text-zinc-900 max-w-40 truncate">{offer.partTitle}</div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="font-medium text-zinc-800">{offer.buyerName}</div>
                      <div className="text-xs text-zinc-400 mt-0.5">{offer.buyerPhone}</div>
                    </td>
                    <td className="px-5 py-4 font-extrabold text-zinc-900">
                      {offer.amount.toLocaleString()} TND
                    </td>
                    <td className="px-5 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${statusBadge[offer.status]}`}>
                        {offer.status.charAt(0).toUpperCase() + offer.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-zinc-400 text-xs">
                      {new Date(offer.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                    </td>
                    <td className="px-5 py-4">
                      <OfferActions offerId={offer._id} status={offer.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
