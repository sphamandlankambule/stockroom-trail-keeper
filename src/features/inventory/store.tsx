import { createContext, useContext, useState, type ReactNode } from 'react';
import { seedStock, seedMovements, initialCategories, initialDepartments, type StockItem, type Movement } from './model';
function useInventoryState() {
 const [stock,setStock]=useState<StockItem[]>(seedStock);
 const [movements,setMovements]=useState<Movement[]>(seedMovements);
 const [year,setYear]=useState('2026-2027');
 const [department,setDepartment]=useState('All departments');
 const [categories,setCategories]=useState(initialCategories);
 const [departments,setDepartments]=useState(initialDepartments);
 return {stock,setStock,movements,setMovements,year,setYear,department,setDepartment,categories,setCategories,departments,setDepartments};
}
const InventoryContext=createContext<ReturnType<typeof useInventoryState> | null>(null);
export function InventoryProvider({children}:{children:ReactNode}) { const state=useInventoryState(); return <InventoryContext.Provider value={state}>{children}</InventoryContext.Provider>; }
export function useInventory() { const state=useContext(InventoryContext); if(!state) throw new Error('Inventory provider is required'); return state; }
