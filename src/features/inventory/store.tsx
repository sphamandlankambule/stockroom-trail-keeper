import { createContext, useContext, useState, type ReactNode } from 'react';
import { seedStock, seedMovements, initialCategories, initialDepartments, initialFinancialYears, type FinancialYear, type DemoMember, type Role, type StockItem, type Movement } from './model';
function useInventoryState() {
 const [stock,setStock]=useState<StockItem[]>(seedStock);
 const [movements,setMovements]=useState<Movement[]>(seedMovements);
 const [year,setYear]=useState('2026-2027');
 const [department,setDepartment]=useState('All departments');
 const [categories,setCategories]=useState(initialCategories);
 const [departments,setDepartments]=useState(initialDepartments);
 const [financialYears,setFinancialYears]=useState<FinancialYear[]>(initialFinancialYears);
 const [currency,setCurrency]=useState('USD');
 const [workspace,setWorkspace]=useState('Stockroom');
 const [members,setMembers]=useState<DemoMember[]>([
  {id:'demo-admin',name:'Alex Morgan',email:'alex@example.com',department:'Administration',active:true},
  {id:'demo-keeper',name:'Sarah Wilson',email:'sarah@example.com',department:'Operations',active:true},
  {id:'demo-staff',name:'James Carter',email:'james@example.com',department:'Finance',active:true},
 ]);
 const [memberRoles,setMemberRoles]=useState<Record<string,Role>>({'demo-admin':'Admin','demo-keeper':'Store Keeper','demo-staff':'Staff/Receiver'});
 return {financialYears,setFinancialYears,currency,setCurrency,workspace,setWorkspace,members,setMembers,memberRoles,setMemberRoles,stock,setStock,movements,setMovements,year,setYear,department,setDepartment,categories,setCategories,departments,setDepartments};
}
const InventoryContext=createContext<ReturnType<typeof useInventoryState> | null>(null);
export function InventoryProvider({children}:{children:ReactNode}) { const state=useInventoryState(); return <InventoryContext.Provider value={state}>{children}</InventoryContext.Provider>; }
export function useInventory() { const state=useContext(InventoryContext); if(!state) throw new Error('Inventory provider is required'); return state; }
