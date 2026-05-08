"use client";

import { useState } from "react";
import { makeOffer } from "@/actions/offer";

interface OfferFormProps {
  partId: string;
  isLoggedIn: boolean;
  askingPrice: number;
}

export default function OfferForm({
  partId,
  isLoggedIn,
  askingPrice,
}: OfferFormProps) {
  const [amount, setAmount] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "rejected" | "error"
  >("idle");
  const [message, setMessage] = useState("");

  if (!isLoggedIn) {
    return (
      <p className="text-sm text-zinc-500 italic text-center py-2">
        Sign in to make an offer on this part.
      </p>
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!amount || !phone) return;
    setStatus("loading");
    try {
      const result = await makeOffer(partId, Number(amount), phone);
      if (result.rejected) {
        setStatus("rejected");
        setMessage(
          "Your offer is below the minimum acceptable price. Please offer more.",
        );
      } else if (result.alreadyExists) {
        setStatus("error");
        setMessage("You already have a pending offer on this part.");
      } else {
        setStatus("success");
        setMessage("Offer sent successfully! The seller will review it.");
        setAmount("");
        setPhone("");
      }
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <div className="text-center py-4 space-y-3">
        <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
          <svg
            className="w-6 h-6 text-primary"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <p className="font-semibold text-zinc-800">Offer Sent!</p>
        <p className="text-sm text-zinc-500">{message}</p>
        <button
          onClick={() => {
            setStatus("idle");
            setMessage("");
          }}
          className="text-xs text-primary underline"
        >
          Make another offer
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      {/* Minimum acceptable price */}
      <div className="flex items-center justify-between text-sm">
        <span className="text-zinc-500">Minimum acceptable price</span>
        <span className="font-bold text-primary">
          {askingPrice.toLocaleString()} TND
        </span>
      </div>

      <div>
        <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wide mb-1.5">
          Your offer
        </label>
        <div className="flex items-center border border-zinc-200 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-primary/30 focus-within:border-primary">
          <span className="px-3 py-2.5 bg-zinc-50 border-r border-zinc-200 text-zinc-500 font-semibold text-sm">
            TND
          </span>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            min={1}
            required
            placeholder={String(askingPrice)}
            className="flex-1 px-3 py-2.5 text-sm outline-none text-black"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wide mb-1.5">
          Your WhatsApp number
        </label>
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
          placeholder="+216..."
          className="w-full border border-zinc-200 text-black rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none"
        />
      </div>

      <p className="text-xs text-zinc-400">
        Offers below the minimum price will be rejected.
      </p>

      {message && (
        <p
          className={`text-sm font-medium ${status === "rejected" || status === "error" ? "text-red-600" : "text-primary"}`}
        >
          {message}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full bg-primary text-white py-2.5 rounded-lg font-bold text-sm hover:bg-primary-hover transition-colors cursor-pointer disabled:opacity-60"
      >
        {status === "loading" ? "Submitting..." : "Submit Offer"}
      </button>
    </form>
  );
}
