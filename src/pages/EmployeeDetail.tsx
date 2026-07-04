import { useParams } from "react-router-dom";
import { DataGrid } from "../components/tables/DataGrid";
import { MetricCard } from "../components/ui/MetricCard";
import { useAppData } from "../context/AppContext";
import { PageHeader } from "./Assets";
import type { Asset } from "../types";
import type { ColumnDef } from "@tanstack/react-table";

export default function EmployeeDetail() {
  const { id } = useParams();
  const { employees, assets, assignments } = useAppData();
  const employee = employees.find((item) => item.id === id);
  if (!employee) return <PageHeader title="Employee not found" subtitle="The requested employee could not be located." />;
  const assigned = assets.filter((asset) => asset.assignedEmployeeId === employee.id);
  const columns: ColumnDef<Asset>[] = [
    { header: "Asset tag", accessorKey: "assetTag" },
    { header: "Name", accessorKey: "assetName" },
    { header: "Category", accessorKey: "category" },
    { header: "Status", accessorKey: "status" },
    { header: "Warranty", accessorKey: "warrantyEndDate" },
  ];
  return (
    <div className="space-y-5">
      <PageHeader title={employee.fullName} subtitle={`${employee.jobTitle} · ${employee.department} · ${employee.location}`} />
      <section className="grid gap-3 md:grid-cols-4"><MetricCard label="Assigned assets" value={assigned.length} /><MetricCard label="Status" value={employee.employmentStatus} accent="blue" /><MetricCard label="Manager" value={employee.manager} accent="orange" /><MetricCard label="Start date" value={employee.startDate} /></section>
      <DataGrid data={assigned} columns={columns} />
      <div className="rounded-lg border border-white/70 bg-white/70 p-5 shadow-panel dark:border-white/10 dark:bg-white/5"><h2 className="font-black">Assignment history</h2><div className="mt-4 grid gap-2">{assignments.filter((item) => item.employeeId === employee.id).map((item) => <div className="rounded-lg bg-slate-100 p-3 text-sm dark:bg-white/10" key={item.id}>{item.status}: {item.assignedAt} to {item.dueAt}</div>)}</div></div>
    </div>
  );
}
