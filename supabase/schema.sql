create extension if not exists "uuid-ossp";

create type user_role as enum ('Admin', 'IT Manager', 'Technician', 'Employee');
create type asset_status as enum ('Available', 'Assigned', 'In Maintenance', 'Retired', 'Lost', 'Damaged');
create type maintenance_status as enum ('Open', 'In Progress', 'Waiting Parts', 'Completed', 'Cancelled');

create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  role user_role not null default 'Employee',
  avatar_url text,
  created_at timestamptz not null default now()
);

create table departments (
  id uuid primary key default uuid_generate_v4(),
  name text not null unique,
  manager text not null,
  budget_code text not null,
  created_at timestamptz not null default now()
);

create table locations (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  building text not null,
  floor text not null,
  responsible_manager text not null,
  created_at timestamptz not null default now()
);

create table employees (
  id uuid primary key default uuid_generate_v4(),
  full_name text not null,
  email text not null unique,
  phone text,
  job_title text not null,
  department_id uuid references departments(id),
  manager text,
  location_id uuid references locations(id),
  employment_status text not null default 'Active',
  start_date date,
  notes text,
  created_at timestamptz not null default now()
);

create table suppliers (
  id uuid primary key default uuid_generate_v4(),
  name text not null unique,
  contact_name text,
  email text,
  phone text,
  created_at timestamptz not null default now()
);

create table assets (
  id uuid primary key default uuid_generate_v4(),
  asset_tag text not null unique,
  asset_name text not null,
  category text not null,
  brand text,
  model text,
  serial_number text unique,
  purchase_date date,
  purchase_cost numeric(12,2) not null default 0,
  supplier_id uuid references suppliers(id),
  warranty_start_date date,
  warranty_end_date date,
  status asset_status not null default 'Available',
  condition text not null default 'Good',
  assigned_employee_id uuid references employees(id),
  department_id uuid references departments(id),
  location_id uuid references locations(id),
  building text,
  floor text,
  notes text,
  image_path text,
  qr_code_value text,
  barcode_value text,
  deleted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table asset_assignments (
  id uuid primary key default uuid_generate_v4(),
  asset_id uuid not null references assets(id),
  employee_id uuid not null references employees(id),
  assigned_at timestamptz not null default now(),
  due_at timestamptz,
  returned_at timestamptz,
  assignment_notes text,
  return_condition text,
  status text not null default 'Active',
  signature_path text
);

create table maintenance_records (
  id uuid primary key default uuid_generate_v4(),
  asset_id uuid not null references assets(id),
  issue_title text not null,
  description text,
  priority text not null default 'Medium',
  technician_id uuid references employees(id),
  status maintenance_status not null default 'Open',
  start_date date,
  due_date date,
  completed_date date,
  cost numeric(12,2) not null default 0,
  parts_replaced text,
  notes text,
  created_at timestamptz not null default now()
);

create table warranties (
  id uuid primary key default uuid_generate_v4(),
  asset_id uuid not null references assets(id),
  vendor text not null,
  contact_details text,
  renewal_status text not null default 'Not Started',
  document_path text,
  created_at timestamptz not null default now()
);

create table inventory_items (
  id uuid primary key default uuid_generate_v4(),
  item_name text not null,
  category text not null,
  quantity integer not null default 0,
  minimum_stock_level integer not null default 0,
  supplier_id uuid references suppliers(id),
  unit_cost numeric(12,2) not null default 0,
  location_id uuid references locations(id),
  last_restocked_date date
);

create table inventory_transactions (
  id uuid primary key default uuid_generate_v4(),
  inventory_item_id uuid not null references inventory_items(id),
  transaction_type text not null,
  quantity_delta integer not null,
  note text,
  created_by uuid references profiles(id),
  created_at timestamptz not null default now()
);

create table notifications (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references profiles(id),
  type text not null,
  title text not null,
  body text,
  read boolean not null default false,
  created_at timestamptz not null default now()
);

create table audit_logs (
  id uuid primary key default uuid_generate_v4(),
  action text not null,
  entity_type text not null,
  entity_name text not null,
  user_id uuid references profiles(id),
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table documents (
  id uuid primary key default uuid_generate_v4(),
  entity_type text not null,
  entity_id uuid not null,
  file_name text not null,
  storage_path text not null,
  content_type text,
  uploaded_by uuid references profiles(id),
  created_at timestamptz not null default now()
);

create index idx_assets_status on assets(status);
create index idx_assets_category on assets(category);
create index idx_assets_warranty_end on assets(warranty_end_date);
create index idx_assets_department on assets(department_id);
create index idx_assignments_asset on asset_assignments(asset_id);
create index idx_maintenance_due on maintenance_records(due_date, status);
create index idx_notifications_unread on notifications(user_id, read);
create index idx_audit_entity on audit_logs(entity_type, entity_name);

alter table profiles enable row level security;
alter table departments enable row level security;
alter table locations enable row level security;
alter table employees enable row level security;
alter table suppliers enable row level security;
alter table assets enable row level security;
alter table asset_assignments enable row level security;
alter table maintenance_records enable row level security;
alter table warranties enable row level security;
alter table inventory_items enable row level security;
alter table inventory_transactions enable row level security;
alter table notifications enable row level security;
alter table audit_logs enable row level security;
alter table documents enable row level security;

create policy "authenticated read profiles" on profiles for select to authenticated using (true);
create policy "authenticated read reference" on departments for select to authenticated using (true);
create policy "authenticated read locations" on locations for select to authenticated using (true);
create policy "authenticated read employees" on employees for select to authenticated using (true);
create policy "authenticated read suppliers" on suppliers for select to authenticated using (true);
create policy "authenticated read assets" on assets for select to authenticated using (deleted_at is null);
create policy "authenticated read assignments" on asset_assignments for select to authenticated using (true);
create policy "authenticated read maintenance" on maintenance_records for select to authenticated using (true);
create policy "authenticated read warranties" on warranties for select to authenticated using (true);
create policy "authenticated read inventory" on inventory_items for select to authenticated using (true);
create policy "authenticated read notifications" on notifications for select to authenticated using (user_id = auth.uid() or user_id is null);
create policy "authenticated read audit" on audit_logs for select to authenticated using (true);
create policy "authenticated read documents" on documents for select to authenticated using (true);

create policy "managers write assets" on assets for all to authenticated
using (exists (select 1 from profiles where id = auth.uid() and role in ('Admin', 'IT Manager', 'Technician')))
with check (exists (select 1 from profiles where id = auth.uid() and role in ('Admin', 'IT Manager', 'Technician')));

create policy "managers write operations" on maintenance_records for all to authenticated
using (exists (select 1 from profiles where id = auth.uid() and role in ('Admin', 'IT Manager', 'Technician')))
with check (exists (select 1 from profiles where id = auth.uid() and role in ('Admin', 'IT Manager', 'Technician')));
