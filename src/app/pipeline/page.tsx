import { AppShell } from "@/components/app-shell";
import { Badge, Card, PageHeader, statusTone } from "@/components/ui";
import { customers, pipelineStatuses } from "@/lib/mock-data";
import { CalendarClock, MessageCircle } from "lucide-react";

export default function PipelinePage() {
  return (
    <AppShell>
      <PageHeader title="Pipeline Lead" description="Lihat posisi setiap prospek dari lead baru sampai closing dalam board yang mudah dipantau." />

      <div className="overflow-x-auto pb-3 scrollbar-thin">
        <div className="grid min-w-[1120px] grid-cols-6 gap-4">
          {pipelineStatuses.map((status) => {
            const leads = customers.filter((customer) => customer.status === status);
            return (
              <section key={status} className="rounded-xl border border-border bg-surface-soft p-3">
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="text-sm font-black text-ink">{status}</h2>
                  <Badge tone={statusTone(status)}>{leads.length}</Badge>
                </div>
                <div className="space-y-3">
                  {leads.length ? (
                    leads.map((lead) => (
                      <Card key={lead.id} className="p-4 shadow-subtle">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-extrabold text-ink">{lead.name}</h3>
                            <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-muted">
                              <MessageCircle className="h-3.5 w-3.5" />
                              {lead.phone}
                            </p>
                          </div>
                          <Badge tone={statusTone(lead.status)}>{lead.status}</Badge>
                        </div>
                        <p className="mt-3 text-sm leading-5 text-muted">{lead.note}</p>
                        <div className="mt-4 flex items-center gap-2 rounded-lg bg-surface-soft px-3 py-2 text-xs font-bold text-primary-dark">
                          <CalendarClock className="h-4 w-4" />
                          {lead.nextFollowUp}
                        </div>
                      </Card>
                    ))
                  ) : (
                    <div className="rounded-lg border border-dashed border-border bg-white/70 p-4 text-sm font-semibold text-muted">Belum ada lead</div>
                  )}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
