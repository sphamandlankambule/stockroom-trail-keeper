<?php
if(PHP_SAPI!=='cli'){http_response_code(404);exit;}
require_once __DIR__.'/../lib/bootstrap.php';
if($argc!==3){fwrite(STDERR,"Usage: php bin/create-admin.php admin@example.com \"Admin Name\"\nPassword is read from STOCKROOM_ADMIN_PASSWORD.\n");exit(1);}
$password=getenv('STOCKROOM_ADMIN_PASSWORD');
if(!$password||strlen($password)<12||strlen($password)>200||!filter_var($argv[1],FILTER_VALIDATE_EMAIL)){fwrite(STDERR,"Provide a valid email and a 12–200 character password via STOCKROOM_ADMIN_PASSWORD.\n");exit(1);}
try{atomic(function()use($argv,$password){if(query('SELECT COUNT(*) FROM users')->fetchColumn()>0)throw new ApiError('Bootstrap is only permitted on an empty users table.');query('INSERT INTO users(email,password_hash) VALUES(?,?)',[strtolower($argv[1]),password_hash($password,PASSWORD_DEFAULT)]);$id=(int)db()->lastInsertId();query('INSERT INTO profiles(user_id,display_name) VALUES(?,?)',[$id,$argv[2]]);query("INSERT INTO user_roles(user_id,role_id) SELECT ?,id FROM roles WHERE name='Admin'",[$id]);audit($id,'BOOTSTRAP_ADMIN','user',$id);});echo "Administrator created. Remove the bootstrap script from the web server.\n";}catch(Throwable $e){fwrite(STDERR,$e->getMessage()."\n");exit(1);}
