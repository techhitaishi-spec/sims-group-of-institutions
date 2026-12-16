<?php session_start();
date_default_timezone_set("Asia/Kolkata");  // Time Zone in India
header("Cache-Control: no-cache, must-revalidate"); // HTTP/1.1
header("Expires: Sat, 26 Jul 1997 05:00:00 GMT"); // Date in the past
error_reporting(0);
//DATABASE CONFIGURATION
$host = getenv('SIMS_ADMIN_DB_HOST');
$user = getenv('SIMS_ADMIN_DB_USER');
$password = getenv('SIMS_ADMIN_DB_PASSWORD');
$db = getenv('SIMS_ADMIN_DB_NAME');
if ($host === false || $user === false || $password === false || $db === false) {
	throw new RuntimeException('SIMS_ADMIN_DB_HOST, SIMS_ADMIN_DB_USER, SIMS_ADMIN_DB_PASSWORD, and SIMS_ADMIN_DB_NAME must be set.');
}
if($_SERVER['HTTP_HOST'] == "localhost"){
	define ('DOC_ROOT_PATH', $_SERVER['DOCUMENT_ROOT'].'/simsnew/admin/');
	define ('SITE_PATH', 'http://'.$_SERVER['HTTP_HOST'].'/simsnew/admin/');	
	define ('SITE_IMG_PATH', 'http://'.$_SERVER['HTTP_HOST'].'/simsnew/images/');	
	define ('ROOT_IMG_PATH', $_SERVER['DOCUMENT_ROOT'].'/simsnew/admin/images/');		
	define ('SITEDOC_ROOT_PATH', $_SERVER['DOCUMENT_ROOT'].'/simsnew/');
	
	error_reporting(E_ALL);
}else{
	//SERVER CONFIGURATION
	define ('DOC_ROOT_PATH','/home/n2trm6pzru59/simscollege.ac.in/consishghs/');
    define ('SITE_PATH', 'http://'.$_SERVER['HTTP_HOST'].'/consishghs/');    
    define ('SITE_IMG_PATH', 'http://'.$_SERVER['HTTP_HOST'].'/images/');      
    define ('ROOT_IMG_PATH', '/home/n2trm6pzru59/simscollege.ac.in/consishghs/images/');
    define ('SITEDOC_ROOT_PATH', '/home/n2trm6pzru59/simscollege.ac.in/');  
	
}
global $mysqli;
$mysqli = new mysqli($host, $user, $password, $db);
if ($mysqli->connect_errno) {
	echo "Failed to connect to MySQL: (" . $mysqli->connect_errno . ") " . $mysqli->connect_error;
	exit;
}
require DOC_ROOT_PATH."includes/pagedresults.php";
require_once DOC_ROOT_PATH."includes/forClasses.php"; 
$allClasses = new forClasses();

$pages = array(
	'',
	'Home',
	'About Us',
	'Founders Message',
	'Director Message',
	'Secretary & Correspondent Message',
	'Vision',
	'Approvals',
	'Results',
	'News',
	'Careers',
	'Photo Gallery',
	'Video Gallery',
	'Faqs',
	'Testimonials',
	'Contact Us'
);

$err=array('WP'=>'Invalid Details. Please try again.','SA'=>'Added Successfully.','FA'=>'Unable to Add. Please try again.','SE'=>'Updated Successfully.','FE'=>'Unable to Update. Please try again.','SD'=>'Removed Successfully.','FD'=>'Unable to delete. Please try again.','LR'=>'Login access denied','ND'=>'Please fill out all fields','SFP'=>'Success, credentials have beeb sent to your email','FFP'=>'Failed to retreive your data, try again later.','WP'=>'Invalid credentials!','RE'=>'Data already exits with same values','AD'=>'Already Added');

if($_SERVER['QUERY_STRING'] != ""){
 	$current_page = $_SERVER['PHP_SELF']."?".$_SERVER['QUERY_STRING'];
}else{
	$current_page = $_SERVER['PHP_SELF'];
}

$pgTitle="SIMS Group of Institutions";
$pgTitleStory="SIMS Group of Institutions";

//FINDING CURRENT PAGE	
$pg = substr($_SERVER['PHP_SELF'], strrpos($_SERVER['PHP_SELF'], '/')+1, strlen($_SERVER['PHP_SELF']));

?>