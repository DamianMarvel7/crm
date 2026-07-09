import { notFound } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { Badge, Button, Card, PageHeader, statusTone } from "@/components/ui";
import { customers, notesHistory, purchaseHistory } from "@/lib/mock-data";
import { formatRupiah } from "@/lib/utils";
import { CalendarClock, MapPin, MessageCircle, RefreshCw, ShoppingBag, UserRound } from "lucide-react";

export default function CustomerDetailPage({ params }: { params: { id: string } }) {
  const customer = customers.find((item) => item.id === params.id) ?? customers[0];
  if (!customer) notFound();

  return (
    <AppShell>
      <PageHeader title="Detail Customer" description="Profil lengkap customer, riwayat catatan, follow-up, dan transaksi untuk kebutuhan sales.">
        <Button>
          <RefreshCw className="h-4 w-4" />
          Update Status
        </Button>
      </PageHeader>

      <div className="grid gap-6 xl:grid-cols-[360px_1fr]">
        <div className="space-y-6">
          <Card>
            <div className="flex items-center gap-4">
              <div className="grid h-16 w-16 place-items-center rounded-2xl bg-primary text-2xl font-black text-white">
                {customer.name.split(" ").map((part) => part[0]).slice(0, 2).join("")}
              </div>
              <div>
                <h2 className="text-xl font-black">{customer.name}</h2>
                <p className="text-sm font-semibold text-muted">{customer.business}</p>
              </div>
            </div>
            <div className="mt-5 space-y-3 text-sm">
              <div className="flex items-center gap-2 text-muted">
                <MessageCircle className="h-4 w-4 text-primary" />
                {customer.phone}
              </div>
              <div className="flex items-center gap-2 text-muted">
                <MapPin className="h-4 w-4 text-primary" />
                {customer.city}
              </div>
              <div className="flex items-center gap-2 text-muted">
                <UserRound className="h-4 w-4 text-primary" />
                PIC {customer.pic}
              </div>
              <div className="pt-2">
                <Badge tone={statusTone(customer.status)}>{customer.status}</Badge>
              </div>
            </div>
          </Card>

          <Card>
            <h3 className="mb-4 text-lg font-black">Informasi Kontak</h3>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between gap-3">
                <dt className="text-muted">Sumber Lead</dt>
                <dd className="font-bold">{customer.source}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted">Last Follow Up</dt>
                <dd className="font-bold">{customer.lastFollowUp}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted">Next Follow Up</dt>
                <dd className="font-bold text-primary">{customer.nextFollowUp}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted">Nilai Deal</dt>
                <dd className="font-bold">{formatRupiah(customer.revenue)}</dd>
              </div>
            </dl>
          </Card>
        </div>

        <div className="grid gap-6">
          <Card>
            <h3 className="mb-4 text-lg font-black">Catatan Terbaru</h3>
            <p className="rounded-lg bg-surface-soft p-4 text-sm leading-6 text-muted">{customer.note}</p>
          </Card>

          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <h3 className="mb-4 flex items-center gap-2 text-lg font-black">
                <PenIcon />
                Riwayat Catatan
              </h3>
              <div className="space-y-4">
                {notesHistory.map((note) => (
                  <div key={note.date} className="border-l-2 border-primary-soft pl-4">
                    <p className="text-sm font-black">{note.date}</p>
                    <p className="mt-1 text-sm leading-6 text-muted">{note.text}</p>
                    <p className="mt-1 text-xs font-bold text-primary">{note.by}</p>
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <h3 className="mb-4 flex items-center gap-2 text-lg font-black">
                <CalendarClock className="h-5 w-5 text-primary" />
                Riwayat Follow-up
              </h3>
              <div className="space-y-3">
                {["WhatsApp reminder dikirim", "Demo online dijadwalkan", "Proposal harga dikirim"].map((item, index) => (
                  <div key={item} className="rounded-lg border border-border bg-white p-3">
                    <p className="text-sm font-bold">{item}</p>
                    <p className="text-xs text-muted">{9 - index} Jul 2026</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <Card>
            <h3 className="mb-4 flex items-center gap-2 text-lg font-black">
              <ShoppingBag className="h-5 w-5 text-primary" />
              Riwayat Pembelian
            </h3>
            <div className="overflow-hidden rounded-lg border border-border">
              <table className="w-full text-left text-sm">
                <thead className="bg-surface-soft text-xs uppercase text-muted">
                  <tr>
                    <th className="px-4 py-3">Produk</th>
                    <th className="px-4 py-3">Tanggal</th>
                    <th className="px-4 py-3 text-right">Nominal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {purchaseHistory.map((purchase) => (
                    <tr key={purchase.item}>
                      <td className="px-4 py-3 font-bold">{purchase.item}</td>
                      <td className="px-4 py-3 text-muted">{purchase.date}</td>
                      <td className="px-4 py-3 text-right font-bold">{formatRupiah(purchase.amount)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}

function PenIcon() {
  return <span className="grid h-5 w-5 place-items-center rounded bg-primary-soft text-xs font-black text-primary">N</span>;
}
