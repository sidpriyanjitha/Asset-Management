import { Bell, Bot, Building2, ClipboardCheck, Command, FileBarChart, History, Home, Laptop, MapPin, Menu, Moon, Package, Search, Settings, ShieldCheck, Sun, Users, Wrench } from "lucide-react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useAppData } from "../../context/AppContext";
import { Button } from "../ui/Button";
import { cn } from "../../lib/utils";

const navItems = [
  { to: "/", label: "Dashboard", icon: Home },
  { to: "/assets", label: "Assets", icon: Laptop },
  { to: "/employees", label: "Employees", icon: Users },
  { to: "/departments", label: "Departments", icon: Building2 },
  { to: "/locations", label: "Locations", icon: MapPin },
  { to: "/checkout", label: "Check In/Out", icon: ClipboardCheck },
  { to: "/maintenance", label: "Maintenance", icon: Wrench },
  { to: "/warranty", label: "Warranty", icon: ShieldCheck },
  { to: "/inventory", label: "Inventory", icon: Package },
  { to: "/reports", label: "Reports", icon: FileBarChart },
  { to: "/notifications", label: "Notifications", icon: Bell },
  { to: "/audit-logs", label: "Audit Logs", icon: History },
  { to: "/ai-assistant", label: "AI Assistant", icon: Bot },
  { to: "/settings", label: "Settings", icon: Settings },
];

export function Shell() {
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);
  const [palette, setPalette] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const { notifications, role, setRole } = useAppData();
  const unread = notifications.filter((item) => !item.read).length;

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const commands = useMemo(() => navItems.filter((item) => item.label.toLowerCase().includes(query.toLowerCase())), [query]);

  return (
    <div className="min-h-screen text-slate-900 dark:text-slate-100">
      <header className="sticky top-0 z-40 border-b border-white/60 bg-white/70 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/70">
        <div className="mx-auto flex h-16 max-w-[1500px] items-center gap-3 px-4">
          <button className="rounded-lg p-2 lg:hidden" onClick={() => setOpen((value) => !value)} aria-label="Toggle navigation">
            <Menu className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-slate-950 text-white shadow-glow dark:bg-white dark:text-slate-950">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-black">AssetForge Pro</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Enterprise asset command center</p>
            </div>
          </div>
          <button
            onClick={() => setPalette(true)}
            className="ml-auto hidden h-10 min-w-80 items-center gap-3 rounded-lg border border-slate-200 bg-white/70 px-3 text-left text-sm text-slate-500 shadow-sm dark:border-white/10 dark:bg-white/10 dark:text-slate-300 md:flex"
          >
            <Search className="h-4 w-4" />
            Search assets, employees, reports
            <span className="ml-auto inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-1 text-xs dark:bg-white/10"><Command className="h-3 w-3" /> K</span>
          </button>
          <select className="h-10 rounded-lg border border-slate-200 bg-white/80 px-3 text-sm dark:border-white/10 dark:bg-white/10" value={role} onChange={(event) => setRole(event.target.value as typeof role)}>
            <option>Admin</option>
            <option>IT Manager</option>
            <option>Technician</option>
            <option>Employee</option>
          </select>
          <button className="relative rounded-lg p-2 hover:bg-slate-900/5 dark:hover:bg-white/10" onClick={() => navigate("/notifications")} aria-label="Notifications">
            <Bell className="h-5 w-5" />
            {unread ? <span className="absolute right-1 top-1 h-2.5 w-2.5 rounded-full bg-orange-500 ring-2 ring-white dark:ring-slate-950" /> : null}
          </button>
          <button className="rounded-lg p-2 hover:bg-slate-900/5 dark:hover:bg-white/10" onClick={() => setDark((value) => !value)} aria-label="Toggle theme">
            {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1500px] grid-cols-1 lg:grid-cols-[250px_1fr]">
        <aside className={cn("z-30 border-r border-white/70 bg-white/55 p-3 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/35 lg:sticky lg:top-16 lg:block lg:h-[calc(100vh-4rem)]", open ? "block" : "hidden")}>
          <nav className="grid gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  cn(
                    "flex h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium text-slate-600 transition dark:text-slate-300",
                    isActive ? "bg-slate-950 text-white shadow-panel dark:bg-white dark:text-slate-950" : "hover:bg-slate-900/5 dark:hover:bg-white/10",
                  )
                }
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </NavLink>
            ))}
          </nav>
        </aside>
        <main className="min-w-0 px-4 py-6 lg:px-7">
          <Outlet />
        </main>
      </div>

      <AnimatePresence>
        {palette ? (
          <motion.div className="fixed inset-0 z-50 bg-slate-950/30 p-4 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setPalette(false)}>
            <motion.div className="mx-auto mt-24 max-w-xl rounded-lg border border-white/70 bg-white p-2 shadow-2xl dark:border-white/10 dark:bg-slate-900" initial={{ y: -20 }} animate={{ y: 0 }} exit={{ y: -20 }} onClick={(event) => event.stopPropagation()}>
              <input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Jump to a module..." className="h-12 w-full rounded-lg bg-slate-100 px-4 outline-none dark:bg-white/10" />
              <div className="mt-2 grid gap-1">
                {commands.map((item) => (
                  <button key={item.to} className="flex items-center gap-3 rounded-lg px-3 py-3 text-left text-sm hover:bg-slate-100 dark:hover:bg-white/10" onClick={() => { navigate(item.to); setPalette(false); }}>
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
