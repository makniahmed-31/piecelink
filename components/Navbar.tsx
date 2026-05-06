"use client";

import { useState, useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { signOut } from "next-auth/react";
import type { Session } from "next-auth";
import { Search } from "lucide-react";
import Image from "next/image";

interface NavbarProps {
  session: Session | null;
  locale: string;
}

interface SearchResult {
  _id: string;
  title: string;
  carBrand: string;
  carModel: string;
  year: number;
  askingPrice: number;
  images: string[];
}

export default function Navbar({ session, locale }: NavbarProps) {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const router = useRouter();

  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Debounced fetch — setState only inside timer callback, never synchronously
  useEffect(() => {
    const delay = query.length < 2 ? 0 : 300;
    const timer = setTimeout(async () => {
      if (query.length < 2) {
        setResults([]);
        setOpen(false);
        return;
      }
      try {
        const res = await fetch(
          `/api/parts/search?q=${encodeURIComponent(query)}`,
        );
        const data: SearchResult[] = await res.json();
        setResults(data);
        setOpen(data.length > 0);
      } catch {
        setOpen(false);
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [query]);

  // Close on outside click
  useEffect(() => {
    function handler(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (query.trim()) {
      setOpen(false);
      router.push(`/parts?q=${encodeURIComponent(query.trim())}`);
    } else {
      router.push("/parts");
    }
  }

  function switchLocale(newLocale: string) {
    router.replace(pathname, { locale: newLocale });
  }

  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-white border-b sticky top-0 z-50 shadow-sm">
      <div className="flex items-center gap-8">
        <Link
          href="/"
          className="font-bold text-xl tracking-tight text-primary"
        >
          ☘ CarParts
        </Link>

        {/* Search with dropdown */}
        <div ref={containerRef} className="hidden lg:block relative w-80">
          <form onSubmit={handleSubmit} className="flex relative">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none"
              size={16}
            />
            <input
              name="q"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => results.length > 0 && setOpen(true)}
              placeholder="Search car parts..."
              className="w-full bg-zinc-100 border-none text-black rounded-md py-2 pl-10 pr-4 text-sm focus:ring-1 focus:ring-primary outline-none"
              autoComplete="off"
            />
          </form>

          {/* Dropdown */}
          {open && (
            <div className="absolute top-full left-0 right-0 mt-1.5 bg-white border border-zinc-200 rounded-xl shadow-xl z-50 overflow-hidden">
              {results.map((part) => (
                <Link
                  key={part._id}
                  href={`/parts/${part._id}`}
                  onClick={() => {
                    setOpen(false);
                    setQuery("");
                  }}
                  className="flex items-center gap-3 px-4 py-3 hover:bg-zinc-50 transition-colors cursor-pointer border-b border-zinc-100 last:border-0"
                >
                  <div className="relative w-10 h-10 bg-zinc-100 rounded-lg overflow-hidden shrink-0">
                    {part.images[0] && (
                      <Image
                        src={part.images[0]}
                        alt=""
                        fill
                        className="object-cover"
                      />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm text-zinc-900 truncate">
                      {part.title}
                    </p>
                    <p className="text-xs text-zinc-400">
                      {part.carBrand} {part.carModel} · {part.year}
                    </p>
                  </div>
                  <span className="text-sm font-bold text-primary shrink-0">
                    {part.askingPrice.toLocaleString()} TND
                  </span>
                </Link>
              ))}
              <button
                onClick={() => {
                  setOpen(false);
                  router.push(`/parts?q=${encodeURIComponent(query.trim())}`);
                }}
                className="w-full px-4 py-2.5 text-xs font-bold text-primary hover:bg-zinc-50 text-center transition-colors cursor-pointer border-t border-zinc-100"
              >
                View all results for &quot;{query}&quot; →
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden md:flex items-center gap-6 text-sm font-semibold text-zinc-600">
          <Link
            href="/parts"
            className="hover:text-primary transition-colors cursor-pointer cursor-pointer"
          >
            {t("parts")}
          </Link>
          {session && (
            <Link
              href="/offers"
              className="hover:text-primary transition-colors cursor-pointer cursor-pointer"
            >
              {t("myOffers")}
            </Link>
          )}
          {session?.user?.role === "admin" && (
            <Link
              href="/admin"
              className="hover:text-primary transition-colors cursor-pointer cursor-pointer"
            >
              {t("admin")}
            </Link>
          )}
        </div>

        <div className="flex items-center gap-0.5 text-xs border border-zinc-200 rounded overflow-hidden">
          <button
            onClick={() => switchLocale("fr")}
            className={`px-2.5 py-1.5 transition-colors font-medium ${
              locale === "fr"
                ? "bg-primary text-white"
                : "text-zinc-600 hover:bg-zinc-100"
            }`}
          >
            FR
          </button>
          <button
            onClick={() => switchLocale("ar")}
            className={`px-2.5 py-1.5 transition-colors font-medium ${
              locale === "ar"
                ? "bg-primary text-white"
                : "text-zinc-600 hover:bg-zinc-100"
            }`}
          >
            AR
          </button>
        </div>

        {session ? (
          <div className="flex items-center gap-3">
            {session.user?.image && (
              <img
                src={session.user.image}
                alt={session.user.name ?? ""}
                className="w-8 h-8 rounded-full ring-2 ring-primary/20"
              />
            )}
            <button
              onClick={() => signOut()}
              className="text-sm text-zinc-600 hover:text-red-600 font-semibold transition-colors cursor-pointer cursor-pointer"
            >
              {t("signOut")}
            </button>
          </div>
        ) : (
          <Link
            href="/auth/signin"
            className="px-5 py-2 bg-accent text-white rounded-md text-sm font-bold hover:bg-accent-hover transition-colors cursor-pointer"
          >
            {t("signIn")}
          </Link>
        )}
      </div>
    </nav>
  );
}
