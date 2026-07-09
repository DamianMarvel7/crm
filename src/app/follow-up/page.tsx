import { AppShell } from "@/components/app-shell";
import { Badge, Button, Card, PageHeader, statusTone } from "@/components/ui";
import { customers } from "@/lib/mock-data";
import { MessageCircle, PenLine, RefreshCw } from "lucide-react";

export default function FollowUpPage() {
  const today = customers.filter((customer) => customer.nextFollowUp.includes("Hari ini"));

  return (
    <AppShell>
      <PageHeader title="Reminder Follow Up" description="Daftar customer yang perlu dihubungi hari ini, lengkap dengan aksi cepat untuk admin dan sales." />
      <div className="grid gap-4">
        {today.map((customer) => (
          <Card key={customer.id} className="p-5">
            <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <h2 className="text-lg font-black">{customer.name}</h2>
                  <Badge tone={statusTone(customer.status)}>{customer.status}</Badge>
                  <Badge tone={customer.priority === "Tinggi" ? "red" : "amber"}>{customer.priority}</Badge>
                </div>
                <p className="text-sm font-semibold text-muted">{customer.phone} • {customer.business} • PIC {customer.pic}</p>
                <p className="mt-2 text-sm leading-6 text-muted">{customer.note}</p>
                <p className="mt-2 text-sm font-extrabold text-primary">{customer.nextFollowUp}</p>
              </div>
              <div className="flex flex-col gap-2 sm:flex-row">
                <Button>
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </Button>
                <Button variant="secondary">
                  <RefreshCw className="h-4 w-4" />
                  Update Status
                </Button>
                <Button variant="secondary">
                  <PenLine className="h-4 w-4" />
                  Tambah Catatan
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </AppShell>
  );
}
