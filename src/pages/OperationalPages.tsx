import { type ColumnDef } from "@tanstack/react-table";
import { addDays, isBefore } from "date-fns";
import { Bot, CheckCircle2, Download, FileText, Filter, PackageCheck, PenLine, RotateCcw, Send, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { DataGrid } from "../components/tables/DataGrid";
import { Button } from "../components/ui/Button";
import { MetricCard } from "../components/ui/MetricCard";
import { useAppData } from "../context/AppContext";
import { csvExport, currency } from "../lib/utils";
import type { Asset, AuditLog, InventoryItem, MaintenanceRecord, Notification } from "../types";
import { PageHeader } from "./Assets";

export function Departments() {
  const { departments, assets } = useAppData();
  return <EntitySummary title="Departments" subtitle="Department ownership, value, assignment state, and responsible managers." rows={departments.map((department) => summarize(department.name, department.manager, assets))} />;
}

export function Locations() {
  const { locations, assets } = useAppData();
  return <EntitySummary title="Locations, buildings, and floors" subtitle="Site-level inventory health across offices, campuses, clinics, depots, and remote work." rows={locations.map((location) => summarize(location.name, location.manager, assets))} />;
}

function summarize(name: string, manager: string, assets: Asset[]) {
  const scoped = assets.filter((asset) => asset.department === name || asset.location === name);
  return { name, manager, total: scoped.length, assigned: scoped.filter((asset) => asset.status === "Assigned").length, available: scoped.filter((asset) => asset.status === "Available").length, maintenance: scoped.filter((asset) => asset.status === "In Maintenance").length, value: scoped.reduce((sum, asset) => sum + asset.purchaseCost, 0) };
}

function EntitySummary({ title, subtitle, rows }: { title: string; subtitle: string; rows: ReturnType<typeof summarize>[] }) {
  return (
    <div className="space-y-5">
      <PageHeader title={title} subtitle={subtitle} />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {rows.map((row) => <div key={row.name} className="rounded-lg border border-white/70 bg-white/75 p-5 shadow-panel dark:border-white/10 dark:bg-white/5"><div className="flex items-start justify-between"><div><h2 className="font-black">{row.name}</h2><p className="text-sm text-slate-500">{row.manager}</p></div><span className="rounded-full bg-teal-100 px-2 py-1 text-xs font-bold text-teal-800 dark:bg-teal-400/15 dark:text-teal-200">{currency(row.value)}</span></div><div className="mt-4 grid grid-cols-4 gap-2 text-center text-sm"><Mini label="Total" value={row.total} /><Mini label="Assigned" value={row.assigned} /><Mini label="Free" value={row.available} /><Mini label="Maint." value={row.maintenance} /></div></div>)}
      </div>
    </div>
  );
}

function Mini({ label, value }: { label: string; value: number }) {
  return <div className="rounded-lg bg-slate-100 p-2 dark:bg-white/10"><p className="font-black">{value}</p><p className="text-[11px] text-slate-500">{label}</p></div>;
}

export function Checkout() {
  const { assets, employees, assignments, updateAsset } = useAppData();
  const available = assets.filter((asset) => asset.status === "Available");
  const overdue = assignments.filter((item) => item.status === "Overdue");
  const [assetId, setAssetId] = useState(available[0]?.id ?? "");
  const [employeeId, setEmployeeId] = useState(employees[0]?.id ?? "");
  const asset = assets.find((item) => item.id === assetId);
  const employee = employees.find((item) => item.id === employeeId);
  return (
    <div className="space-y-5">
      <PageHeader title="Check-in / check-out" subtitle="Assign assets, return equipment, flag condition changes, and generate receipt UI." />
      <section className="grid gap-4 lg:grid-cols-[1fr_360px]">
        <div className="rounded-lg border border-white/70 bg-white/75 p-5 shadow-panel dark:border-white/10 dark:bg-white/5">
          <div className="grid gap-4 md:grid-cols-2">
            <label className="grid gap-1 text-sm font-semibold">Asset<select className="h-10 rounded-lg border border-slate-200 bg-white px-3 dark:border-white/10 dark:bg-white/10" value={assetId} onChange={(event) => setAssetId(event.target.value)}>{available.map((item) => <option value={item.id} key={item.id}>{item.assetTag} · {item.assetName}</option>)}</select></label>
            <label className="grid gap-1 text-sm font-semibold">Employee<select className="h-10 rounded-lg border border-slate-200 bg-white px-3 dark:border-white/10 dark:bg-white/10" value={employeeId} onChange={(event) => setEmployeeId(event.target.value)}>{employees.map((item) => <option value={item.id} key={item.id}>{item.fullName}</option>)}</select></label>
          </div>
          <textarea className="mt-4 h-28 w-full rounded-lg border border-slate-200 bg-white p-3 text-sm outline-none dark:border-white/10 dark:bg-white/10" placeholder="Assignment notes, accessories, approval reference..." />
          <div className="mt-4 flex flex-wrap gap-2"><Button onClick={() => asset && employee && updateAsset({ ...asset, status: "Assigned", assignedEmployeeId: employee.id, assignedEmployee: employee.fullName, department: employee.department, location: employee.location })}><PackageCheck className="h-4 w-4" />Assign asset</Button><Button variant="secondary" onClick={() => toast.success("Return captured with condition Good")}><RotateCcw className="h-4 w-4" />Return asset</Button><Button variant="secondary" onClick={() => toast.info("Digital signature placeholder opened")}><PenLine className="h-4 w-4" />Signature</Button></div>
        </div>
        <div className="rounded-lg border border-white/70 bg-white/75 p-5 shadow-panel dark:border-white/10 dark:bg-white/5"><h2 className="font-black">Overdue returns</h2><div className="mt-4 space-y-2">{overdue.map((item) => <div key={item.id} className="rounded-lg bg-rose-50 p-3 text-sm text-rose-900 dark:bg-rose-400/10 dark:text-rose-100">{item.assetId} due {item.dueAt}</div>)}</div></div>
      </section>
    </div>
  );
}

export function Maintenance() {
  const { maintenanceRecords, assets } = useAppData();
  const columns = useMemo<ColumnDef<MaintenanceRecord>[]>(() => [
    { header: "Ticket", cell: ({ row }) => <span className="font-bold">{row.original.issueTitle}<span className="block text-xs font-normal text-slate-500">{assets.find((asset) => asset.id === row.original.assetId)?.assetTag}</span></span> },
    { header: "Priority", accessorKey: "priority" },
    { header: "Technician", accessorKey: "technician" },
    { header: "Status", accessorKey: "status" },
    { header: "Due", accessorKey: "dueDate" },
    { header: "Cost", cell: ({ row }) => currency(row.original.cost) },
  ], [assets]);
  return <ModuleTable title="Maintenance" subtitle="Tickets, technician notes, costs, calendar due dates, and overdue alerts." data={maintenanceRecords} columns={columns} exportName="maintenance.csv" />;
}

export function Warranty() {
  const { warranties, assets } = useAppData();
  const now = new Date();
  const expiring = warranties.filter((item) => isBefore(new Date(item.endDate), addDays(now, 90)));
  return <div className="space-y-5"><PageHeader title="Warranty management" subtitle="Expired, 30/60/90-day outlook, vendor contacts, renewal status, and document placeholders." /><section className="grid gap-3 md:grid-cols-3"><MetricCard label="Tracked warranties" value={warranties.length} /><MetricCard label="Expiring in 90 days" value={expiring.length} accent="orange" /><MetricCard label="Expired" value={warranties.filter((item) => isBefore(new Date(item.endDate), now)).length} accent="rose" /></section><div className="grid gap-3">{warranties.slice(0, 12).map((item) => <div key={item.id} className="rounded-lg border border-white/70 bg-white/75 p-4 shadow-panel dark:border-white/10 dark:bg-white/5"><div className="flex flex-wrap items-center justify-between gap-2"><div><p className="font-black">{assets.find((asset) => asset.id === item.assetId)?.assetTag} · {item.vendor}</p><p className="text-sm text-slate-500">{item.contact}</p></div><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold dark:bg-white/10">{item.renewalStatus}</span></div></div>)}</div></div>;
}

export function Inventory() {
  const { inventoryItems } = useAppData();
  const columns: ColumnDef<InventoryItem>[] = [
    { header: "Item", accessorKey: "itemName" },
    { header: "Category", accessorKey: "category" },
    { header: "Quantity", accessorKey: "quantity" },
    { header: "Min stock", accessorKey: "minimumStockLevel" },
    { header: "Supplier", accessorKey: "supplier" },
    { header: "Unit cost", cell: ({ row }) => currency(row.original.unitCost) },
    { header: "Location", accessorKey: "location" },
  ];
  return <ModuleTable title="Inventory" subtitle="Consumables, stock adjustment, low-stock alerts, suppliers, and inventory history." data={inventoryItems} columns={columns} exportName="inventory.csv" />;
}

export function Reports() {
  const { assets, inventoryItems, maintenanceRecords } = useAppData();
  const cards = [
    ["Asset summary report", `${assets.length} assets across ${new Set(assets.map((item) => item.department)).size} departments`],
    ["Department asset report", "Ownership, condition, allocation, and replacement risk"],
    ["Warranty expiry report", "Expired plus 30/60/90-day renewals"],
    ["Maintenance cost report", currency(maintenanceRecords.reduce((sum, item) => sum + item.cost, 0))],
    ["Inventory stock report", `${inventoryItems.filter((item) => item.quantity <= item.minimumStockLevel).length} low-stock lines`],
    ["Retired assets report", `${assets.filter((item) => item.status === "Retired").length} retired assets`],
  ];
  return <div className="space-y-5"><PageHeader title="Reports" subtitle="Date range and department filtered exports with CSV/PDF placeholders." /><div className="rounded-lg border border-white/70 bg-white/75 p-3 shadow-panel dark:border-white/10 dark:bg-white/5"><div className="grid gap-3 md:grid-cols-[1fr_1fr_auto_auto]"><input type="date" className="h-10 rounded-lg border border-slate-200 bg-white px-3 dark:border-white/10 dark:bg-white/10" /><select className="h-10 rounded-lg border border-slate-200 bg-white px-3 dark:border-white/10 dark:bg-white/10"><option>All departments</option><option>Information Technology</option><option>Finance</option></select><Button variant="secondary"><Filter className="h-4 w-4" />Filter</Button><Button><Download className="h-4 w-4" />Export</Button></div></div><div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{cards.map(([title, text]) => <div key={title} className="rounded-lg border border-white/70 bg-white/75 p-5 shadow-panel dark:border-white/10 dark:bg-white/5"><FileText className="h-5 w-5 text-teal-700" /><h2 className="mt-4 font-black">{title}</h2><p className="mt-2 text-sm text-slate-500">{text}</p></div>)}</div></div>;
}

export function Notifications() {
  const { notifications, markNotificationRead } = useAppData();
  const columns: ColumnDef<Notification>[] = [
    { header: "Type", accessorKey: "type" },
    { header: "Title", accessorKey: "title" },
    { header: "Date", accessorKey: "createdAt" },
    { header: "State", cell: ({ row }) => row.original.read ? "Read" : "Unread" },
    { header: "Action", cell: ({ row }) => <Button variant="secondary" className="h-8" onClick={() => markNotificationRead(row.original.id)}><CheckCircle2 className="h-4 w-4" />Read</Button> },
  ];
  return <ModuleTable title="Notifications" subtitle="In-app center for warranty, maintenance, stock, assignment, damage, and loss alerts." data={notifications} columns={columns} exportName="notifications.csv" />;
}

export function AuditLogs() {
  const { auditLogs } = useAppData();
  const columns: ColumnDef<AuditLog>[] = [
    { header: "Action", accessorKey: "action" },
    { header: "Entity", cell: ({ row }) => `${row.original.entityType}: ${row.original.entityName}` },
    { header: "User", accessorKey: "user" },
    { header: "Timestamp", accessorKey: "timestamp" },
    { header: "Details", accessorKey: "details" },
  ];
  return <ModuleTable title="Audit logs" subtitle="Important actions with entity, user, timestamp, and details for support traceability." data={auditLogs} columns={columns} exportName="audit-logs.csv" />;
}

export function AIAssistant() {
  const { assets, maintenanceRecords } = useAppData();
  const [prompt, setPrompt] = useState("Which department owns the most assets?");
  const [messages, setMessages] = useState([{ role: "assistant", text: "Ask about assets, expired warranties, damaged laptops, department ownership, or maintenance costs." }]);
  function answer() {
    const lower = prompt.toLowerCase();
    let text = `I found ${assets.length} assets with ${assets.filter((asset) => asset.status === "Assigned").length} currently assigned.`;
    if (lower.includes("expired warranty")) text = `${assets.filter((asset) => new Date(asset.warrantyEndDate) < new Date()).length} assets have expired warranties. Prioritize vendor renewal for Dell and HP laptops.`;
    if (lower.includes("department")) text = "Information Technology currently owns the largest estate by count and asset value.";
    if (lower.includes("replacement")) text = `${assets.filter((asset) => asset.condition === "Poor" || asset.status === "Damaged").length} assets should be reviewed for replacement this quarter.`;
    if (lower.includes("maintenance cost")) text = `Projected next month maintenance is ${currency(maintenanceRecords.reduce((sum, item) => sum + item.cost, 0) * 0.72)} based on open and recurring tickets.`;
    setMessages((current) => [...current, { role: "user", text: prompt }, { role: "assistant", text }]);
  }
  return <div className="space-y-5"><PageHeader title="AI assistant" subtitle="LLM-ready operational assistant with mocked local-data responses." /><div className="grid gap-4 lg:grid-cols-[1fr_340px]"><div className="rounded-lg border border-white/70 bg-white/75 p-5 shadow-panel dark:border-white/10 dark:bg-white/5"><div className="space-y-3">{messages.map((item, index) => <div key={index} className={`rounded-lg p-3 text-sm ${item.role === "assistant" ? "bg-teal-50 text-teal-950 dark:bg-teal-400/10 dark:text-teal-50" : "bg-slate-100 dark:bg-white/10"}`}>{item.text}</div>)}</div><div className="mt-4 flex gap-2"><input className="h-10 flex-1 rounded-lg border border-slate-200 bg-white px-3 text-sm dark:border-white/10 dark:bg-white/10" value={prompt} onChange={(event) => setPrompt(event.target.value)} /><Button onClick={answer}><Send className="h-4 w-4" />Send</Button></div></div><div className="rounded-lg border border-white/70 bg-white/75 p-5 shadow-panel dark:border-white/10 dark:bg-white/5"><Bot className="h-7 w-7" /><h2 className="mt-4 font-black">Example prompts</h2><div className="mt-3 grid gap-2">{["Show laptops with expired warranty", "Which department owns the most assets?", "Which assets are due for replacement?", "Predict next month maintenance cost", "Find all damaged Dell laptops"].map((item) => <button key={item} className="rounded-lg bg-slate-100 p-3 text-left text-sm hover:bg-slate-200 dark:bg-white/10 dark:hover:bg-white/15" onClick={() => setPrompt(item)}><Sparkles className="mr-2 inline h-4 w-4" />{item}</button>)}</div></div></div></div>;
}

export function Settings() {
  return <div className="space-y-5"><PageHeader title="Settings" subtitle="Role-based access, Supabase connection state, storage buckets, and application preferences." /><div className="rounded-lg border border-white/70 bg-white/75 p-5 shadow-panel dark:border-white/10 dark:bg-white/5"><h2 className="font-black">Demo credentials</h2><p className="mt-2 text-sm text-slate-500">admin@assetforge.demo / AssetForge123!</p><p className="mt-4 text-sm">Supabase Auth, RLS, Storage, and environment variables are documented in the README and SQL files.</p></div></div>;
}

export function NotFound() {
  return <div className="grid min-h-[60vh] place-items-center"><div className="text-center"><h1 className="text-4xl font-black">404</h1><p className="mt-2 text-slate-500">That module does not exist.</p></div></div>;
}

function ModuleTable<T extends object>({ title, subtitle, data, columns, exportName }: { title: string; subtitle: string; data: T[]; columns: ColumnDef<T>[]; exportName: string }) {
  return <div className="space-y-5"><PageHeader title={title} subtitle={subtitle} /><div className="flex justify-end"><Button variant="secondary" onClick={() => csvExport(exportName, data as Record<string, unknown>[])}><Download className="h-4 w-4" />Export CSV</Button></div><DataGrid data={data} columns={columns} /></div>;
}
