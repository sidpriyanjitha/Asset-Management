import { addDays, formatISO, subDays, subMonths } from "date-fns";
import type {
  Asset,
  AssetCategory,
  AssetCondition,
  AssetStatus,
  Assignment,
  AuditLog,
  Department,
  Employee,
  InventoryItem,
  Location,
  MaintenanceRecord,
  Notification,
  Warranty,
} from "../types";

const today = new Date();
const iso = (date: Date) => formatISO(date, { representation: "date" });

export const departments: Department[] = [
  { id: "dep-it", name: "Information Technology", manager: "Maya Chen", budgetCode: "IT-4401" },
  { id: "dep-fin", name: "Finance", manager: "Oscar Hill", budgetCode: "FIN-1180" },
  { id: "dep-hr", name: "People & Culture", manager: "Priya Nair", budgetCode: "HR-2290" },
  { id: "dep-fac", name: "Facilities", manager: "Noah Evans", budgetCode: "FAC-3312" },
  { id: "dep-clin", name: "Clinical Operations", manager: "Amelia Stone", budgetCode: "CLN-2044" },
  { id: "dep-lib", name: "Library Services", manager: "Grace Turner", budgetCode: "LIB-1072" },
];

export const locations: Location[] = [
  { id: "loc-hq", name: "Civic HQ", building: "North Tower", floor: "12", manager: "Maya Chen" },
  { id: "loc-campus", name: "Innovation Campus", building: "Learning Hub", floor: "3", manager: "Oscar Hill" },
  { id: "loc-clinic", name: "Riverside Clinic", building: "Care Wing", floor: "1", manager: "Amelia Stone" },
  { id: "loc-depot", name: "Operations Depot", building: "Warehouse A", floor: "Ground", manager: "Noah Evans" },
  { id: "loc-remote", name: "Remote Workforce", building: "Distributed", floor: "N/A", manager: "Priya Nair" },
];

const firstNames = ["Avery", "Jordan", "Sam", "Taylor", "Riley", "Morgan", "Casey", "Jamie", "Drew", "Quinn", "Rowan", "Alex", "Elliot", "Harper", "Reese", "Blake", "Kai", "Nina", "Lena", "Miles"];
const lastNames = ["Patel", "Nguyen", "Williams", "Brown", "Khan", "Smith", "Wilson", "Singh", "Martin", "Garcia", "Walker", "Young", "Scott", "Green", "King", "Baker", "Wright", "Lopez", "Adams", "Campbell"];
const roles = ["Service Desk Analyst", "Finance Officer", "HR Partner", "Network Engineer", "Clinical Coordinator", "Facilities Lead", "Systems Analyst", "Procurement Advisor"];

export const employees: Employee[] = Array.from({ length: 20 }, (_, index) => {
  const department = departments[index % departments.length];
  const location = locations[index % locations.length];
  const name = `${firstNames[index]} ${lastNames[index]}`;
  return {
    id: `emp-${String(index + 1).padStart(3, "0")}`,
    fullName: name,
    email: `${firstNames[index].toLowerCase()}.${lastNames[index].toLowerCase()}@assetforge.demo`,
    phone: `+61 4${String(12000000 + index * 7319).slice(0, 8)}`,
    jobTitle: roles[index % roles.length],
    department: department.name,
    manager: department.manager,
    location: location.name,
    employmentStatus: index === 6 ? "On Leave" : index === 14 ? "Contractor" : "Active",
    startDate: iso(subMonths(today, 8 + index * 3)),
    notes: "Standard equipment allocation with annual access review.",
  };
});

const categories: AssetCategory[] = ["Laptop", "Desktop", "Monitor", "Phone", "Tablet", "Printer", "Server", "Network Device", "Accessory", "Other"];
const statuses: AssetStatus[] = ["Available", "Assigned", "Assigned", "In Maintenance", "Available", "Assigned", "Retired", "Lost", "Damaged"];
const conditions: AssetCondition[] = ["New", "Excellent", "Good", "Fair", "Poor"];
const brands = ["Dell", "HP", "Lenovo", "Apple", "Cisco", "Samsung", "Microsoft", "Epson"];
const suppliers = ["TechSource", "BlueRock IT", "Northstar Systems", "Civic Procurement", "MedEquip Digital"];

export const assets: Asset[] = Array.from({ length: 50 }, (_, index) => {
  const category = categories[index % categories.length];
  const status = statuses[index % statuses.length];
  const employee = status === "Assigned" ? employees[index % employees.length] : undefined;
  const department = employee ? employee.department : departments[index % departments.length].name;
  const location = locations[index % locations.length];
  const purchaseDate = subMonths(today, 3 + index);
  const warrantyEnd = addDays(today, index % 7 === 0 ? -20 - index : 20 + index * 11);
  const brand = brands[index % brands.length];
  const tag = `AF-${String(index + 1001).padStart(5, "0")}`;
  return {
    id: `asset-${String(index + 1).padStart(3, "0")}`,
    assetTag: tag,
    assetName: `${brand} ${category} ${index + 1}`,
    category,
    brand,
    model: `${category.slice(0, 3).toUpperCase()}-${240 + index}`,
    serialNumber: `SN${Date.now().toString().slice(-4)}${index}${brand.slice(0, 2).toUpperCase()}`,
    purchaseDate: iso(purchaseDate),
    purchaseCost: Math.round(180 + (index % 9) * 420 + (category === "Server" ? 4200 : 0)),
    supplier: suppliers[index % suppliers.length],
    warrantyStartDate: iso(purchaseDate),
    warrantyEndDate: iso(warrantyEnd),
    status,
    condition: conditions[index % conditions.length],
    assignedEmployeeId: employee?.id,
    assignedEmployee: employee?.fullName,
    department,
    location: location.name,
    building: location.building,
    floor: location.floor,
    notes: index % 5 === 0 ? "High priority executive or shared-service asset." : "Managed under standard lifecycle policy.",
    imageUrl: `https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80`,
    qrCodeValue: `assetforge://asset/${tag}`,
    barcodeValue: `93400${index + 1001}`,
  };
});

export const assignments: Assignment[] = assets
  .filter((asset) => asset.assignedEmployeeId)
  .slice(0, 18)
  .map((asset, index) => ({
    id: `asg-${String(index + 1).padStart(3, "0")}`,
    assetId: asset.id,
    employeeId: asset.assignedEmployeeId ?? employees[0].id,
    assignedAt: iso(subDays(today, 20 + index * 4)),
    dueAt: iso(addDays(today, index % 4 === 0 ? -2 - index : 45 + index)),
    returnedAt: index % 5 === 0 ? iso(subDays(today, index)) : undefined,
    assignmentNotes: "Issued with charger, carry sleeve, and signed acceptable-use acknowledgement.",
    returnCondition: index % 5 === 0 ? "Good" : undefined,
    status: index % 4 === 0 ? "Overdue" : index % 5 === 0 ? "Returned" : "Active",
  }));

export const maintenanceRecords: MaintenanceRecord[] = Array.from({ length: 15 }, (_, index) => ({
  id: `mnt-${String(index + 1).padStart(3, "0")}`,
  assetId: assets[(index * 3) % assets.length].id,
  issueTitle: ["Battery health below threshold", "Fan noise and thermal event", "Display flicker", "Firmware update required", "Printer streaking"][index % 5],
  description: "Ticket created from service desk intake with asset diagnostics attached.",
  priority: (["Low", "Medium", "High", "Critical"] as const)[index % 4],
  technician: employees[(index + 3) % employees.length].fullName,
  status: (["Open", "In Progress", "Waiting Parts", "Completed", "Cancelled"] as const)[index % 5],
  startDate: iso(subDays(today, 18 - index)),
  dueDate: iso(addDays(today, index % 3 === 0 ? -index : 7 + index)),
  completedDate: index % 5 === 3 ? iso(subDays(today, 1 + index)) : undefined,
  cost: Math.round(65 + index * 47.5),
  partsReplaced: index % 2 === 0 ? "Battery, keyboard, or toner kit" : "No parts replaced",
  notes: "Technician notes include diagnostics, remediation steps, and user communication.",
}));

export const warranties: Warranty[] = assets.slice(0, 28).map((asset, index) => ({
  id: `war-${String(index + 1).padStart(3, "0")}`,
  assetId: asset.id,
  vendor: asset.supplier,
  contact: `support-${index % 5}@${asset.supplier.toLowerCase().replace(/\s/g, "")}.demo`,
  endDate: asset.warrantyEndDate,
  renewalStatus: (["Not Started", "Quoted", "Approved", "Declined"] as const)[index % 4],
}));

export const inventoryItems: InventoryItem[] = [
  "Keyboard",
  "Mouse",
  "Docking station",
  "Cable",
  "SSD",
  "RAM",
  "Printer ink",
  "Laptop charger",
  "Headset",
].map((itemName, index) => ({
  id: `inv-${String(index + 1).padStart(3, "0")}`,
  itemName,
  category: index < 4 ? "Accessory" : index < 6 ? "Component" : "Consumable",
  quantity: [42, 58, 8, 112, 11, 6, 4, 13, 27][index],
  minimumStockLevel: [20, 20, 12, 50, 8, 10, 12, 15, 15][index],
  supplier: suppliers[index % suppliers.length],
  unitCost: [49, 35, 189, 12, 129, 84, 96, 72, 118][index],
  location: locations[index % locations.length].name,
  lastRestockedDate: iso(subDays(today, index * 6 + 2)),
}));

export const notifications: Notification[] = Array.from({ length: 20 }, (_, index) => {
  const type = (["Warranty expiring", "Maintenance due", "Low stock", "Asset assigned", "Asset returned", "Asset damaged", "Asset lost"] as const)[index % 7];
  return {
    id: `not-${String(index + 1).padStart(3, "0")}`,
    type,
    title: `${type}: ${assets[index % assets.length].assetTag}`,
    body: `${assets[index % assets.length].assetName} requires review by ${departments[index % departments.length].name}.`,
    createdAt: iso(subDays(today, index)),
    read: index % 3 === 0,
  };
});

export const auditLogs: AuditLog[] = Array.from({ length: 30 }, (_, index) => ({
  id: `aud-${String(index + 1).padStart(3, "0")}`,
  action: ["Asset created", "Asset updated", "Asset assigned", "Asset returned", "Maintenance created", "Warranty updated", "Inventory adjusted", "Employee created"][index % 8],
  entityType: ["Asset", "Employee", "Maintenance", "Warranty", "Inventory"][index % 5],
  entityName: index % 2 === 0 ? assets[index % assets.length].assetTag : employees[index % employees.length].fullName,
  user: ["Maya Chen", "Service Desk Bot", "Oscar Hill", "Nina Adams"][index % 4],
  timestamp: iso(subDays(today, index)),
  details: "Change captured with before/after metadata and RBAC context.",
}));
