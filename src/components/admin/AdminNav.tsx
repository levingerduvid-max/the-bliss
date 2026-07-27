"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  CalendarDays,
  Trophy,
  Mic2,
  Images,
  LayoutGrid,
  Quote,
  Users,
  Handshake,
  Mail,
  ShieldCheck,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { logout } from "@/app/admin/login/actions";
import type { Role } from "@/lib/supabase/types";

const editorLinks = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/events", label: "Events", icon: CalendarDays },
  { href: "/admin/competitions", label: "Competitions", icon: Trophy },
  { href: "/admin/podcast", label: "Podcast", icon: Mic2 },
  { href: "/admin/gallery", label: "Gallery", icon: Images },
  { href: "/admin/services", label: "Services", icon: LayoutGrid },
];

const ownerLinks = [
  { href: "/admin/testimonials", label: "Testimonials", icon: Quote },
  { href: "/admin/staff", label: "Staff", icon: Users },
  { href: "/admin/sponsors", label: "Sponsors", icon: Handshake },
  { href: "/admin/newsletter", label: "Newsletter", icon: Mail },
  { href: "/admin/team", label: "Admin Team", icon: ShieldCheck },
];

export function AdminNav({ role, email }: { role: Role; email: string }) {
  const pathname = usePathname();

  function isActive(href: string, exact?: boolean) {
    if (exact) return pathname === href;
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <aside className="flex h-screen w-64 flex-shrink-0 flex-col border-r border-line bg-charcoal">
      <div className="border-b border-line px-6 py-6">
        <Link href="/admin" className="font-display text-lg tracking-wide text-white">
          THE <span className="text-gradient">BLISS</span>
        </Link>
        <p className="mt-1 text-xs text-white/40">Admin Dashboard</p>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {editorLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "focus-ring flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
              isActive(link.href, link.exact)
                ? "bg-blue/10 text-blue"
                : "text-white/70 hover:bg-white/5 hover:text-white"
            )}
          >
            <link.icon size={17} />
            {link.label}
          </Link>
        ))}

        {role === "owner" && (
          <>
            <p className="mb-1 mt-6 px-3 text-xs font-semibold uppercase tracking-widest text-white/30">
              Owner Only
            </p>
            {ownerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "focus-ring flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  isActive(link.href)
                    ? "bg-purple/10 text-purple"
                    : "text-white/70 hover:bg-white/5 hover:text-white"
                )}
              >
                <link.icon size={17} />
                {link.label}
              </Link>
            ))}
          </>
        )}
      </nav>

      <div className="border-t border-line px-4 py-4">
        <p className="truncate px-2 text-xs text-white/40">{email}</p>
        <p className="mb-3 px-2 text-xs font-semibold uppercase tracking-wider text-white/30">
          {role}
        </p>
        <form action={logout}>
          <button
            type="submit"
            className="focus-ring flex w-full items-center gap-2 rounded-lg px-2 py-2 text-sm text-white/60 transition-colors hover:bg-white/5 hover:text-white"
          >
            <LogOut size={16} /> Log Out
          </button>
        </form>
      </div>
    </aside>
  );
}
