import { describe, expect, it } from 'vitest';
import { canManageUsers, canMoveStock, scopeStock, validateSerials, validateDispatch, seedStock, type StockItem } from './model';
const laptop = seedStock[0];
if (!laptop) throw new Error('Missing test batch');
const item: StockItem = laptop;
describe('Inventory business rules',()=>{
 it('only Admin can provision users',()=>{expect(canManageUsers('Admin')).toBe(true);expect(canManageUsers('Store Keeper')).toBe(false);expect(canManageUsers('Staff/Receiver')).toBe(false);});
 it('Store Keeper can move stock but Staff/Receiver cannot',()=>{expect(canMoveStock('Store Keeper')).toBe(true);expect(canMoveStock('Staff/Receiver')).toBe(false);});
 it('separates inventory by financial year',()=>{const result=scopeStock(seedStock,'2025-2026','All departments');expect(result.map(i=>i.id)).toEqual(['IT-011']);});
 it('separates inventory by department',()=>{expect(scopeStock(seedStock,'2026-2027','Finance').map(i=>i.id)).toEqual(['IT-006','IT-010']);});
 it('requires a unique serial for each received unit',()=>{expect(validateSerials(['NEW-1'],2,seedStock)).not.toBeNull();expect(validateSerials(['NEW-1','new-1'],2,seedStock)).not.toBeNull();expect(validateSerials(['NEW-1','NEW-2'],2,seedStock)).toBeNull();});
 it('rejects serials already present in any financial year',()=>{expect(validateSerials(['DL-5430-101'],1,seedStock)).toBe('A serial number already exists in inventory.');});
 it('requires both giver and receiver signatures',()=>{expect(validateDispatch(item,1,item.year,item.department,'','receiver',['DL-5440-1001'])).toBe('Both giver and receiver signatures are required.');expect(validateDispatch(item,1,item.year,item.department,'giver','',['DL-5440-1001'])).toBe('Both giver and receiver signatures are required.');});
 it('prevents dispensing more than the batch balance',()=>{expect(validateDispatch(item,25,item.year,item.department,'giver','receiver')).toBe('Quantity exceeds available stock or is invalid.');});
 it('requires dispatch financial year and department to match the batch',()=>{expect(validateDispatch(item,1,'2025-2026',item.department,'giver','receiver')).not.toBeNull();expect(validateDispatch(item,1,item.year,'Finance','giver','receiver')).not.toBeNull();});
 it('only dispenses available serialized items',()=>{expect(validateDispatch(item,1,item.year,item.department,'giver','receiver',['DL-5440-1001'])).toBeNull();expect(validateDispatch(item,1,item.year,item.department,'giver','receiver',['NOT-AVAILABLE'])).not.toBeNull();});
 it('cannot dispatch maintenance or decommissioned items',()=>{expect(validateDispatch({...item,status:'Under Maintenance'},1,item.year,item.department,'giver','receiver',['DL-5440-1001'])).not.toBeNull();expect(validateDispatch({...item,status:'Decommissioned'},1,item.year,item.department,'giver','receiver',['DL-5440-1001'])).not.toBeNull();});
});
