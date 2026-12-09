<?php
// Copy to config.local.php on your server. Do not commit real passwords.
return [
  'db_host' => '127.0.0.1',
  'db_port' => 3306,
  'db_name' => 'stockroom',
  'db_user' => 'root',
  'db_password' => '', // XAMPP's initial local default; change before exposing to a network.
  'allowed_origin' => 'http://localhost:8080', // Exact origin of your frontend; no trailing slash.
];
