<?php
require_once __DIR__.'/../lib/bootstrap.php';
endpoint(function($method){requireMethod($method,'POST');$u=actor();query('DELETE FROM auth_tokens WHERE id=?',[$u['token_id']]);return ['signed_out'=>true];});
