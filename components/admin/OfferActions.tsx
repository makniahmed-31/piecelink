"use client";

import { useState } from "react";
import { acceptOffer, rejectOffer } from "@/actions/offer";

export default function OfferActions({
  offerId,
  status,
}: {
  offerId: string;
  status: string;
}) {
  const [loading, setLoading] = useState<"accept" | "reject" | null>(null);
  const [done, setDone] = useState(status);

  if (done !== "pending") {
    return (
      <span
        className={`px-3 py-1 rounded-full text-xs font-medium ${
          done === "accepted"
            ? "bg-green-100 text-green-800"
            : "bg-red-100 text-red-800"
        }`}
      >
        {done === "accepted" ? "Accepted" : "Rejected"}
      </span>
    );
  }

  async function handleAccept() {
    setLoading("accept");
    const result = await acceptOffer(offerId);
    if (result.waUrl) window.open(result.waUrl, "_blank");
    setDone("accepted");
    setLoading(null);
  }

  async function handleReject() {
    setLoading("reject");
    await rejectOffer(offerId);
    setDone("rejected");
    setLoading(null);
  }

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={handleAccept}
        disabled={!!loading}
        className="px-3 py-1.5 bg-primary text-white rounded-lg text-xs font-bold cursor-pointer hover:bg-primary-hover disabled:opacity-50 transition-colors cursor-pointer"
      >
        {loading === "accept" ? "…" : "Accept"}
      </button>
      <button
        onClick={handleReject}
        disabled={!!loading}
        className="px-3 py-1.5 border border-accent text-accent rounded-lg text-xs font-bold cursor-pointer hover:bg-accent-hover hover:text-white disabled:opacity-50 transition-colors cursor-pointer"
      >
        {loading === "reject" ? "…" : "Reject"}
      </button>
    </div>
  );
}
