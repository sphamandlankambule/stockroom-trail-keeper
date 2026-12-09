<?php
require_once __DIR__.'/../lib/bootstrap.php';
endpoint(function($method){requireMethod($method,'GET');actor();return ['departments'=>query('SELECT * FROM departments WHERE active=1')->fetchAll(),'categories'=>query('SELECT * FROM categories WHERE active=1')->fetchAll(),'suppliers'=>query('SELECT * FROM suppliers')->fetchAll(),'financial_years'=>query('SELECT * FROM financial_years ORDER BY start_date DESC')->fetchAll()];});
