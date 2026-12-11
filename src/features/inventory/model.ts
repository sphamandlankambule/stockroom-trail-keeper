export type Role = 'Admin' | 'Store Keeper' | 'Staff/Receiver';
export type ItemStatus = 'In Stock' | 'Issued' | 'Under Maintenance' | 'Decommissioned';
export interface StockItem { id: string; name: string; sku: string; category: string; department: string; supplier: string; year: string; quantity: number; threshold: number; cost: number; serialized: boolean; serials: string[]; status: ItemStatus; }
export interface Movement { id: string; itemId: string; item: string; type: 'Stock In' | 'Stock Out'; quantity: number; department: string; year: string; date: string; person: string; giverSignature?: string; receiverSignature?: string; deviceTime?: string; }
export const years = ['2026-2027', '2025-2026', '2024-2025'];
export const initialDepartments = ['Information Technology', 'Administration', 'Finance', 'Operations', 'Human Resources'];
export const initialCategories = ['Electronics', 'Office Supplies', 'Furniture', 'Equipment'];
export const seedStock: StockItem[] = [
 {id:'IT-001',name:'Dell Latitude 5440',sku:'ELC-001',category:'Electronics',department:'Information Technology',supplier:'Dell Technologies',year:'2026-2027',quantity:24,threshold:5,cost:890,serialized:true,serials:Array.from({length:24},(_,i)=>`DL-5440-${1001+i}`),status:'In Stock'},
 {id:'IT-002',name:'HP LaserJet Pro M404',sku:'ELC-002',category:'Electronics',department:'Administration',supplier:'HP Enterprise',year:'2026-2027',quantity:3,threshold:5,cost:320,serialized:true,serials:['HP-404-001','HP-404-002','HP-404-003'],status:'In Stock'},
 {id:'IT-003',name:'A4 Copy Paper · 500 sheets',sku:'OFF-001',category:'Office Supplies',department:'Administration',supplier:'Office Depot',year:'2026-2027',quantity:18,threshold:25,cost:6,serialized:false,serials:[],status:'In Stock'},
 {id:'IT-004',name:'Ergonomic Office Chair',sku:'FUR-001',category:'Furniture',department:'Human Resources',supplier:'Herman Miller',year:'2026-2027',quantity:32,threshold:8,cost:245,serialized:false,serials:[],status:'In Stock'},
 {id:'IT-005',name:'Logitech MX Master 3S',sku:'ELC-003',category:'Electronics',department:'Information Technology',supplier:'Logitech',year:'2026-2027',quantity:45,threshold:10,cost:85,serialized:false,serials:[],status:'In Stock'},
 {id:'IT-006',name:'Toner Cartridge · HP 58A',sku:'OFF-002',category:'Office Supplies',department:'Finance',supplier:'Office Depot',year:'2026-2027',quantity:4,threshold:10,cost:72,serialized:false,serials:[],status:'In Stock'},
 {id:'IT-007',name:'Standing Desk',sku:'FUR-002',category:'Furniture',department:'Operations',supplier:'FlexiSpot',year:'2026-2027',quantity:16,threshold:4,cost:380,serialized:false,serials:[],status:'In Stock'},
 {id:'IT-008',name:'Epson EB-X49 Projector',sku:'EQP-001',category:'Equipment',department:'Operations',supplier:'Epson',year:'2026-2027',quantity:8,threshold:2,cost:540,serialized:true,serials:Array.from({length:8},(_,i)=>`EP-X49-${101+i}`),status:'In Stock'},
 {id:'IT-009',name:'USB-C Docking Station',sku:'ELC-004',category:'Electronics',department:'Information Technology',supplier:'Dell Technologies',year:'2026-2027',quantity:28,threshold:8,cost:120,serialized:false,serials:[],status:'In Stock'},
 {id:'IT-010',name:'Notebooks · A5 ruled',sku:'OFF-003',category:'Office Supplies',department:'Finance',supplier:'Office Depot',year:'2026-2027',quantity:120,threshold:30,cost:3,serialized:false,serials:[],status:'In Stock'},
 {id:'IT-012',name:'HDMI Cable · 2m',sku:'ELC-006',category:'Electronics',department:'Information Technology',supplier:'Office Depot',year:'2026-2027',quantity:0,threshold:10,cost:12,serialized:false,serials:[],status:'In Stock'},
 {id:'IT-011',name:'Dell Latitude 5430',sku:'ELC-005',category:'Electronics',department:'Information Technology',supplier:'Dell Technologies',year:'2025-2026',quantity:12,threshold:5,cost:780,serialized:true,serials:Array.from({length:12},(_,i)=>`DL-5430-${101+i}`),status:'In Stock'},
];
export const seedMovements: Movement[] = [
 {id:'TXN-1028',itemId:'IT-001',item:'Dell Latitude 5440',type:'Stock In',quantity:24,department:'Information Technology',year:'2026-2027',date:'2026-12-09T09:30:00Z',person:'Alex Morgan'},
 {id:'TXN-1027',itemId:'IT-004',item:'Ergonomic Office Chair',type:'Stock Out',quantity:6,department:'Human Resources',year:'2026-2027',date:'2026-12-09T08:45:00Z',person:'Sarah Wilson'},
 {id:'TXN-1026',itemId:'IT-003',item:'A4 Copy Paper · 500 sheets',type:'Stock Out',quantity:12,department:'Administration',year:'2026-2027',date:'2026-12-08T14:20:00Z',person:'James Carter'},
 {id:'TXN-1025',itemId:'IT-009',item:'USB-C Docking Station',type:'Stock In',quantity:28,department:'Information Technology',year:'2026-2027',date:'2026-12-08T11:15:00Z',person:'Alex Morgan'},
 {id:'TXN-1024',itemId:'IT-006',item:'Toner Cartridge · HP 58A',type:'Stock Out',quantity:8,department:'Finance',year:'2026-2027',date:'2026-12-07T10:00:00Z',person:'Emma Davis'},
 ...[['07',42,18],['08',58,31],['09',37,26],['10',64,40],['11',49,35]].flatMap(([m,i,o],n)=>[{id:`TXN-10${n}0`,itemId:'IT-005',item:'Logitech MX Master 3S',type:'Stock In' as const,quantity:Number(i),department:'Information Technology',year:'2026-2027',date:`2026-${m}-15T10:00:00Z`,person:'Alex Morgan'},{id:`TXN-10${n}1`,itemId:'IT-005',item:'Logitech MX Master 3S',type:'Stock Out' as const,quantity:Number(o),department:'Information Technology',year:'2026-2027',date:`2026-${m}-20T10:00:00Z`,person:'Sarah Wilson'}]),
];
export function canManageUsers(role: Role) { return role === 'Admin'; }
export function canMoveStock(role: Role) { return role === 'Admin' || role === 'Store Keeper'; }
export const statusFilters: string[] = ['All statuses', 'In Stock', 'Low stock', 'Out of stock', 'Under Maintenance', 'Decommissioned'];
export function isOutOfStock(item: StockItem) { return item.quantity === 0; }
export function matchesStatusFilter(item: StockItem, status: string) {
 if (status === 'All statuses') return true;
 if (status === 'Low stock') return item.quantity <= item.threshold;
 if (status === 'Out of stock') return isOutOfStock(item);
 return item.status === status;
}
export function scopeStock(stock: StockItem[], year: string, department: string) { return stock.filter(i=>i.year===year && (department==='All departments' || i.department===department)); }
export function validateSerials(serials: string[], quantity: number, stock: StockItem[]) {
 if(serials.length!==quantity) return 'Enter one serial number for each item.';
 const normalized=serials.map(s=>s.trim().toUpperCase());
 if(normalized.some(s=>!s)) return 'Serial numbers cannot be empty.';
 if(new Set(normalized).size!==normalized.length) return 'Duplicate serial numbers in this batch.';
 const existing=new Set(stock.flatMap(i=>i.serials.map(s=>s.toUpperCase())));
 if(normalized.some(s=>existing.has(s))) return 'A serial number already exists in inventory.';
 return null;
}
export function validateDispatch(item: StockItem, quantity: number, year: string, department: string, giver: string, receiver: string, selectedSerials: string[] = []) {
 if(item.year!==year || item.department!==department) return 'The batch must match the financial year and department.';
 if(item.status!=='In Stock') return 'Only in-stock items can be dispatched.';
 if(!Number.isInteger(quantity) || quantity<1 || quantity>item.quantity) return 'Quantity exceeds available stock or is invalid.';
 if(!giver || !receiver) return 'Both giver and receiver signatures are required.';
 if(item.serialized && (selectedSerials.length!==quantity || new Set(selectedSerials).size!==quantity || selectedSerials.some(s=>!item.serials.includes(s)))) return 'Select one available serial number per item.';
 return null;
}
export const money = (n: number, currency = 'USD') => new Intl.NumberFormat('en-US',{style:'currency',currency,maximumFractionDigits:0}).format(n);

export interface FinancialYear { name: string; start: string; end: string; }
export interface DemoMember { id: string; name: string; email: string; department: string; active: boolean; }
export const initialFinancialYears: FinancialYear[] = years.map(name => ({name, start: `${name.slice(0,4)}-07-01`, end: `${name.slice(5)}-06-30`}));
export const reportingCurrencies = ['USD', 'EUR', 'GBP', 'ZAR', 'KES', 'UGX', 'TZS', 'NGN', 'GHS', 'INR', 'CAD', 'AUD'];
export function validateFinancialYear(year: FinancialYear, existing: FinancialYear[]) {
 const validDate = (s: string) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s)) && new Date(s).toISOString().slice(0,10) === s;
 if (!year.name.trim() || year.name.length > 20) return 'Enter a financial year name of up to 20 characters.';
 if (!validDate(year.start) || !validDate(year.end) || year.start > year.end) return 'Enter valid start and end dates.';
 if (existing.some(y => y.name.toLowerCase() === year.name.trim().toLowerCase())) return 'This financial year already exists.';
 if (existing.some(y => y.start <= year.end && y.end >= year.start)) return 'Financial years cannot overlap.';
 return null;
}
export function validateDirectoryName(name: string, list: string[], previous?: string) {
 if (!name.trim() || name.trim().length > 120) return 'Enter a name of up to 120 characters.';
 if (list.some(n => n !== previous && n.toLowerCase() === name.trim().toLowerCase())) return 'This name already exists.';
 return null;
}
export function directoryInUse(kind: 'Categories'|'Departments', name: string, stock: StockItem[], movements: Movement[], members: DemoMember[]) {
 return stock.some(i => (kind === 'Categories' ? i.category : i.department) === name) || (kind === 'Departments' && (movements.some(m => m.department === name) || members.some(m => m.department === name)));
}
export function validateMemberCreation(role: Role, member: DemoMember, password: string, assignedRole: Role, members: DemoMember[]) {
 if (!canManageUsers(role)) return 'Only administrators can create users.';
 if (!member.name.trim() || member.name.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(member.email)) return 'Enter a name and valid email.';
 if (members.some(m => m.email.toLowerCase() === member.email.toLowerCase())) return 'This email already exists.';
 if (password.length < 12 || password.length > 200) return 'Passwords must contain 12–200 characters.';
 if (assignedRole === 'Staff/Receiver' && !member.department) return 'Staff/Receiver requires a department.';
 return null;
}
export function validateMemberAction(role: Role, actorId: string, targetId: string) {
 if (!canManageUsers(role)) return 'Only administrators can manage users.';
 if (actorId === targetId) return 'Use another administrator to change your own access.';
 return null;
}
