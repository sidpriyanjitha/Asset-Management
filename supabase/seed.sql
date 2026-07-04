insert into departments (name, manager, budget_code) values
('Information Technology','Maya Chen','IT-4401'),('Finance','Oscar Hill','FIN-1180'),('People & Culture','Priya Nair','HR-2290'),('Facilities','Noah Evans','FAC-3312'),('Clinical Operations','Amelia Stone','CLN-2044'),('Library Services','Grace Turner','LIB-1072');

insert into locations (name, building, floor, responsible_manager) values
('Civic HQ','North Tower','12','Maya Chen'),('Innovation Campus','Learning Hub','3','Oscar Hill'),('Riverside Clinic','Care Wing','1','Amelia Stone'),('Operations Depot','Warehouse A','Ground','Noah Evans'),('Remote Workforce','Distributed','N/A','Priya Nair');

insert into suppliers (name, contact_name, email, phone) values
('TechSource','Liam Ford','support@techsource.demo','1300 100 200'),('BlueRock IT','Sara Mills','help@bluerock.demo','1300 200 300'),('Northstar Systems','Ethan Cole','care@northstar.demo','1300 300 400'),('Civic Procurement','Olivia Marsh','orders@civicproc.demo','1300 400 500'),('MedEquip Digital','Zara Shaw','support@medequip.demo','1300 500 600');

insert into employees (full_name,email,phone,job_title,department_id,manager,location_id,employment_status,start_date,notes)
select 'Demo Employee ' || gs, 'employee' || gs || '@assetforge.demo', '+61 4' || lpad(gs::text, 8, '0'), case when gs % 4 = 0 then 'Service Desk Analyst' when gs % 4 = 1 then 'Finance Officer' when gs % 4 = 2 then 'Clinical Coordinator' else 'Systems Analyst' end, (select id from departments order by name limit 1 offset (gs % 6)), 'Maya Chen', (select id from locations order by name limit 1 offset (gs % 5)), 'Active', current_date - (gs * 30), 'Seeded employee for portfolio demo'
from generate_series(1,20) gs;

insert into assets (asset_tag,asset_name,category,brand,model,serial_number,purchase_date,purchase_cost,supplier_id,warranty_start_date,warranty_end_date,status,condition,assigned_employee_id,department_id,location_id,building,floor,notes,qr_code_value,barcode_value)
select 'AF-' || lpad((1000 + gs)::text, 5, '0'), 'Enterprise Asset ' || gs, (array['Laptop','Desktop','Monitor','Phone','Tablet','Printer','Server','Network Device','Accessory','Other'])[1 + (gs % 10)], (array['Dell','HP','Lenovo','Apple','Cisco','Samsung'])[1 + (gs % 6)], 'Model-' || gs, 'SN-SEED-' || gs, current_date - (gs * 18), 400 + (gs * 97), (select id from suppliers order by name limit 1 offset (gs % 5)), current_date - (gs * 18), current_date + ((gs - 12) * 21), (array['Available','Assigned','In Maintenance','Retired','Lost','Damaged'])[1 + (gs % 6)]::asset_status, (array['New','Excellent','Good','Fair','Poor'])[1 + (gs % 5)], (select id from employees order by full_name limit 1 offset (gs % 20)), (select id from departments order by name limit 1 offset (gs % 6)), (select id from locations order by name limit 1 offset (gs % 5)), 'Seed Building', (1 + (gs % 8))::text, 'Realistic seeded asset', 'assetforge://asset/AF-' || lpad((1000 + gs)::text, 5, '0'), '93400' || gs
from generate_series(1,50) gs;

insert into maintenance_records (asset_id,issue_title,description,priority,technician_id,status,start_date,due_date,cost,parts_replaced,notes)
select (select id from assets order by asset_tag limit 1 offset (gs % 50)), 'Seed maintenance ticket ' || gs, 'Diagnostics and service desk notes attached.', (array['Low','Medium','High','Critical'])[1 + (gs % 4)], (select id from employees order by full_name limit 1 offset (gs % 20)), (array['Open','In Progress','Waiting Parts','Completed','Cancelled'])[1 + (gs % 5)]::maintenance_status, current_date - gs, current_date + (gs % 12), 80 + (gs * 55), 'Battery, toner, or keyboard', 'Seeded maintenance record'
from generate_series(1,15) gs;

insert into notifications (type,title,body,read)
select (array['Warranty expiring','Maintenance due','Low stock','Asset assigned','Asset returned','Asset damaged','Asset lost'])[1 + (gs % 7)], 'Seed notification ' || gs, 'Operational alert generated from seed data.', gs % 3 = 0
from generate_series(1,20) gs;

insert into audit_logs (action,entity_type,entity_name,details)
select (array['Asset created','Asset updated','Asset assigned','Asset returned','Maintenance created','Warranty updated','Inventory adjusted','Employee created'])[1 + (gs % 8)], (array['Asset','Employee','Maintenance','Warranty','Inventory'])[1 + (gs % 5)], 'Seed entity ' || gs, jsonb_build_object('source','seed','sequence',gs)
from generate_series(1,30) gs;

insert into inventory_items (item_name,category,quantity,minimum_stock_level,supplier_id,unit_cost,location_id,last_restocked_date)
select item, 'Consumable', 5 + gs * 4, 10, (select id from suppliers order by name limit 1 offset (gs % 5)), 25 + gs * 12, (select id from locations order by name limit 1 offset (gs % 5)), current_date - gs
from unnest(array['Keyboard','Mouse','Docking station','Cable','SSD','RAM','Printer ink','Laptop charger','Headset']) with ordinality as t(item, gs);
