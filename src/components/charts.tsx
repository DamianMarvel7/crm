"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatRupiah } from "@/lib/utils";

export function RevenueChart({ data }: { data: Array<{ month: string; omzet: number; leads: number }> }) {
  return (
    <div className="h-[280px] w-full">
      <ResponsiveContainer>
        <AreaChart data={data} margin={{ left: 0, right: 8, top: 12, bottom: 0 }}>
          <defs>
            <linearGradient id="revenue" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#2563eb" stopOpacity={0.28} />
              <stop offset="100%" stopColor="#2563eb" stopOpacity={0.03} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="#d8deef" strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#657083", fontSize: 12 }} />
          <YAxis axisLine={false} tickLine={false} tick={{ fill: "#657083", fontSize: 12 }} tickFormatter={(value) => `${Number(value) / 1000000}Jt`} />
          <Tooltip
            formatter={(value) => formatRupiah(Number(value))}
            contentStyle={{ borderRadius: 12, border: "1px solid #d8deef", boxShadow: "0 10px 30px rgba(37,99,235,.12)" }}
          />
          <Area type="monotone" dataKey="omzet" stroke="#2563eb" strokeWidth={3} fill="url(#revenue)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function LeadsChart({ data }: { data: Array<{ month: string; omzet: number; leads: number }> }) {
  return (
    <div className="h-[280px] w-full">
      <ResponsiveContainer>
        <BarChart data={data} margin={{ left: 0, right: 8, top: 12, bottom: 0 }}>
          <CartesianGrid stroke="#d8deef" strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#657083", fontSize: 12 }} />
          <YAxis axisLine={false} tickLine={false} tick={{ fill: "#657083", fontSize: 12 }} />
          <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #d8deef" }} />
          <Bar dataKey="leads" radius={[6, 6, 0, 0]} fill="#2563eb" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
