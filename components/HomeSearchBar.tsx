"use client";

import { useRouter } from "@/i18n/navigation";
import { Search } from "lucide-react";

export default function HomeSearchBar() {
  const router = useRouter();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const q = (new FormData(e.currentTarget).get("q") as string).trim();
    if (q) router.push(`/parts?q=${encodeURIComponent(q)}`);
    else router.push("/parts");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-8 bg-white p-2 rounded-lg border shadow-sm flex items-center max-w-lg"
    >
      <Search className="ml-3 text-zinc-400 shrink-0" size={20} />
      <input
        name="q"
        type="search"
        className="flex-1 px-4 py-3 outline-none text-zinc-700 text-sm"
        placeholder="Search car parts, brand, model..."
      />
      <button
        type="submit"
        className="bg-primary hover:bg-primary-hover text-white px-8 py-3 rounded-md font-bold text-sm transition-colors cursor-pointer"
      >
        Search
      </button>
    </form>
  );
}
