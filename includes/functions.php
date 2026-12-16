<?php //SETTING CURRENT PAGE
if($_SERVER['QUERY_STRING'] != ""){
 	$current_page = $_SERVER['PHP_SELF']."?".$_SERVER['QUERY_STRING'];
}else{
	$current_page = $_SERVER['PHP_SELF'];
}
//FINDING CURRENT PAGE	
$pg = substr($_SERVER['PHP_SELF'], strrpos($_SERVER['PHP_SELF'], '/')+1, strlen($_SERVER['PHP_SELF']));
if($_SERVER['QUERY_STRING'] != ""){
	$current_page = $_SERVER['PHP_SELF']."?".$_SERVER['QUERY_STRING'];
}else{
	$current_page = $_SERVER['PHP_SELF'];
}

//WEBSITE TITLE
$siteTitle="Uniaway";

//BASE64DECODE CONVERT
function base64decode($string){
	$string = base64_decode(trim($string));
	$string = str_replace('\"', '"', $string);
	return $string = str_replace("\'", "'", $string);
}

//Mobile Number Validation
function validate_mobile($mobile)
{
	return preg_match('/^[0-9]{10}+$/', $mobile);
}

//Email Validation
function validate_email($email)
{
	return filter_var($email, FILTER_VALIDATE_EMAIL);
}

if (!empty($_SERVER['HTTP_CLIENT_IP'])) {
    $ip = $_SERVER['HTTP_CLIENT_IP'];
} elseif (!empty($_SERVER['HTTP_X_FORWARDED_FOR'])) {
    $ip = $_SERVER['HTTP_X_FORWARDED_FOR'];
} else {
    $ip = $_SERVER['REMOTE_ADDR'];
}

?>