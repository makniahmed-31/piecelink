import { redirect } from "@/i18n/navigation";
import { auth } from "@/lib/auth";
import { Link } from "@/i18n/navigation";
import {
  LayoutDashboard,
  Package,
  MessageSquare,
  Tag,
  LogOut,
} from "lucide-react";
import { Sidebar } from "@/components/Sidebar";

export default async function AdminLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const session = await auth();
  if (!session || session.user?.role !== "admin") {
    redirect({ href: "/", locale });
  }

  const navItems = [
    { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/parts", label: "My Listings", icon: Package },
    { href: "/admin/offers", label: "Offers Received", icon: MessageSquare },
    { href: "/admin/brands", label: "Brands & Models", icon: Tag },
  ];

  return (
    <div className="flex min-h-[calc(100vh-65px)]">
      {/* Sidebar */}
      <Sidebar session={session} />

      {/* Main content */}
      <div className="flex-1 bg-zinc-50 overflow-auto">
        <div className="p-8">{children}</div>
      </div>
    </div>
  );
}
