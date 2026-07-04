export type Role = "Admin" | "IT Manager" | "Technician" | "Employee";
export type AssetStatus = "Available" | "Assigned" | "In Maintenance" | "Retired" | "Lost" | "Damaged";
export type AssetCategory =
  | "Laptop"
  | "Desktop"
  | "Monitor"
  | "Phone"
  | "Tablet"
  | "Printer"
  | "Server"
  | "Network Device"
  | "Accessory"
  | "Other";
export type AssetCondition = "New" | "Excellent" | "Good" | "Fair" | "Poor";
export type MaintenanceStatus = "Open" | "In Progress" | "Waiting Parts" | "Completed" | "Cancelled";
export type Priority = "Low" | "Medium" | "High" | "Critical";

export interface Department {
  id: string;
  name: string;
  manager: string;
  budgetCode: string;
}

export interface Location {
  id: string;
  name: string;
  building: string;
  floor: string;
  manager: string;
}

export interface Employee {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  jobTitle: string;
  department: string;
  manager: string;
  location: string;
  employmentStatus: "Active" | "On Leave" | "Contractor" | "Offboarded";
  startDate: string;
  notes: string;
}

export interface Asset {
  id: string;
  assetTag: string;
  assetName: string;
  category: AssetCategory;
  brand: string;
  model: string;
  serialNumber: string;
  purchaseDate: string;
  purchaseCost: number;
  supplier: string;
  warrantyStartDate: string;
  warrantyEndDate: string;
  status: AssetStatus;
  condition: AssetCondition;
  assignedEmployeeId?: string;
  assignedEmployee?: string;
  department: string;
  location: string;
  building: string;
  floor: string;
  notes: string;
  imageUrl: string;
  qrCodeValue: string;
  barcodeValue: string;
}

export interface Assignment {
  id: string;
  assetId: string;
  employeeId: string;
  assignedAt: string;
  dueAt: string;
  returnedAt?: string;
  assignmentNotes: string;
  returnCondition?: AssetCondition;
  status: "Active" | "Returned" | "Overdue";
}

export interface MaintenanceRecord {
  id: string;
  assetId: string;
  issueTitle: string;
  description: string;
  priority: Priority;
  technician: string;
  status: MaintenanceStatus;
  startDate: string;
  dueDate: string;
  completedDate?: string;
  cost: number;
  partsReplaced: string;
  notes: string;
}

export interface Warranty {
  id: string;
  assetId: string;
  vendor: string;
  contact: string;
  endDate: string;
  renewalStatus: "Not Started" | "Quoted" | "Approved" | "Declined";
}

export interface InventoryItem {
  id: string;
  itemName: string;
  category: string;
  quantity: number;
  minimumStockLevel: number;
  supplier: string;
  unitCost: number;
  location: string;
  lastRestockedDate: string;
}

export interface Notification {
  id: string;
  type: "Warranty expiring" | "Maintenance due" | "Low stock" | "Asset assigned" | "Asset returned" | "Asset damaged" | "Asset lost";
  title: string;
  body: string;
  createdAt: string;
  read: boolean;
}

export interface AuditLog {
  id: string;
  action: string;
  entityType: string;
  entityName: string;
  user: string;
  timestamp: string;
  details: string;
}
