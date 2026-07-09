import { AppShell } from "@/components/app-shell";
import { Card, PageHeader } from "@/components/ui";
import { CustomerTable } from "./customer-table";

export default function CustomersPage() {
  return (
    <AppShell>
      <PageHeader title="Database Customer" description="Kelola kontak, sumber lead, status prospek, dan PIC sales dari satu tabel yang mudah dicari." />
      <Card>
        <CustomerTable />
      </Card>
    </AppShell>
  );
}
