import { type ColumnDef } from "@tanstack/react-table";
import { Search, UserPlus } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { DataGrid } from "../components/tables/DataGrid";
import { Button } from "../components/ui/Button";
import { useAppData } from "../context/AppContext";
import type { Employee } from "../types";
import { PageHeader } from "./Assets";

export default function Employees() {
  const { employees, assets } = useAppData();
  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState("All");
  const filtered = employees.filter((employee) => [employee.fullName, employee.email, employee.jobTitle].join(" ").toLowerCase().includes(query.toLowerCase()) && (department === "All" || employee.department === department));
  const columns = useMemo<ColumnDef<Employee>[]>(() => [
    { header: "Employee", cell: ({ row }) => <Link to={`/employees/${row.original.id}`} className="font-bold text-teal-700 dark:text-teal-300">{row.original.fullName}<span className="block text-xs font-normal text-slate-500">{row.original.email}</span></Link> },
    { header: "Title", accessorKey: "jobTitle" },
    { header: "Department", accessorKey: "department" },
    { header: "Location", accessorKey: "location" },
    { header: "Status", accessorKey: "employmentStatus" },
    { header: "Assigned assets", cell: ({ row }) => assets.filter((asset) => asset.assignedEmployeeId === row.original.id).length },
  ], [assets]);
  const departments = Array.from(new Set(employees.map((item) => item.department)));
  return (
    <div className="space-y-5">
      <PageHeader title="Employee management" subtitle="People profiles, assignment history, departments, and support visibility." />
      <div className="grid gap-3 rounded-lg border border-white/70 bg-white/80 p-3 shadow-panel dark:border-white/10 dark:bg-white/5 md:grid-cols-[1fr_220px_auto]">
        <label className="flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 dark:border-white/10 dark:bg-white/10"><Search className="h-4 w-4" /><input className="w-full bg-transparent text-sm outline-none" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search people..." /></label>
        <select className="rounded-lg border border-slate-200 bg-white px-3 text-sm dark:border-white/10 dark:bg-white/10" value={department} onChange={(event) => setDepartment(event.target.value)}><option>All</option>{departments.map((item) => <option key={item}>{item}</option>)}</select>
        <Button><UserPlus className="h-4 w-4" />Add employee</Button>
      </div>
      <DataGrid data={filtered} columns={columns} />
    </div>
  );
}
