"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PartImageGalleryProps {
  images: string[];
  title: string;
}

export default function PartImageGallery({
  images,
  title,
}: PartImageGalleryProps) {
  const [current, setCurrent] = useState(0);

  if (images.length === 0) {
    return (
      <div className="h-72 bg-zinc-100 rounded-xl flex items-center justify-center text-zinc-300">
        <svg
          className="w-16 h-16"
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
    );
  }

  const prev = () => setCurrent((i) => Math.max(0, i - 1));
  const next = () => setCurrent((i) => Math.min(images.length - 1, i + 1));

  return (
    <div>
      {/* Main image */}
      <div className="relative h-72 bg-zinc-50 rounded-xl overflow-hidden border border-zinc-100">
        <Image
          src={images[current]}
          alt={title}
          fill
          className="object-contain p-6"
          priority
        />
      </div>

      {/* Thumbnails row with arrows */}
      {images.length > 1 && (
        <div className="flex items-center gap-2 mt-3">
          <button
            onClick={prev}
            disabled={current === 0}
            className="w-7 h-7 flex items-center justify-center rounded-full border border-zinc-200 text-zinc-500 hover:border-zinc-400 disabled:opacity-30 disabled:cursor-not-allowed shrink-0 transition-colors cursor-pointer"
          >
            <ChevronLeft size={14} />
          </button>

          <div className="flex gap-2 flex-1 overflow-x-auto no-scrollbar">
            {images.map((img, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`relative w-14 h-14 rounded-lg overflow-hidden border-2 shrink-0 transition-colors ${
                  i === current
                    ? "border-primary"
                    : "border-zinc-200 hover:border-zinc-400"
                }`}
              >
                <Image src={img} alt="" fill className="object-cover" />
              </button>
            ))}
          </div>

          <button
            onClick={next}
            disabled={current === images.length - 1}
            className="w-7 h-7 flex items-center justify-center rounded-full border border-zinc-200 text-zinc-500 hover:border-zinc-400 disabled:opacity-30 disabled:cursor-not-allowed shrink-0 transition-colors cursor-pointer"
          >
            <ChevronRight size={14} />
          </button>
        </div>
      )}
    </div>
  );
}
