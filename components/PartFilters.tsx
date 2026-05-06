"use client";

import { useRouter, usePathname } from "@/i18n/navigation";
import { useSearchParams } from "next/navigation";
import { useCallback, useState, useEffect } from "react";

interface Brand {
  _id: string;
  name: string;
  models: string[];
}

interface PartFiltersProps {
  brands: Brand[];
}

const CATEGORIES = [
  "Engine",
  "Transmission",
  "Brakes",
  "Suspension",
  "Electrical",
  "Lighting",
  "Body",
  "Cooling",
  "Exhaust",
  "Fuel System",
  "Steering",
  "AC",
];

export default function PartFilters({ brands }: PartFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [brand, setBrand] = useState(searchParams.get("brand") ?? "");
  const [modelVal, setModelVal] = useState(searchParams.get("model") ?? "");
  const [type, setType] = useState(searchParams.get("type") ?? "");
  const [category, setCategory] = useState(searchParams.get("category") ?? "");
  const [condition, setCondition] = useState(
    searchParams.get("condition") ?? "",
  );
  const [yearFrom, setYearFrom] = useState(searchParams.get("yearFrom") ?? "");
  const [yearTo, setYearTo] = useState(searchParams.get("yearTo") ?? "");
  const [priceMin, setPriceMin] = useState(searchParams.get("priceMin") ?? "");
  const [priceMax, setPriceMax] = useState(searchParams.get("priceMax") ?? "");

  const selectedBrand = brands.find((b) => b.name === brand);

  const apply = useCallback(() => {
    const params = new URLSearchParams();
    if (brand) params.set("brand", brand);
    if (modelVal) params.set("model", modelVal);
    if (type) params.set("type", type);
    if (category) params.set("category", category);
    if (condition) params.set("condition", condition);
    if (yearFrom) params.set("yearFrom", yearFrom);
    if (yearTo) params.set("yearTo", yearTo);
    if (priceMin) params.set("priceMin", priceMin);
    if (priceMax) params.set("priceMax", priceMax);
    params.set("page", "1");
    router.push(`${pathname}?${params.toString()}`);
  }, [
    brand,
    modelVal,
    type,
    category,
    condition,
    yearFrom,
    yearTo,
    priceMin,
    priceMax,
    pathname,
    router,
  ]);

  function reset() {
    setBrand("");
    setModelVal("");
    setType("");
    setCategory("");
    setCondition("");
    setYearFrom("");
    setYearTo("");
    setPriceMin("");
    setPriceMax("");
    router.push(pathname);
  }

  useEffect(() => {
    setModelVal("");
  }, [brand]);

  const selectClass =
    "w-full border border-zinc-200 rounded-lg px-3 py-2 text-sm text-zinc-700 focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none bg-white";
  const inputClass =
    "w-full border border-zinc-200 rounded-lg px-3 py-2 text-sm text-zinc-700 focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none";
  const labelClass =
    "block text-xs font-semibold text-zinc-500 uppercase tracking-wide mb-1.5";

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <span className="font-bold text-zinc-800">Filters</span>
        <button
          onClick={reset}
          className="text-xs text-primary font-semibold hover:underline cursor-pointer"
        >
          Clear all
        </button>
      </div>

      <div>
        <label className={labelClass}>Brand</label>
        <select
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          className={selectClass}
        >
          <option value="">Select brand</option>
          {brands.map((b) => (
            <option key={b._id} value={b.name}>
              {b.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelClass}>Model</label>
        <select
          value={modelVal}
          onChange={(e) => setModelVal(e.target.value)}
          disabled={!selectedBrand}
          className={selectClass + " disabled:opacity-40"}
        >
          <option value="">Select model</option>
          {selectedBrand?.models.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelClass}>Part Type</label>
        <div className="space-y-2">
          {[
            { value: "electrical", label: "Electrical" },
            { value: "mechanical", label: "Mechanical" },
          ].map(({ value, label }) => (
            <label
              key={value}
              className="flex items-center gap-2 cursor-pointer"
            >
              <input
                type="radio"
                name="type"
                value={value}
                checked={type === value}
                onChange={() => setType(value === type ? "" : value)}
                className="accent-primary"
              />
              <span className="text-sm text-zinc-700">{label}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className={labelClass}>Category</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className={selectClass}
        >
          <option value="">Select category</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelClass}>Condition</label>
        <select
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
          className={selectClass}
        >
          <option value="">Select condition</option>
          <option value="new">New</option>
          <option value="used">Used</option>
          <option value="refurbished">Refurbished</option>
        </select>
      </div>

      <div>
        <label className={labelClass}>Year</label>
        <div className="flex gap-2">
          <input
            type="number"
            value={yearFrom}
            onChange={(e) => setYearFrom(e.target.value)}
            placeholder="Min year"
            className={inputClass}
          />
          <input
            type="number"
            value={yearTo}
            onChange={(e) => setYearTo(e.target.value)}
            placeholder="Max year"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label className={labelClass}>Price Range (TND)</label>
        <div className="flex gap-2">
          <input
            type="number"
            value={priceMin}
            onChange={(e) => setPriceMin(e.target.value)}
            placeholder="$ Min"
            className={inputClass}
          />
          <input
            type="number"
            value={priceMax}
            onChange={(e) => setPriceMax(e.target.value)}
            placeholder="$ Max"
            className={inputClass}
          />
        </div>
      </div>

      <button
        onClick={apply}
        className="w-full bg-accent text-white py-2.5 rounded-lg text-sm font-bold hover:bg-accent-hover transition-colors cursor-pointer"
      >
        Apply Filters
      </button>
    </div>
  );
}
