import { describe, it, expect } from 'vitest';
import { validateFinancialYear, initialFinancialYears, validateDirectoryName, directoryInUse, validateMemberCreation, validateMemberAction, money, type DemoMember } from './model';
const member:DemoMember={id:'new',name:'New Member',email:'new@example.com',department:'Finance',active:true};
describe('management rules',()=>{
 it('creates a separate financial year',()=>expect(validateFinancialYear({name:'2027-2028',start:'2027-07-01',end:'2028-06-30'},initialFinancialYears)).toBeNull());
 it('rejects overlapping financial years',()=>expect(validateFinancialYear({name:'Overlap',start:'2027-06-30',end:'2028-06-30'},initialFinancialYears)).toBe('Financial years cannot overlap.'));
 it('rejects invalid calendar dates',()=>expect(validateFinancialYear({name:'Invalid',start:'2027-02-30',end:'2028-06-30'},[])).not.toBeNull());
 it('uses reporting currency without changing amounts',()=>expect(money(100,'EUR')).toBe('€100'));
 it('allows renaming a group while rejecting duplicate names',()=>{expect(validateDirectoryName('New name',['Old name'],'Old name')).toBeNull();expect(validateDirectoryName('Finance',['Finance','Operations'],'Operations')).not.toBeNull();});
 it('allows deleting unused categories and departments',()=>{expect(directoryInUse('Categories','Unused',[],[],[])).toBe(false);expect(directoryInUse('Departments','Unused',[],[],[])).toBe(false);});
 it('protects departments referenced by users',()=>expect(directoryInUse('Departments','Finance',[],[],[member])).toBe(true));
 it('allows admins to create users only',()=>{expect(validateMemberCreation('Admin',member,'long-password-123','Staff/Receiver',[])).toBeNull();expect(validateMemberCreation('Store Keeper',member,'long-password-123','Staff/Receiver',[])).toBe('Only administrators can create users.');});
 it('allows admin activation deactivation and deletion of other accounts',()=>expect(validateMemberAction('Admin','actor','target')).toBeNull());
 it('rejects non-admin activation deactivation and deletion',()=>expect(validateMemberAction('Staff/Receiver','actor','target')).toBe('Only administrators can manage users.'));
 it('protects administrators from changing their own access',()=>expect(validateMemberAction('Admin','actor','actor')).not.toBeNull());
});
