"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { Badge, Button, statusTone } from "@/components/ui";
import { customers, pipelineStatuses } from "@/lib/mock-data";

export function CustomerTable() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("Semua");

  const filtered = useMemo(() => {
    return customers.filter((customer) => {
      const matchQuery = [customer.name, customer.phone, customer.source, customer.pic].join(" ").toLowerCase().includes(query.toLowerCase());
      const matchStatus = status === "Semua" || customer.status === status;
      return matchQuery && matchStatus;
    });
  }, [query, status]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="h-11 w-full rounded-lg border border-border bg-white pl-9 pr-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
            placeholder="Cari nama, WhatsApp, sumber lead..."
          />
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            className="h-11 rounded-lg border border-border bg-white px-3 text-sm font-bold text-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          >
            <option>Semua</option>
            {pipelineStatuses.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
          <Button>Tambah Customer</Button>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-border bg-white">
        <div className="overflow-x-auto">
          <table className="min-w-[900px] w-full text-left text-sm">
            <thead className="bg-surface-soft text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="px-4 py-4">Nama</th>
                <th className="px-4 py-4">Nomor WhatsApp</th>
                <th className="px-4 py-4">Status</th>
                <th className="px-4 py-4">Sumber Lead</th>
                <th className="px-4 py-4">Sales PIC</th>
                <th className="px-4 py-4">Last Follow Up</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((customer) => (
                <tr key={customer.id} className="transition hover:bg-surface-soft">
                  <td className="px-4 py-4">
                    <Link href={`/customers/${customer.id}`} className="font-extrabold text-primary hover:underline">
                      {customer.name}
                    </Link>
                    <p className="text-xs text-muted">{customer.business}</p>
                  </td>
                  <td className="px-4 py-4 font-semibold">{customer.phone}</td>
                  <td className="px-4 py-4">
                    <Badge tone={statusTone(customer.status)}>{customer.status}</Badge>
                  </td>
                  <td className="px-4 py-4">{customer.source}</td>
                  <td className="px-4 py-4">{customer.pic}</td>
                  <td className="px-4 py-4 text-muted">{customer.lastFollowUp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <p className="text-sm font-semibold text-muted">{filtered.length} customer ditampilkan</p>
    </div>
  );
}
