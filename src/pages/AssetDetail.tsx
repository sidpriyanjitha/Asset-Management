import { Link, useParams } from "react-router-dom";
import { FileText, History, QrCode, Wrench } from "lucide-react";
import { toast } from "sonner";
import { Button } from "../components/ui/Button";
import { MetricCard } from "../components/ui/MetricCard";
import { useAppData } from "../context/AppContext";
import { currency } from "../lib/utils";
import { PageHeader } from "./Assets";

export default function AssetDetail() {
  const { id } = useParams();
  const { assets, employees, maintenanceRecords, assignments, updateAsset } = useAppData();
  const asset = assets.find((item) => item.id === id);
  if (!asset) return <PageHeader title="Asset not found" subtitle="The requested asset could not be located." />;
  const employee = employees.find((item) => item.id === asset.assignedEmployeeId);
  const tickets = maintenanceRecords.filter((item) => item.assetId === asset.id);
  const history = assignments.filter((item) => item.assetId === asset.id);

  return (
    <div className="space-y-5">
      <PageHeader title={`${asset.assetTag} · ${asset.assetName}`} subtitle={`${asset.brand} ${asset.model} in ${asset.location}.`} />
      <div className="grid gap-4 lg:grid-cols-[1fr_330px]">
        <section className="rounded-lg border border-white/70 bg-white/70 p-5 shadow-panel dark:border-white/10 dark:bg-white/5">
          <div className="grid gap-4 md:grid-cols-3">
            <MetricCard label="Status" value={asset.status} />
            <MetricCard label="Value" value={currency(asset.purchaseCost)} accent="blue" />
            <MetricCard label="Warranty ends" value={asset.warrantyEndDate} accent="orange" />
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {Object.entries({ Category: asset.category, Condition: asset.condition, Serial: asset.serialNumber, Supplier: asset.supplier, Department: asset.department, Building: `${asset.building}, floor ${asset.floor}` }).map(([label, value]) => (
              <div key={label} className="rounded-lg bg-slate-100/80 p-4 dark:bg-white/10"><p className="text-xs uppercase tracking-[0.18em] text-slate-500">{label}</p><p className="mt-1 font-bold">{value}</p></div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            <Button onClick={() => updateAsset({ ...asset, status: "In Maintenance" })}><Wrench className="h-4 w-4" />Mark maintenance</Button>
            <Button variant="secondary" onClick={() => toast.info("Document upload placeholder uses Supabase Storage in production")}><FileText className="h-4 w-4" />Upload document</Button>
            <Button variant="secondary" onClick={() => toast.success("Assignment receipt generated")}>Generate receipt</Button>
          </div>
        </section>
        <aside className="space-y-4">
          <div className="rounded-lg border border-white/70 bg-white/70 p-5 shadow-panel dark:border-white/10 dark:bg-white/5">
            <QrCode className="h-8 w-8" />
            <p className="mt-4 break-all rounded-lg bg-slate-100 p-3 font-mono text-xs dark:bg-white/10">{asset.qrCodeValue}</p>
            <p className="mt-2 font-mono text-sm">{asset.barcodeValue}</p>
          </div>
          <div className="rounded-lg border border-white/70 bg-white/70 p-5 shadow-panel dark:border-white/10 dark:bg-white/5">
            <h2 className="font-black">Assigned employee</h2>
            {employee ? <Link className="mt-3 block font-bold text-teal-700 dark:text-teal-300" to={`/employees/${employee.id}`}>{employee.fullName}<span className="block text-sm font-normal text-slate-500">{employee.jobTitle}</span></Link> : <p className="mt-3 text-sm text-slate-500">Available for check-out.</p>}
          </div>
        </aside>
      </div>
      <section className="grid gap-4 lg:grid-cols-2">
        <Timeline title="Maintenance history" icon={<Wrench className="h-4 w-4" />} items={tickets.map((item) => `${item.status}: ${item.issueTitle}`)} />
        <Timeline title="Assignment history" icon={<History className="h-4 w-4" />} items={history.map((item) => `${item.status}: ${item.assignedAt} to ${item.dueAt}`)} />
      </section>
    </div>
  );
}

function Timeline({ title, icon, items }: { title: string; icon: React.ReactNode; items: string[] }) {
  return <div className="rounded-lg border border-white/70 bg-white/70 p-5 shadow-panel dark:border-white/10 dark:bg-white/5"><h2 className="flex items-center gap-2 font-black">{icon}{title}</h2><div className="mt-4 space-y-2">{items.length ? items.map((item) => <div className="rounded-lg bg-slate-100 p-3 text-sm dark:bg-white/10" key={item}>{item}</div>) : <p className="text-sm text-slate-500">No records yet.</p>}</div></div>;
}
