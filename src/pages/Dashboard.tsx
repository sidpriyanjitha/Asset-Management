import { AlertTriangle, CalendarClock, DollarSign, Laptop, Package, ShieldAlert, Users, Wrench } from "lucide-react";
import { isBefore, addDays } from "date-fns";
import { useAppData } from "../context/AppContext";
import { currency } from "../lib/utils";
import { MetricCard } from "../components/ui/MetricCard";
import { CategoryChart, StatusChart, ValueTrend } from "../components/charts/DashboardCharts";

export default function Dashboard() {
  const { assets, inventoryItems, maintenanceRecords, notifications } = useAppData();
  const now = new Date();
  const totalValue = assets.reduce((sum, asset) => sum + asset.purchaseCost, 0);
  const expiringSoon = assets.filter((asset) => isBefore(new Date(asset.warrantyEndDate), addDays(now, 90)) && !isBefore(new Date(asset.warrantyEndDate), now)).length;

  return (
    <div className="space-y-6">
      <section className="rounded-lg border border-white/70 bg-white/65 p-5 shadow-panel backdrop-blur dark:border-white/10 dark:bg-white/5">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-teal-700 dark:text-teal-300">Executive dashboard</p>
            <h1 className="mt-2 text-3xl font-black tracking-tight">Asset intelligence for IT operations</h1>
            <p className="mt-2 max-w-3xl text-sm text-slate-600 dark:text-slate-300">Portfolio-grade control plane for lifecycle, maintenance, warranty, inventory, audit, and support workflows.</p>
          </div>
          <div className="rounded-lg bg-slate-950 px-4 py-3 text-white dark:bg-white dark:text-slate-950">
            <p className="text-xs uppercase tracking-[0.18em] opacity-70">Monthly maintenance</p>
            <p className="text-2xl font-black">{currency(maintenanceRecords.reduce((sum, item) => sum + item.cost, 0))}</p>
          </div>
        </div>
      </section>

      <section className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Total assets" value={assets.length} icon={<Laptop className="h-4 w-4" />} />
        <MetricCard label="Assigned" value={assets.filter((asset) => asset.status === "Assigned").length} icon={<Users className="h-4 w-4" />} accent="blue" />
        <MetricCard label="Maintenance" value={assets.filter((asset) => asset.status === "In Maintenance").length} icon={<Wrench className="h-4 w-4" />} accent="orange" />
        <MetricCard label="Total value" value={currency(totalValue)} icon={<DollarSign className="h-4 w-4" />} />
        <MetricCard label="Expired warranties" value={assets.filter((asset) => isBefore(new Date(asset.warrantyEndDate), now)).length} icon={<ShieldAlert className="h-4 w-4" />} accent="rose" />
        <MetricCard label="Expiring soon" value={expiringSoon} icon={<CalendarClock className="h-4 w-4" />} accent="orange" />
        <MetricCard label="Low stock" value={inventoryItems.filter((item) => item.quantity <= item.minimumStockLevel).length} icon={<Package className="h-4 w-4" />} accent="rose" />
        <MetricCard label="Alerts unread" value={notifications.filter((item) => !item.read).length} icon={<AlertTriangle className="h-4 w-4" />} accent="blue" />
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-lg border border-white/70 bg-white/70 p-5 shadow-panel backdrop-blur dark:border-white/10 dark:bg-white/5">
          <h2 className="font-black">Asset value trend</h2>
          <ValueTrend />
        </div>
        <div className="rounded-lg border border-white/70 bg-white/70 p-5 shadow-panel backdrop-blur dark:border-white/10 dark:bg-white/5">
          <h2 className="font-black">Status distribution</h2>
          <StatusChart assets={assets} />
        </div>
      </section>

      <section className="grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-lg border border-white/70 bg-white/70 p-5 shadow-panel backdrop-blur dark:border-white/10 dark:bg-white/5">
          <h2 className="font-black">Category mix</h2>
          <CategoryChart assets={assets} />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <Panel title="Recent activity" items={["AF-01008 assigned to Clinical Operations", "Battery replacement completed for AF-01013", "Warranty quote approved for Dell fleet", "Low stock alert raised for printer ink"]} />
          <Panel title="Upcoming maintenance" items={maintenanceRecords.slice(0, 4).map((record) => `${record.issueTitle} due ${record.dueDate}`)} />
        </div>
      </section>
    </div>
  );
}

function Panel({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-lg border border-white/70 bg-white/70 p-5 shadow-panel backdrop-blur dark:border-white/10 dark:bg-white/5">
      <h2 className="font-black">{title}</h2>
      <div className="mt-4 space-y-3">
        {items.map((item) => <div key={item} className="rounded-lg bg-slate-100/80 p-3 text-sm dark:bg-white/10">{item}</div>)}
      </div>
    </div>
  );
}
