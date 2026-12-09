<?php
require_once __DIR__.'/../lib/bootstrap.php';
endpoint(function($method){requireMethod($method,'GET');$u=actor();allow($u,['Admin']);$page=max(1,nonnegativeInt($_GET,'page',1));$offset=($page-1)*50;return query("SELECT a.*,p.display_name AS actor FROM audit_logs a LEFT JOIN profiles p ON p.user_id=a.actor_id ORDER BY a.id DESC LIMIT 50 OFFSET $offset")->fetchAll();});
