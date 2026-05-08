"use client";

import { Link } from "@/i18n/navigation";
import Image from "next/image";

interface Part {
  _id: string;
  title: string;
  carBrand: string;
  carModel: string;
  year: number;
  type: string;
  condition: string;
  askingPrice: number;
  images: string[];
  status: string;
}

export default function PartCard({ part, brandLogo }: { part: Part; brandLogo?: string }) {
  const conditionLabel: Record<string, string> = {
    new: "New",
    used: "Used",
    refurbished: "Refurbished",
  };

  return (
    <div className="bg-white border border-zinc-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow group cursor-pointer">
      <div className="relative h-44 bg-zinc-100 overflow-hidden">
        {part.images[0] ? (
          <Image
            src={part.images[0]}
            alt={part.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="flex items-center justify-center h-full text-zinc-300">
            <svg
              className="w-12 h-12"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>
        )}
      </div>

      <div className="p-3">
        <div className="flex items-center gap-2 mb-1">
          {brandLogo && (
            <div className="relative w-5 h-5 shrink-0">
              <Image src={brandLogo} alt={part.carBrand} fill className="object-contain" />
            </div>
          )}
          <h3 className="font-bold text-zinc-800 truncate">{part.title}</h3>
        </div>
        <p className="text-xs text-zinc-400 mb-2">
          {part.carBrand} {part.carModel} {part.year}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-primary font-bold">
            {part.askingPrice.toLocaleString()} TND
          </span>
          <Link
            href={`/parts/${part._id}`}
            className="text-xs bg-accent text-white px-3 py-1.5 rounded-md hover:bg-accent-hover transition-colors cursor-pointer font-semibold"
          >
            View →
          </Link>
        </div>
      </div>
    </div>
  );
}
