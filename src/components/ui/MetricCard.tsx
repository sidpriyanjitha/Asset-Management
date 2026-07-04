import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

export function MetricCard({ label, value, icon, accent = "teal" }: { label: string; value: ReactNode; icon?: ReactNode; accent?: "teal" | "orange" | "rose" | "blue" }) {
  const accentClass = {
    teal: "from-teal-500/16 to-emerald-500/5 text-teal-700 dark:text-teal-200",
    orange: "from-orange-500/18 to-amber-500/5 text-orange-700 dark:text-orange-200",
    rose: "from-rose-500/16 to-pink-500/5 text-rose-700 dark:text-rose-200",
    blue: "from-sky-500/16 to-cyan-500/5 text-sky-700 dark:text-sky-200",
  }[accent];

  return (
    <div className={cn("rounded-lg border border-white/60 bg-gradient-to-br p-4 shadow-panel backdrop-blur dark:border-white/10 dark:bg-white/5", accentClass)}>
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">{label}</p>
        {icon ? <div className="rounded-lg bg-white/70 p-2 dark:bg-white/10">{icon}</div> : null}
      </div>
      <div className="mt-3 text-2xl font-bold text-slate-950 dark:text-white">{value}</div>
    </div>
  );
}
