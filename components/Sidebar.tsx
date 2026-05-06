"use client";

import { useState } from "react";
import { Link } from "@/i18n/navigation";
import {
  LayoutDashboard,
  Package,
  MessageSquare,
  Tag,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { clsx } from "clsx";

export function Sidebar({ session }: { session: any }) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/parts", label: "My Listings", icon: Package },
    { href: "/admin/offers", label: "Offers Received", icon: MessageSquare },
    { href: "/admin/brands", label: "Brands & Models", icon: Tag },
  ];

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-zinc-900 text-white rounded-md"
      >
        <Menu size={20} />
      </button>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={clsx(
          "fixed inset-y-0 left-0 z-40 w-56 bg-zinc-900 text-zinc-100 flex flex-col shrink-0 transition-transform lg:translate-x-0 lg:static lg:inset-auto",
          isOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="p-5 border-b border-zinc-700 flex justify-between items-center">
          <div>
            <div className="font-bold text-accent text-lg">☘ CarParts</div>
            <div className="text-xs text-zinc-400 mt-0.5">Admin Panel</div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="lg:hidden text-zinc-400"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 p-3 space-y-0.5 pt-4">
          {navItems.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setIsOpen(false)} // Close on click
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-zinc-300 hover:bg-zinc-800 hover:text-white transition-colors cursor-pointer cursor-pointer"
            >
              <Icon size={16} className="shrink-0" />
              {label}
            </Link>
          ))}
        </nav>

        <div className="p-3 border-t border-zinc-700">
          {session?.user?.image && (
            <div className="flex items-center gap-3 px-3 py-2 mb-1">
              <img
                src={session.user.image}
                alt=""
                className="w-7 h-7 rounded-full"
              />
              <span className="text-xs text-zinc-400 truncate">
                {session?.user?.name}
              </span>
            </div>
          )}
          <Link
            href="/"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-zinc-400 hover:bg-zinc-800 hover:text-white transition-colors cursor-pointer cursor-pointer"
          >
            <LogOut size={16} className="shrink-0" />
            Back to site
          </Link>
        </div>
      </aside>
    </>
  );
}
