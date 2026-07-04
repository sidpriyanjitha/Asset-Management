import { type ColumnDef } from "@tanstack/react-table";
import { Download, Plus, QrCode, Search, Upload } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { AssetForm, type AssetFormValues } from "../components/forms/AssetForm";
import { DataGrid } from "../components/tables/DataGrid";
import { Button } from "../components/ui/Button";
import { useAppData } from "../context/AppContext";
import { csvExport, currency } from "../lib/utils";
import type { Asset } from "../types";

export default function Assets() {
  const { assets, addAsset } = useAppData();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const [category, setCategory] = useState("All");
  const [drawer, setDrawer] = useState(false);

  const filtered = assets.filter((asset) =>
    [asset.assetTag, asset.assetName, asset.brand, asset.department, asset.location].join(" ").toLowerCase().includes(query.toLowerCase()) &&
    (status === "All" || asset.status === status) &&
    (category === "All" || asset.category === category),
  );

  const columns = useMemo<ColumnDef<Asset>[]>(() => [
    { header: "Asset", cell: ({ row }) => <Link className="font-bold text-teal-700 dark:text-teal-300" to={`/assets/${row.original.id}`}>{row.original.assetTag}<span className="block text-xs font-normal text-slate-500">{row.original.assetName}</span></Link> },
    { header: "Category", accessorKey: "category" },
    { header: "Status", cell: ({ row }) => <span className="rounded-full bg-slate-100 px-2 py-1 text-xs font-bold dark:bg-white/10">{row.original.status}</span> },
    { header: "Owner", cell: ({ row }) => row.original.assignedEmployee ?? "Unassigned" },
    { header: "Location", accessorKey: "location" },
    { header: "Warranty", accessorKey: "warrantyEndDate" },
    { header: "Value", cell: ({ row }) => currency(row.original.purchaseCost) },
    { header: "Code", cell: ({ row }) => <div className="flex items-center gap-2"><QrCode className="h-4 w-4" />{row.original.barcodeValue}</div> },
  ], []);

  function createAsset(values: AssetFormValues) {
    addAsset({
      id: `asset-${crypto.randomUUID()}`,
      ...values,
      category: values.category as Asset["category"],
      status: values.status as Asset["status"],
      brand: "Dell",
      model: "Latitude 7450",
      serialNumber: `SN-${crypto.randomUUID().slice(0, 8)}`,
      purchaseDate: new Date().toISOString().slice(0, 10),
      supplier: "TechSource",
      warrantyStartDate: new Date().toISOString().slice(0, 10),
      warrantyEndDate: "2028-07-01",
      condition: "New",
      building: "North Tower",
      floor: "12",
      notes: "Created from AssetForge Pro quick add.",
      imageUrl: "",
      qrCodeValue: `assetforge://asset/${values.assetTag}`,
      barcodeValue: values.assetTag.replace(/\D/g, "").padEnd(8, "0"),
    });
    setDrawer(false);
  }

  return (
    <div className="space-y-5">
      <PageHeader title="Asset management" subtitle="Search, filter, create, export, and inspect the complete lifecycle estate." />
      <div className="sticky top-16 z-20 rounded-lg border border-white/70 bg-white/80 p-3 shadow-panel backdrop-blur dark:border-white/10 dark:bg-slate-950/75">
        <div className="grid gap-3 lg:grid-cols-[1fr_160px_180px_auto_auto_auto]">
          <label className="flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 dark:border-white/10 dark:bg-white/10"><Search className="h-4 w-4" /><input className="w-full bg-transparent text-sm outline-none" placeholder="Search assets..." value={query} onChange={(event) => setQuery(event.target.value)} /></label>
          <select className="rounded-lg border border-slate-200 bg-white px-3 text-sm dark:border-white/10 dark:bg-white/10" value={status} onChange={(event) => setStatus(event.target.value)}><option>All</option><option>Available</option><option>Assigned</option><option>In Maintenance</option><option>Retired</option><option>Lost</option><option>Damaged</option></select>
          <select className="rounded-lg border border-slate-200 bg-white px-3 text-sm dark:border-white/10 dark:bg-white/10" value={category} onChange={(event) => setCategory(event.target.value)}><option>All</option><option>Laptop</option><option>Desktop</option><option>Monitor</option><option>Phone</option><option>Tablet</option><option>Printer</option><option>Server</option><option>Network Device</option><option>Accessory</option></select>
          <Button variant="secondary" onClick={() => toast.info("Bulk import placeholder ready for CSV mapping")}><Upload className="h-4 w-4" />Import</Button>
          <Button variant="secondary" onClick={() => csvExport("assetforge-assets.csv", filtered as unknown as Record<string, unknown>[])}><Download className="h-4 w-4" />Export</Button>
          <Button onClick={() => setDrawer(true)}><Plus className="h-4 w-4" />Add</Button>
        </div>
      </div>
      <DataGrid data={filtered} columns={columns} />
      {drawer ? <SideDrawer title="Add asset" onClose={() => setDrawer(false)}><AssetForm onSubmit={createAsset} /></SideDrawer> : null}
    </div>
  );
}

export function PageHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return <div><h1 className="text-2xl font-black tracking-tight">{title}</h1><p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{subtitle}</p></div>;
}

export function SideDrawer({ title, children, onClose }: { title: string; children: React.ReactNode; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 bg-slate-950/35 backdrop-blur-sm" onClick={onClose}>
      <div className="ml-auto h-full w-full max-w-xl overflow-y-auto bg-white p-6 shadow-2xl dark:bg-slate-950" onClick={(event) => event.stopPropagation()}>
        <div className="mb-6 flex items-center justify-between"><h2 className="text-xl font-black">{title}</h2><Button variant="ghost" onClick={onClose}>Close</Button></div>
        {children}
      </div>
    </div>
  );
}
