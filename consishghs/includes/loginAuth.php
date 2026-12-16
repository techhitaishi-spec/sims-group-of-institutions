<?php
/*********************** login Check Start **************************/
if((isset($_SESSION['admin_id']) && $_SESSION['admin_id']!="") || (isset($_SESSION['supplier_id']) && $_SESSION['supplier_id']!="")){ }else{
    $allClasses->forRedirect ("logout.php");
	exit;
}
/*********************** login Check End ***************************/
?>