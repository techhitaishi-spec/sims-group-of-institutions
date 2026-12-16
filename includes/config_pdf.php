<?php session_start();
/** Developer: Sai **/
date_default_timezone_set("Asia/Kolkata");  // Time Zone in India
header("Cache-Control: no-cache, must-revalidate"); // HTTP/1.1
header("Expires: Sat, 26 Jul 1997 05:00:00 GMT"); // Date in the past
//DATABASE CONFIGURATION
$db_host = getenv('SIMS_PDF_DB_HOST');
$db_user = getenv('SIMS_PDF_DB_USER');
$db_pass = getenv('SIMS_PDF_DB_PASSWORD');
$db_name = getenv('SIMS_PDF_DB_NAME');
if ($db_host === false || $db_user === false || $db_pass === false || $db_name === false) {
	throw new RuntimeException('SIMS_PDF_DB_HOST, SIMS_PDF_DB_USER, SIMS_PDF_DB_PASSWORD, and SIMS_PDF_DB_NAME must be set.');
}
if($_SERVER['HTTP_HOST'] == "localhost" || $_SERVER['HTTP_HOST'] == "192.168.1.9" || $_SERVER['HTTP_HOST'] == "172.16.0.3" || $_SERVER['HTTP_HOST'] == "172.16.0.4"){    
	define ('DOC_ROOT_PATH', $_SERVER['DOCUMENT_ROOT'].'/supremesports/');
	define ('SITE_PATH', 'http://'.$_SERVER['HTTP_HOST'].'/supremesports/');	
}else{	 
	define (DOC_ROOT_PATH,'/home/supreme1/public_html/demo/');
	define (SITE_PATH, 'http://'.$_SERVER['HTTP_HOST'].'/demo/');      
}
?>