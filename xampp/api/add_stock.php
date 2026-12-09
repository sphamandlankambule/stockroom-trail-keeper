<?php
require_once __DIR__.'/../services/stock.php';
endpoint(function($method){requireMethod($method,'POST');return addStock(actor(),body());});
