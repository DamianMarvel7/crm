"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  CalendarClock,
  ChartNoAxesColumnIncreasing,
  LayoutDashboard,
  Menu,
  Plus,
  Search,
  Settings,
  Target,
  UsersRound,
  X,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/customers", label: "Database Customer", icon: UsersRound },
  { href: "/pipeline", label: "Pipeline Lead", icon: Target },
  { href: "/follow-up", label: "Reminder Follow Up", icon: CalendarClock },
  { href: "/reports", label: "Laporan", icon: ChartNoAxesColumnIncreasing },
];

function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <aside className="flex h-full w-[260px] flex-col border-r border-border bg-background px-3 py-6">
      <div className="mb-8 flex items-center gap-3 px-3">
        <div className="grid h-9 w-9 place-items-center rounded-lg bg-primary text-lg font-black text-white">M</div>
        <div>
          <div className="text-xl font-extrabold text-primary">MitraCRM</div>
          <div className="text-xs font-semibold text-muted">CRM Indonesia</div>
        </div>
      </div>
      <Link
        href="/customers"
        onClick={onNavigate}
        className="mb-6 inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary text-sm font-bold text-white shadow-subtle transition hover:bg-primary-dark"
      >
        <Plus className="h-4 w-4" />
        Tambah Kontak
      </Link>
      <nav className="flex flex-1 flex-col gap-1">
        {nav.map((item) => {
          const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-bold text-muted transition hover:bg-surface-soft hover:text-primary",
                active && "border-l-4 border-primary bg-primary-soft text-primary-dark"
              )}
            >
              <Icon className="h-5 w-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="mt-5 border-t border-border pt-4">
        <button className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-bold text-muted transition hover:bg-surface-soft hover:text-primary">
          <Settings className="h-5 w-5" />
          Pengaturan
        </button>
      </div>
    </aside>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <div className="fixed inset-y-0 left-0 z-40 hidden md:block">
        <Sidebar />
      </div>
      {open ? (
        <div className="fixed inset-0 z-50 bg-ink/30 md:hidden" onClick={() => setOpen(false)}>
          <div className="h-full w-[280px]" onClick={(event) => event.stopPropagation()}>
            <Sidebar onNavigate={() => setOpen(false)} />
          </div>
        </div>
      ) : null}
      <header className="fixed right-0 top-0 z-30 flex h-16 w-full items-center justify-between border-b border-border bg-background/95 px-4 shadow-sm backdrop-blur md:w-[calc(100%-260px)] md:px-6">
        <div className="flex items-center gap-3">
          <button className="rounded-lg p-2 text-muted md:hidden" onClick={() => setOpen(true)} aria-label="Buka menu">
            <Menu className="h-5 w-5" />
          </button>
          <Link href="/" className="text-lg font-extrabold text-primary md:hidden">
            MitraCRM
          </Link>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative hidden sm:block">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              className="h-10 w-64 rounded-full border border-border bg-white pl-9 pr-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
              placeholder="Cari customer, lead..."
            />
          </div>
          <button className="relative rounded-lg p-2 text-muted transition hover:bg-surface-soft hover:text-primary" aria-label="Notifikasi">
            <Bell className="h-5 w-5" />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-danger" />
          </button>
          <div className="grid h-9 w-9 place-items-center rounded-full border border-border bg-primary-soft text-sm font-black text-primary">DM</div>
        </div>
      </header>
      <main className="mx-auto flex min-h-screen max-w-[1440px] flex-col gap-7 px-4 pb-12 pt-24 md:ml-[260px] md:px-6">
        {children}
      </main>
      <button className="fixed bottom-4 right-4 z-50 rounded-full bg-white p-2 text-muted shadow-card md:hidden" onClick={() => setOpen(false)} aria-label="Tutup menu">
        <X className="hidden h-5 w-5" />
      </button>
    </div>
  );
}
