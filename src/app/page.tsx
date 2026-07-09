import { AppShell } from "@/components/app-shell";
import { Badge, Button, Card, PageHeader, statusTone } from "@/components/ui";
import { RevenueChart } from "@/components/charts";
import { activities, customers, revenueData } from "@/lib/mock-data";
import { formatRupiah } from "@/lib/utils";
import { ArrowUpRight, CalendarClock, CircleDollarSign, MessageCircle, Plus, Sparkles, TrendingUp, UsersRound } from "lucide-react";

export default function DashboardPage() {
  const totalOmzet = customers.reduce((sum, item) => sum + item.revenue, 0);
  const followUpsToday = customers.filter((customer) => customer.nextFollowUp.includes("Hari ini"));

  const stats = [
    { label: "Total Leads", value: "842", change: "+5,2%", icon: Sparkles },
    { label: "Customer Baru", value: "64", change: "+12", icon: UsersRound },
    { label: "Follow Up Hari Ini", value: String(followUpsToday.length), change: "prioritas", icon: CalendarClock },
    { label: "Closing Bulan Ini", value: "38", change: "+8,4%", icon: TrendingUp },
    { label: "Total Omzet", value: formatRupiah(totalOmzet + 185000000), change: "+15,3%", icon: CircleDollarSign },
  ];

  return (
    <AppShell>
      <PageHeader title="Dashboard" description="Pantau lead, customer, follow-up, dan omzet dalam satu tempat yang mudah dibaca.">
        <Button>
          <Plus className="h-4 w-4" />
          Tambah Customer
        </Button>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} className="relative overflow-hidden">
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-primary/5" />
              <div className="relative flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wide text-muted">{stat.label}</p>
                  <p className="mt-3 text-2xl font-black text-ink">{stat.value}</p>
                  <p className="mt-1 text-xs font-bold text-success">{stat.change} bulan ini</p>
                </div>
                <div className="rounded-lg bg-primary-soft p-2 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-extrabold">Grafik Omzet</h2>
              <p className="text-sm text-muted">Performa penjualan 7 bulan terakhir.</p>
            </div>
            <Badge>2026</Badge>
          </div>
          <RevenueChart data={revenueData} />
        </Card>

        <Card>
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-lg font-extrabold">Prioritas Follow Up</h2>
            <CalendarClock className="h-5 w-5 text-primary" />
          </div>
          <div className="space-y-3">
            {followUpsToday.map((customer) => (
              <div key={customer.id} className="rounded-lg border border-border bg-white p-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-extrabold text-ink">{customer.name}</p>
                    <p className="text-sm text-muted">{customer.nextFollowUp}</p>
                  </div>
                  <Badge tone={customer.priority === "Tinggi" ? "red" : "amber"}>{customer.priority}</Badge>
                </div>
                <p className="mt-2 line-clamp-2 text-sm text-muted">{customer.note}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="mb-4 text-lg font-extrabold">Aktivitas Terbaru</h2>
          <div className="space-y-3">
            {activities.map((activity) => (
              <div key={activity} className="flex items-center gap-3 rounded-lg bg-surface-soft p-3">
                <span className="h-2 w-2 rounded-full bg-primary" />
                <p className="text-sm font-semibold text-ink">{activity}</p>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <h2 className="mb-4 text-lg font-extrabold">Lead Terhangat</h2>
          <div className="space-y-3">
            {customers.slice(0, 4).map((customer) => (
              <div key={customer.id} className="flex items-center justify-between gap-3 rounded-lg border border-border bg-white p-3">
                <div>
                  <p className="font-extrabold">{customer.name}</p>
                  <p className="flex items-center gap-1 text-sm text-muted">
                    <MessageCircle className="h-3.5 w-3.5" />
                    {customer.phone}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge tone={statusTone(customer.status)}>{customer.status}</Badge>
                  <ArrowUpRight className="h-4 w-4 text-muted" />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
