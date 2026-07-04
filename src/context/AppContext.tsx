import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { toast } from "sonner";
import {
  assets as initialAssets,
  assignments,
  auditLogs,
  departments,
  employees as initialEmployees,
  inventoryItems,
  locations,
  maintenanceRecords,
  notifications as initialNotifications,
  warranties,
} from "../data/mockData";
import type { Asset, Employee, Notification, Role } from "../types";

interface AppContextValue {
  role: Role;
  setRole: (role: Role) => void;
  assets: Asset[];
  employees: Employee[];
  notifications: Notification[];
  departments: typeof departments;
  locations: typeof locations;
  assignments: typeof assignments;
  maintenanceRecords: typeof maintenanceRecords;
  warranties: typeof warranties;
  inventoryItems: typeof inventoryItems;
  auditLogs: typeof auditLogs;
  updateAsset: (asset: Asset) => void;
  addAsset: (asset: Asset) => void;
  addEmployee: (employee: Employee) => void;
  markNotificationRead: (id: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role>("Admin");
  const [assets, setAssets] = useState(initialAssets);
  const [employees, setEmployees] = useState(initialEmployees);
  const [notifications, setNotifications] = useState(initialNotifications);

  const value = useMemo<AppContextValue>(
    () => ({
      role,
      setRole,
      assets,
      employees,
      notifications,
      departments,
      locations,
      assignments,
      maintenanceRecords,
      warranties,
      inventoryItems,
      auditLogs,
      updateAsset: (asset) => {
        setAssets((current) => current.map((item) => (item.id === asset.id ? asset : item)));
        toast.success(`${asset.assetTag} updated`);
      },
      addAsset: (asset) => {
        setAssets((current) => [asset, ...current]);
        toast.success(`${asset.assetTag} created`);
      },
      addEmployee: (employee) => {
        setEmployees((current) => [employee, ...current]);
        toast.success(`${employee.fullName} added`);
      },
      markNotificationRead: (id) => setNotifications((current) => current.map((item) => (item.id === id ? { ...item, read: true } : item))),
    }),
    [assets, employees, notifications, role],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppData() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppData must be used inside AppProvider");
  }
  return context;
}
