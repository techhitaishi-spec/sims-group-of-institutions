<?php session_start(); 
date_default_timezone_set("Asia/Calcutta");   //India time (GMT+5:30)
header("Cache-Control: no-cache, must-revalidate"); // HTTP/1.1
header("Expires: Sat, 26 Jul 1997 05:00:00 GMT"); // Date in the past
//DATABASE CONFIGURATION
$db_host = getenv('SIMS_DB_HOST');
$db_user = getenv('SIMS_DB_USER');
$db_pass = getenv('SIMS_DB_PASSWORD');
$db_name = getenv('SIMS_DB_NAME');
if ($db_host === false || $db_user === false || $db_pass === false || $db_name === false) {
	throw new RuntimeException('SIMS_DB_HOST, SIMS_DB_USER, SIMS_DB_PASSWORD, and SIMS_DB_NAME must be set.');
}
if($_SERVER['HTTP_HOST'] == "localhost" || $_SERVER['HTTP_HOST'] == "192.168.1.9" || $_SERVER['HTTP_HOST'] == "172.16.0.3" || $_SERVER['HTTP_HOST'] == "172.16.0.4"){	
	define ('DOC_ROOT_PATH', $_SERVER['DOCUMENT_ROOT'].'/simsnew/');
	define ('SITE_PATH', 'http://'.$_SERVER['HTTP_HOST'].'/simsnew/');	
	define ('SITEDOC_ROOT_PATH', $_SERVER['DOCUMENT_ROOT'].'/simsnew/');
}else
{
	define ('DOC_ROOT_PATH','/home/n2trm6pzru59/simscollege.ac.in/');
	define ('SITE_PATH', 'http://'.$_SERVER['HTTP_HOST'].'/');
	define ('SITEDOC_ROOT_PATH', $_SERVER['DOCUMENT_ROOT'].'/');    
}
//CONNECTION OBJECT
global $mysqli;
try
{
	 $db_con = new PDO("mysql:host={$db_host};dbname={$db_name}",$db_user,$db_pass);
	 $db_con->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
}
catch(PDOException $e)
{
	 echo $e->getMessage();
}

//REDIRECT CLASS
require_once DOC_ROOT_PATH."includes/forClasses.php"; 
$allClasses = new forClasses();

//FUNCTIONS
include "includes/functions.php";

//SOCIAL ICONS
$social_links_array=array('email'=>'Admin Mail','mobile'=>'Phone','facebook'=>'Facebook','twitter'=>'Twitter','linkedin'=>'LinkedIn','instagram'=>'Instagram','location-arrow'=>'Address','map'=>'Map');
$datee=array('1'=>'8:00AM','2'=>'8:30AM','3'=>'9:00AM','4'=>'9:30AM','5'=>'10:00AM','6'=>'10:30AM','7'=>'11:00AM','8'=>'11:30AM','9'=>'12:00PM','10'=>'12:30PM','11'=>'1:00PM','12'=>'1:30PM','13'=>'2:00PM','14'=>'2:30PM','15'=>'3:00PM','16'=>'3:30PM','17'=>'4:30PM','18'=>'4:30PM','19'=>'5:00PM');
$pg = substr($_SERVER['PHP_SELF'], strrpos($_SERVER['PHP_SELF'], '/')+1, strlen($_SERVER['PHP_SELF']));
 if($_SERVER['QUERY_STRING'] != ""){
 	$current_page = $_SERVER['PHP_SELF']."?".$_SERVER['QUERY_STRING'];
 }else{
 	$current_page = $_SERVER['PHP_SELF'];
 }

function generateCode($characters) {
	/* list all possible characters, similar looking characters and vowels have been removed */
	$possible = '23456789bcdfghjkmnpqrstvwxyz';
	$code = '';
	$i = 0;
	while ($i < $characters) 
	{ 
		$code .= substr($possible, mt_rand(0, strlen($possible)-1), 1);
		$i++;
	}
	return $code;
}
$_SESSION['code'] = generateCode(6);
?>