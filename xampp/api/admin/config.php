<?php
require_once __DIR__.'/../../lib/bootstrap.php';
endpoint(function($method){
 $u=actor();allow($u,['Admin']);$tables=['categories','departments','suppliers','financial_years'];$d=$method==='GET'?$_GET:body();$entity=text($d,'entity',30);
 if($entity==='settings'){
  if($method==='GET')return query('SELECT * FROM system_settings')->fetchAll();requireMethod($method,'POST');$key=text($d,'key',80);if(!in_array($key,['workspace_name','currency'],true))throw new ApiError('Unsupported setting.');$value=text($d,'value',180);
  if($key==='currency'&&!in_array($value,['USD','EUR','GBP','ZAR','KES','UGX','TZS','NGN','GHS','INR','CAD','AUD'],true))throw new ApiError('Unsupported reporting currency.');
  return atomic(function()use($u,$key,$value){query('INSERT INTO system_settings(setting_key,setting_value) VALUES(?,?) ON DUPLICATE KEY UPDATE setting_value=VALUES(setting_value)',[$key,json_encode($value)]);audit((int)$u['id'],'UPDATE_SETTING','settings',null,null,[$key=>$value]);return ['saved'=>true];});
 }
 if(!in_array($entity,$tables,true))throw new ApiError('Unknown configuration entity.');
 if($method==='GET')return query("SELECT * FROM $entity ORDER BY id DESC LIMIT 500")->fetchAll();
 if(!in_array($method,['POST','PATCH','DELETE'],true))throw new ApiError('Method not allowed.',405);
 if($method==='DELETE'){
  if(!in_array($entity,['categories','departments'],true))throw new ApiError('Deletion is only supported for categories and departments.');$id=positiveInt($d,'id');
  return atomic(function()use($u,$entity,$id){$before=query("SELECT * FROM $entity WHERE id=? FOR UPDATE",[$id])->fetch();if(!$before)throw new ApiError('Group not found.',404);$field=$entity==='categories'?'category_id':'department_id';if(query("SELECT id FROM stock_batches WHERE $field=? LIMIT 1",[$id])->fetch())throw new ApiError('This group is linked to inventory. Keep it to preserve records.',409);if($entity==='departments'&&(query('SELECT user_id FROM profiles WHERE department_id=? LIMIT 1',[$id])->fetch()||query('SELECT id FROM stock_transactions WHERE department_id=? LIMIT 1',[$id])->fetch()))throw new ApiError('This department is linked to accounts or transactions.',409);query("DELETE FROM $entity WHERE id=?",[$id]);audit((int)$u['id'],'DELETE_GROUP',$entity,$id,$before,null);return ['deleted'=>true];});
 }
 $name=text($d,'name',$entity==='financial_years'?20:120);
 return atomic(function()use($u,$d,$method,$entity,$name){$id=$method==='PATCH'?positiveInt($d,'id'):null;if($id&&!query("SELECT id FROM $entity WHERE id=? FOR UPDATE",[$id])->fetch())throw new ApiError('Configuration record not found.',404);
 if($entity==='financial_years'){
  if($method==='PATCH'){query('UPDATE financial_years SET name=?,is_closed=? WHERE id=?',[$name,($d['is_closed']??false)?1:0,$id]);}
  else{$start=text($d,'start_date',10);$end=text($d,'end_date',10);$valid=function($v){$date=DateTimeImmutable::createFromFormat('!Y-m-d',$v);return $date&&$date->format('Y-m-d')===$v;};if(!$valid($start)||!$valid($end)||$start>$end)throw new ApiError('Invalid financial year dates.');$overlap=query('SELECT id FROM financial_years WHERE start_date<=? AND end_date>=? FOR UPDATE',[$end,$start])->fetch();if($overlap)throw new ApiError('Financial years cannot overlap.');query('INSERT INTO financial_years(name,start_date,end_date) VALUES(?,?,?)',[$name,$start,$end]);$id=(int)db()->lastInsertId();}
 }elseif($id){query("UPDATE $entity SET name=? WHERE id=?",[$name,$id]);}else{query("INSERT INTO $entity(name) VALUES(?)",[$name]);$id=(int)db()->lastInsertId();}audit((int)$u['id'],'CONFIGURE','configuration',$id,null,['entity'=>$entity,'name'=>$name]);return ['id'=>$id];});
});
