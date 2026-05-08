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
      className="mt-8 w-full max-w-lg flex flex-col sm:flex-row gap-2 sm:gap-0 sm:bg-white sm:border sm:shadow-sm sm:rounded-lg sm:p-2 sm:items-center"
    >
      <div className="flex items-center flex-1 bg-white border sm:border-0 rounded-lg sm:rounded-none px-3 sm:px-0">
        <Search className="sm:ml-3 text-zinc-400 shrink-0" size={20} />
        <input
          name="q"
          type="search"
          className="flex-1 px-3 py-3 outline-none text-zinc-700 text-sm min-w-0"
          placeholder="Search car parts, brand, model..."
        />
      </div>
      <button
        type="submit"
        className="bg-primary hover:bg-primary-hover text-white px-6 py-3 rounded-lg sm:rounded-md font-bold text-sm transition-colors cursor-pointer whitespace-nowrap"
      >
        Search
      </button>
    </form>
  );
}
