import { cn } from "@/lib/utils";

export function Card({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <section className={cn("glass-card rounded-xl p-5 shadow-card", className)}>{children}</section>;
}

export function Badge({ children, tone = "blue" }: { children: React.ReactNode; tone?: "blue" | "green" | "amber" | "red" | "gray" }) {
  const tones = {
    blue: "bg-primary-soft text-primary-dark",
    green: "bg-emerald-50 text-emerald-700",
    amber: "bg-amber-50 text-amber-700",
    red: "bg-red-50 text-red-700",
    gray: "bg-slate-100 text-slate-600",
  };

  return <span className={cn("inline-flex rounded-full px-2.5 py-1 text-xs font-semibold", tones[tone])}>{children}</span>;
}

export function PageHeader({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{title}</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted sm:text-base">{description}</p>
      </div>
      {children ? <div className="flex shrink-0 gap-2">{children}</div> : null}
    </div>
  );
}

export function Button({
  children,
  variant = "primary",
  className,
}: {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
}) {
  const variants = {
    primary: "bg-primary text-white hover:bg-primary-dark",
    secondary: "border border-border bg-white text-ink hover:bg-surface-soft",
    ghost: "text-muted hover:bg-surface-soft hover:text-primary",
  };

  return (
    <button className={cn("inline-flex h-10 items-center justify-center gap-2 rounded-lg px-4 text-sm font-bold transition", variants[variant], className)}>
      {children}
    </button>
  );
}

export function statusTone(status: string): "blue" | "green" | "amber" | "red" | "gray" {
  if (status === "Closing") return "green";
  if (status === "Negosiasi" || status === "Tertarik") return "amber";
  if (status === "Batal") return "red";
  if (status === "Sudah Dihubungi") return "gray";
  return "blue";
}
