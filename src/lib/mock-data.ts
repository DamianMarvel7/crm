import type { LucideIcon } from "lucide-react";

export type LeadStatus =
  | "Lead Baru"
  | "Sudah Dihubungi"
  | "Tertarik"
  | "Negosiasi"
  | "Closing"
  | "Batal";

export type Customer = {
  id: string;
  name: string;
  phone: string;
  status: LeadStatus;
  source: "Instagram" | "WhatsApp" | "Website" | "Referral" | "TikTok";
  pic: "Admin 1" | "Admin 2" | "Sales A" | "Sales B";
  lastFollowUp: string;
  nextFollowUp: string;
  note: string;
  city: string;
  business: string;
  revenue: number;
  priority: "Tinggi" | "Sedang" | "Rendah";
};

export const customers: Customer[] = [
  {
    id: "andi-pratama",
    name: "Andi Pratama",
    phone: "0812-3456-7890",
    status: "Negosiasi",
    source: "Instagram",
    pic: "Sales A",
    lastFollowUp: "9 Jul 2026",
    nextFollowUp: "Hari ini, 14:00",
    note: "Tertarik paket CRM untuk 5 admin toko.",
    city: "Bandung",
    business: "Fashion retail",
    revenue: 18500000,
    priority: "Tinggi",
  },
  {
    id: "siti-rahma",
    name: "Siti Rahma",
    phone: "0821-7788-1122",
    status: "Tertarik",
    source: "WhatsApp",
    pic: "Admin 1",
    lastFollowUp: "8 Jul 2026",
    nextFollowUp: "Hari ini, 16:30",
    note: "Minta demo fitur reminder dan broadcast.",
    city: "Jakarta",
    business: "Klinik kecantikan",
    revenue: 9500000,
    priority: "Tinggi",
  },
  {
    id: "budi-santoso",
    name: "Budi Santoso",
    phone: "0857-4421-9900",
    status: "Lead Baru",
    source: "Website",
    pic: "Admin 2",
    lastFollowUp: "Belum pernah",
    nextFollowUp: "Hari ini, 10:30",
    note: "Isi form konsultasi dari landing page.",
    city: "Surabaya",
    business: "Distributor makanan",
    revenue: 0,
    priority: "Sedang",
  },
  {
    id: "rina-wijaya",
    name: "Rina Wijaya",
    phone: "0813-9012-3377",
    status: "Closing",
    source: "Referral",
    pic: "Sales B",
    lastFollowUp: "7 Jul 2026",
    nextFollowUp: "15 Jul 2026",
    note: "Sudah bayar DP implementasi.",
    city: "Yogyakarta",
    business: "Bimbingan belajar",
    revenue: 24000000,
    priority: "Rendah",
  },
  {
    id: "dewi-lestari",
    name: "Dewi Lestari",
    phone: "0895-6677-8811",
    status: "Sudah Dihubungi",
    source: "TikTok",
    pic: "Admin 1",
    lastFollowUp: "9 Jul 2026",
    nextFollowUp: "Besok, 09:00",
    note: "Owner ingin bandingkan paket bulanan.",
    city: "Semarang",
    business: "Katering rumahan",
    revenue: 0,
    priority: "Sedang",
  },
  {
    id: "fajar-hidayat",
    name: "Fajar Hidayat",
    phone: "0878-3344-5566",
    status: "Batal",
    source: "Instagram",
    pic: "Sales A",
    lastFollowUp: "6 Jul 2026",
    nextFollowUp: "-",
    note: "Belum punya budget software bulan ini.",
    city: "Bekasi",
    business: "Bengkel motor",
    revenue: 0,
    priority: "Rendah",
  },
  {
    id: "maya-putri",
    name: "Maya Putri",
    phone: "0822-1119-0088",
    status: "Negosiasi",
    source: "WhatsApp",
    pic: "Sales B",
    lastFollowUp: "8 Jul 2026",
    nextFollowUp: "Hari ini, 13:00",
    note: "Butuh approval suami untuk paket tahunan.",
    city: "Tangerang",
    business: "Salon muslimah",
    revenue: 12500000,
    priority: "Tinggi",
  },
  {
    id: "agung-nugroho",
    name: "Agung Nugroho",
    phone: "0819-5543-2100",
    status: "Tertarik",
    source: "Referral",
    pic: "Admin 2",
    lastFollowUp: "7 Jul 2026",
    nextFollowUp: "10 Jul 2026",
    note: "Minta invoice penawaran untuk koperasi.",
    city: "Malang",
    business: "Koperasi",
    revenue: 0,
    priority: "Sedang",
  },
];

export const activities = [
  "Sales A menambahkan catatan untuk Andi Pratama",
  "Rina Wijaya berubah status menjadi Closing",
  "Admin 1 menjadwalkan follow-up Siti Rahma",
  "Lead baru masuk dari Website: Budi Santoso",
  "Sales B mengirim penawaran ke Maya Putri",
];

export const revenueData = [
  { month: "Jan", omzet: 92000000, leads: 92 },
  { month: "Feb", omzet: 125000000, leads: 118 },
  { month: "Mar", omzet: 108000000, leads: 106 },
  { month: "Apr", omzet: 164000000, leads: 139 },
  { month: "Mei", omzet: 149000000, leads: 132 },
  { month: "Jun", omzet: 212000000, leads: 168 },
  { month: "Jul", omzet: 185000000, leads: 145 },
];

export const performance = [
  { name: "Admin 1", leads: 156, closing: 31, revenue: 168000000, conversion: "19.9%" },
  { name: "Admin 2", leads: 134, closing: 24, revenue: 121000000, conversion: "17.9%" },
  { name: "Sales A", leads: 188, closing: 46, revenue: 246000000, conversion: "24.5%" },
  { name: "Sales B", leads: 171, closing: 38, revenue: 204000000, conversion: "22.2%" },
];

export const notesHistory = [
  { date: "9 Jul 2026", text: "Customer minta diskon implementasi dan jadwal demo kedua.", by: "Sales A" },
  { date: "8 Jul 2026", text: "Sudah dikirim proposal paket Growth via WhatsApp.", by: "Sales A" },
  { date: "6 Jul 2026", text: "Kebutuhan utama: reminder follow-up otomatis dan laporan omzet.", by: "Admin 1" },
];

export const purchaseHistory = [
  { item: "Paket Setup CRM", date: "7 Jul 2026", amount: 3500000 },
  { item: "Training Admin", date: "8 Jul 2026", amount: 1500000 },
];

export const pipelineStatuses: LeadStatus[] = [
  "Lead Baru",
  "Sudah Dihubungi",
  "Tertarik",
  "Negosiasi",
  "Closing",
  "Batal",
];

export type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
};
