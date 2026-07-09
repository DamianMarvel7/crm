import { AppShell } from "@/components/app-shell";
import { LeadsChart, RevenueChart } from "@/components/charts";
import { Badge, Button, Card, PageHeader } from "@/components/ui";
import { performance, revenueData } from "@/lib/mock-data";
import { formatRupiah } from "@/lib/utils";
import { Download, FileSpreadsheet } from "lucide-react";

export default function ReportsPage() {
  return (
    <AppShell>
      <PageHeader title="Laporan" description="Ringkasan performa penjualan dan metrik utama bisnis Anda.">
        <Button variant="secondary">
          <Download className="h-4 w-4" />
          Download PDF
        </Button>
        <Button variant="secondary">
          <FileSpreadsheet className="h-4 w-4" />
          Export Excel
        </Button>
      </PageHeader>

      <div className="grid gap-4 md:grid-cols-4">
        {[
          ["Conversion Rate", "24,8%", "+2,1%"],
          ["Closing Count", "38", "+8 deal"],
          ["Revenue Summary", "Rp 1,25 M", "+15,3%"],
          ["Lead Bulanan", "842", "+5,2%"],
        ].map(([label, value, change]) => (
          <Card key={label}>
            <p className="text-xs font-extrabold uppercase tracking-wide text-muted">{label}</p>
            <p className="mt-3 text-2xl font-black">{value}</p>
            <p className="mt-1 text-xs font-bold text-success">{change} vs bulan lalu</p>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Card>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-black">Monthly Leads Chart</h2>
            <Badge>Lead masuk</Badge>
          </div>
          <LeadsChart data={revenueData} />
        </Card>
        <Card>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-black">Revenue Summary</h2>
            <Badge>Omzet</Badge>
          </div>
          <RevenueChart data={revenueData} />
        </Card>
      </div>

      <Card>
        <h2 className="mb-4 text-lg font-black">Performa Sales/Admin</h2>
        <div className="overflow-x-auto">
          <table className="min-w-[760px] w-full text-left text-sm">
            <thead className="bg-surface-soft text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="px-4 py-4">Nama</th>
                <th className="px-4 py-4">Total Lead</th>
                <th className="px-4 py-4">Closing</th>
                <th className="px-4 py-4">Conversion Rate</th>
                <th className="px-4 py-4 text-right">Omzet</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {performance.map((person) => (
                <tr key={person.name} className="transition hover:bg-surface-soft">
                  <td className="px-4 py-4 font-black">{person.name}</td>
                  <td className="px-4 py-4">{person.leads}</td>
                  <td className="px-4 py-4">{person.closing}</td>
                  <td className="px-4 py-4">
                    <Badge>{person.conversion}</Badge>
                  </td>
                  <td className="px-4 py-4 text-right font-bold">{formatRupiah(person.revenue)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </AppShell>
  );
}
