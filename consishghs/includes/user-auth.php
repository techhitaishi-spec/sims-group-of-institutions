<?php include_once 'class/all-class.php';
$usrObj = new User($db_con);
$page_restriction_list=array('actions.php','ajax.php');
/*********************** login Check Start **************************/
if((isset($_SESSION['admin_id']) && $_SESSION['admin_id']!="") ){ 
	if($_SESSION['admin_id']=="admin"){
		$_SESSION['admin_type']=0;
	}else{
		$_SESSION['admin_type']=1;
	}
	if($_SESSION['admin_type']==1 && in_array($pg,$page_restriction_list)){
		$allClasses->forRedirect ("logout.php");
		exit;
	}
}else{
	$allClasses->forRedirect ("logout.php");
	exit;
}
/*********************** login Check End ***************************/
?>