<?php
require_once __DIR__.'/../lib/bootstrap.php';
endpoint(function($method){requireMethod($method,'GET');$u=actor();unset($u['token_id']);return $u;});
