<?php include_once "includes/config.php";

if(isSet($_POST["logintoadmin"]) && $_POST["logintoadmin"]=="Login") {
	$id=trim($_POST["txtUser"]);
	$pw=trim($_POST["txtPassword"]);
	 
	if ($id!='' && $pw!='') {
		$stmt = $mysqli->prepare("select u_id,name,password,status,type,email,image,mobile,access from tbl_admin_users where BINARY name=? and BINARY password=? AND type=0");
		/* Bind parameters. Types: s = string, i = integer, d = double,  b = blob */
		$stmt->bind_param('ss', $id, $pw);
		$stmt->execute();
		$stmt->store_result();
		if($stmt->num_rows>0){
			$stmt->bind_result($u_id, $user_id, $user_pwd, $status, $type,$email,$flag,$mobile,$access);
			$stmt->fetch();
			if($status==1){
				$_SESSION['u_id']=$u_id;				
				$_SESSION['admin_id']=$user_id;				
				$_SESSION['admin_pwd']=$user_pwd;
				$_SESSION['admin_type']=$type;
				$_SESSION['admin_flag']=$flag;
				$_SESSION['admin_email']=$email;
				$_SESSION['admin_mobile']=$mobile;
				$_SESSION['admin_access']=$access;
				
				/* free results */
				$stmt->free_result();
				$allClasses->forRedirect ("dashboard.php");
				exit;
			}else{
				$_SESSION['stat']="LR";
				$allClasses->forRedirect ("index.php");
				exit;
			}				
		}else{
			$_SESSION['stat']="WP";
			$allClasses->forRedirect ("index.php");
			exit;
		}		
	}else{
		$_SESSION['stat']="ND";
		header("location:index.php");
		exit;
	}
}

if(isSet($_POST["logintoadminE"]) && $_POST["logintoadminE"]=="Login") {
	$id=trim($_POST["txtUser"]);
	$pw=trim($_POST["txtPassword"]);
	 
	if ($id!='' && $pw!='') {
		$stmt = $mysqli->prepare("select u_id,name,password,status,type,email,image,mobile,access from tbl_admin_users where BINARY name=? and BINARY password=? AND type=1");
		/* Bind parameters. Types: s = string, i = integer, d = double,  b = blob */
		$stmt->bind_param('ss', $id, $pw);
		$stmt->execute();
		$stmt->store_result();
		if($stmt->num_rows>0){
			$stmt->bind_result($u_id,$user_id, $user_pwd, $status, $type,$email,$flag,$mobile,$access);
			$stmt->fetch();
			if($status==1){
				$_SESSION['u_id']=$u_id;				
				$_SESSION['admin_id']=$user_id;				
				$_SESSION['admin_pwd']=$user_pwd;
				$_SESSION['admin_type']=$type;
				$_SESSION['admin_flag']=$flag;
				$_SESSION['admin_email']=$email;
				$_SESSION['admin_mobile']=$mobile;
				$_SESSION['admin_access']=$access;
				/* free results */
				$stmt->free_result();
				$allClasses->forRedirect ("addClients.php");
				exit;
			}else{
				$_SESSION['stat']="LR";
				$allClasses->forRedirect ("index.php");
				exit;
			}				
		}else{
			$_SESSION['stat']="WP";
			$allClasses->forRedirect ("index.php");
			exit;
		}		
	}else{
		$_SESSION['stat']="ND";
		header("location:index.php");
		exit;
	}
}

if(isSet($_POST["forgotPassword"]) && $_POST["forgotPassword"]=="Recover") {
	$id=trim($_POST["txtUser"]);
	 
	if ($id!='') {
		$stmt = $mysqli->prepare("select name,password,status,type,email from tbl_admin_users where BINARY email=? or name=?");
		/* Bind parameters. Types: s = string, i = integer, d = double,  b = blob */
		$stmt->bind_param('ss', $id, $id);
		$stmt->execute();
		$stmt->store_result();
		if($stmt->num_rows>0){
			$stmt->bind_result($user_id, $user_pwd, $status, $type,$email);
			$stmt->fetch();
			if($status==1){				
				$message = "Dear, <br> <br> Below are your login details.<br><br><table border-collapse:collapse  width='100%' cellpadding='5' cellspacing='5' style='border-radius:0.4em;font-family:Arial;font-size:13px;background-color:#eee'>
				<tr style='border-bottom: 1px solid #ccc;'>
				<td width='20%'><b>Username</b></td>
				<td width='1%'>:</td>
				<td width='78%'>$user_id</td>
				</tr>
				<tr style='border-bottom: 1px solid #ccc;'>
				<td width='20%'><b>Password</b></td>
				<td width='1%'>:</td>
				<td width='78%'>$user_pwd</td>
				</tr>    			    
				</table><br><br>Thanks,<br>SVFB";		
				$subject = "$pgTitle - Password Recovery";
				// To send HTML mail, the Content-type header must be set
				$headers  = 'MIME-Version: 1.0' . "\r\n";
				$headers .= 'Content-type: text/html; charset=iso-8859-1' . "\r\n";
				$headers .= 'From: info@svfb.co'. "\r\n";
		
				// Mail it			
				if(@mail($email, $subject, $message, $headers)){
					$_SESSION['stat']="SFP";
				}else{
					$_SESSION['stat']="FFP";
				}
			}else{
				$_SESSION['stat']="LR";
			}				
		}else{
			$_SESSION['stat']="WP";			
		}		
	}else{
		$_SESSION['stat']="ND";		
	}
	$allClasses->forRedirect ("index.php"); 
	exit;
}

if(isSet($_POST["updateProfile"]) && $_POST["updateProfile"]=="Submit") {
	$username=$_POST['val-username'];
	$email=$_POST['val-email'];
	$name=$_POST['val-name'];
	$phone=$_POST['val-phoneus'];
	$dob=$_POST['val-dob'];
	
	if($_FILES['txtImage']['name']!="" ){
		$file_name = $_FILES['txtImage']['name'];
		$file_size =$_FILES['txtImage']['size'];
		$file_tmp =$_FILES['txtImage']['tmp_name'];
		$file_type=$_FILES['txtImage']['type'];	
		$ext = substr(strrchr($file_name, "."), 1); 
		$newfile_name = $file_name."_".date("his").".".$ext;		
        $desired_dir=DOC_ROOT_PATH."images/";
        if(empty($errors)==true){
            if(is_dir($desired_dir)==false){
                mkdir("$desired_dir", 0700);		// Create directory if it does not exist
            }
           $check = getimagesize($_FILES["txtImage"]["tmp_name"]);
		   if($check !== false) {
		    move_uploaded_file($file_tmp,"$desired_dir/".$newfile_name);
			$image=$newfile_name;
			if(@$_POST['hid_timage']!=""){ unlink("$desired_dir/".$_POST['hid_timage']); }
		   }
        }else{
           print_r($errors);
        }
	}else{
		$image=@$_POST['hid_timage'];
	}
	
	if($username!='' && $email!='' && $name!='' && $phone!=''){

		$stmt = $mysqli->prepare("UPDATE tbl_admin_users SET fullname=?,mobile=?,dob=?,image=? WHERE name=? AND email=?");
		/* Bind parameters. Types: s = string, i = integer, d = double,  b = blob */
		$stmt->bind_param('ssssss', $name, $phone, $dob, $image, $username, $email);
		$flag=$stmt->execute();
		//echo "Prepare failed: (" . $mysqli->errno . ") " . $mysqli->error;
		if($flag){
			$_SESSION['stat']="SE";		
		}else{
			$_SESSION['stat']="FE";		
		}				
		$allClasses->forRedirect ("profile.php");
		exit;
	}else{
		$_SESSION['stat']="ND";
		$allClasses->forRedirect ("profile.php");
		exit;
	}
}

if(isSet($_POST["changePassword"]) && $_POST["changePassword"]=="Submit") {
	$username=$_POST['val-username'];
	$email=$_POST['val-email'];
	$password=$_POST['val-password'];
	$cpassword=$_POST['val-cpassword'];
	 
	if($username!='' && $email!='' && $password!='' && $cpassword!='' && $password==$cpassword){

		$stmt = $mysqli->prepare("UPDATE tbl_admin_users SET password=? WHERE name=? AND email=?");
		/* Bind parameters. Types: s = string, i = integer, d = double,  b = blob */
		$stmt->bind_param('sss', $password, $username, $email);
		$flag=$stmt->execute();
		if($flag){
			$_SESSION['stat']="SE";		
		}else{
			$_SESSION['stat']="FE";		
		}				
		$allClasses->forRedirect ("changePassword.php");
		exit;
	}else{
		$_SESSION['stat']="ND";
		$allClasses->forRedirect ("changePassword.php");
		exit;
	}
}





if(isset($_POST["addPage"]) && @$_POST["addPage"]=="Submit"){
	
	/*if($_POST['cmbProductCat'] == 0){
		$_SESSION['stat']="FE";
		$allClasses->forRedirect ("addPages.php");
		exit;
	}*/
	
	$inc_cat_id=$_POST['cmbProductCat'];
	$prod_title=$_POST['txtTitle'];
	$link=$_POST['txtLink'];
	if($prod_title==""){
		$prod_title="Image";
	}
	$scontent = trim($_POST['txtSContent']);
	$curl = $_POST['txtlink'];
	if($curl==""){
		$curl=preg_replace("/[^[:alnum:][:space:]]/u", '', $prod_title);
		$curl=str_replace('   ',' ',$curl);
		$curl=str_replace('  ',' ',$curl);
		$curl=strtolower(str_replace(' ','-',$curl));
	} 
	
	
	$l_content=base64_encode($_POST['txtContent']);
	$s_content=base64_encode($_POST['txtCurl']);
	if($_POST['txtSeoTitle']!=""){$seo_title=base64_encode($_POST['txtSeoTitle']);}else{$seo_title=base64_encode($_POST['txtTitle']);}
	if($_POST['txtSeoKeywords']!=""){$seo_keywords=base64_encode($_POST['txtSeoKeywords']);}else{$seo_keywords=base64_encode($_POST['txtTitle']);}
	if($_POST['txtSeoDesc']!=""){$seo_desc=base64_encode($_POST['txtSeoDesc']);}else{$seo_desc=base64_encode($_POST['txtTitle']);}
	
	
	/*$seo_title=base64_encode($_POST['txtSeoTitle']);
	$seo_keywords=base64_encode($_POST['txtSeoKeywords']);
	$seo_desc=base64_encode($_POST['txtSeoDesc']);*/
	
	
	if(!empty($_FILES['txtImage']['name']))
	{		
		//Count number of files in array, loop through each file
		for($i=0; $i<count($_FILES['txtImage']['name']); $i++) {
	 
			// If the file in array exists
			if ($_FILES["txtImage"]["name"][$i]){
			
				// If the file isnt 0 bytes
				if ($_FILES["txtImage"]["error"][$i] > 0) {
					echo "Return Code: " . $_FILES["txtImage"]["error"][$i] . "<br>";
				}
				else {			
					// Code to action
					$filname= time().$_FILES["txtImage"]["name"][$i];
					$result = move_uploaded_file($_FILES["txtImage"]["tmp_name"][$i],"../images/" . $filname);
					$rimgName.= $filname.",";				
				}
			}
		}
		 
		$rimgName=rtrim($rimgName,',');		
		$rimgName=ltrim($rimgName,',');
		if($_POST['hid_image']!="")
		{
		$rimgName1=@$_POST['hid_image'].','.$rimgName;			
		}	else{ 
		$rimgName1=@$rimgName.','.$_POST['hid_image'];		
		}		
		
		$rimgName1=rtrim($rimgName1,',');		
	}else{
		$rimgName1=@$_POST['hid_image'];
	}	
	
	if($_FILES['txtPdf']['name'] != ""){
		$result = $allClasses->forFileUpload_ren(SITEDOC_ROOT_PATH."images/", 'txtPdf');
		
		if($result){
			$imgName = $result;
			if(@$_POST['hid_Pdf']!= ""){
				unlink(SITEDOC_ROOT_PATH."images/".$_POST['hid_Pdf']);
			}
		}
	}else{
		$imgName = $_POST['hid_Pdf'];
	}
	
	
	$sql="insert into tbl_pages(inc_cat_id,prod_title,prod_image,link,prod_desc,seo_title,seo_keywords,seo_desc,scontent,imgs,curl,stat,dt_created)values(?,?,?,?,?,?,?,?,?,?,?,1,now())";
	if ($stmt = $mysqli->prepare($sql)){
		$ssssi='issssssssss';
		$stmt->bind_param($ssssi,$inc_cat_id,$prod_title,$rimgName1,$curl,$l_content,$seo_title,$seo_keywords,$seo_desc,$scontent,$imgName,$s_content);
		$flag=$stmt->execute();
		if($flag){
			$_SESSION['stat']="SE";
			$allClasses->forRedirect ("addPages.php");
			exit;
		}else{
			$_SESSION['stat']="FE";
			$allClasses->forRedirect ("addPages.php");
			exit;
		}
	}
	//echo "Prepare failed: (" . $mysqli->errno . ") " . $mysqli->error;
}

if(isset($_POST["editPage"]) && $_POST["editPage"]=="Submit"){

	//if($_POST['cmbProductCat'] == 0){
//		$_SESSION['stat']="FE";
//		$allClasses->forRedirect ("editPages.php?act=edit&inc_prod_id=".$_POST['inc_prod_id']);
//		exit;
//	}
	
	$inc_cat_id=$_POST['cmbProductCat'];
	$prod_title=$_POST['txtTitle'];
	$link=$_POST['txtLink'];
	if($prod_title==""){
		$prod_title="Image";
	}
	$scontent = trim($_POST['txtSContent']);
	$curl = $_POST['txtlink'];
	
	if($curl==""){
		$curl=preg_replace("/[^[:alnum:][:space:]]/u", '', $prod_title);
		$curl=str_replace('   ',' ',$curl);
		$curl=str_replace('  ',' ',$curl);
		$curl=strtolower(str_replace(' ','-',$curl));
	} 
	$l_content=base64_encode($_POST['txtContent']);
	$s_content=base64_encode($_POST['txtCurl']);
	if($_POST['txtSeoTitle']!=""){$seo_title=base64_encode($_POST['txtSeoTitle']);}else{$seo_title=base64_encode($_POST['txtTitle']);}
	if($_POST['txtSeoKeywords']!=""){$seo_keywords=base64_encode($_POST['txtSeoKeywords']);}else{$seo_keywords=base64_encode($_POST['txtTitle']);}
	if($_POST['txtSeoDesc']!=""){$seo_desc=base64_encode($_POST['txtSeoDesc']);}else{$seo_desc=base64_encode($_POST['txtTitle']);}
	
	if(!empty($_FILES['txtImage']['name']))
	{		
		//Count number of files in array, loop through each file
		for($i=0; $i<count($_FILES['txtImage']['name']); $i++) {
	 
			// If the file in array exists
			if ($_FILES["txtImage"]["name"][$i]){
			
				// If the file isnt 0 bytes
				if ($_FILES["txtImage"]["error"][$i] > 0) {
					echo "Return Code: " . $_FILES["txtImage"]["error"][$i] . "<br>";
				}
				else {			
					// Code to action
					$filname= time().$_FILES["txtImage"]["name"][$i];
					$result = move_uploaded_file($_FILES["txtImage"]["tmp_name"][$i],"../images/" . $filname);
					$rimgName.= $filname.",";				
				}
			}
		}
		 
		$rimgName=rtrim($rimgName,',');		
		$rimgName=ltrim($rimgName,',');
		if($_POST['hid_image']!="")
		{
		$rimgName1=@$_POST['hid_image'].','.$rimgName;			
		}	else{ 
		$rimgName1=@$rimgName.','.$_POST['hid_image'];		
		}		
		
		$rimgName1=rtrim($rimgName1,',');		
	}else{
		$rimgName1=@$_POST['hid_image'];
	}	
	
	if($_FILES['txtPdf']['name'] != ""){
		$result = $allClasses->forFileUpload_ren(SITEDOC_ROOT_PATH."images/", 'txtPdf');
		
		if($result){
			$imgName = $result;
			if(@$_POST['hid_Pdf']!= ""){
				unlink(SITEDOC_ROOT_PATH."images/".$_POST['hid_Pdf']);
			}
		}
	}else{
		$imgName = $_POST['hid_Pdf'];
	}
	
		$sql="update tbl_pages set inc_cat_id=?,prod_title=?,prod_image=?,link=?,prod_desc=?,seo_title=?,seo_keywords=?,seo_desc=?,scontent=?,imgs=?,curl=?,dt_created=now() where inc_prod_id=?";
		//echo "update tbl_pages set inc_cat_id=".inc_cat_id.",prod_title='".$prod_title."',prod_image='".$imgName."',scontent='".$s_content."',prod_desc='".$l_content."',dt_created=now() where inc_prod_id=".$_POST['inc_prod_id']."";
		if ($stmt = $mysqli->prepare($sql)){
			$ssssii='issssssssssi';
			$stmt->bind_param($ssssii, $inc_cat_id,$prod_title,$rimgName1,$curl,$l_content,$seo_title,$seo_keywords,$seo_desc,$scontent,$imgName,$s_content,$_POST['inc_prod_id']);
			$flag=$stmt->execute();
			
			if($flag){
				$_SESSION['stat']="SE";
				$allClasses->forRedirect ("viewPages.php");
				exit;
			}else{
				$_SESSION['stat']="FE";
				$allClasses->forRedirect ("editPages.php?act=edit&inc_prod_id=".$_POST['inc_prod_id']);
				exit;
			}
			//echo "Prepare failed: (" . $mysqli->errno . ") " . $mysqli->error;
		}
}








if(isset($_POST["addPage1"]) && $_POST["addPage1"]=="Submit"){
	
	/*if($_POST['cmbProductCat'] == 0){
		$_SESSION['stat']="FE";
		$allClasses->forRedirect ("addPages.php");
		exit;
	}*/
	
	$inc_cat_id=$_POST['cmbProductCat'];
	$prod_title=$_POST['txtTitle'];
	
	$txtSContent=base64_encode($_POST['txtSContent']);
	$l_content=base64_encode($_POST['txtContent']);
	$content1=base64_encode($_POST['txtContent1']);
	$seo_title=base64_encode($_POST['txtSeoTitle']);
	$seo_keywords=base64_encode($_POST['txtSeoKeywords']);
	$seo_desc=base64_encode($_POST['txtSeoDesc']);
		if($s_content==""){
$s_content=preg_replace("/[^[:alnum:][:space:]]/u", '', $prod_title);
$s_content=str_replace('   ',' ',$s_content);
$s_content=str_replace('  ',' ',$s_content);
$s_content=strtolower(str_replace(' ','-',$s_content));
}
	
	if($_FILES['txtImage4']['name'] != ""){
		$result4 = $allClasses->forFileUpload_ren(SITEDOC_ROOT_PATH."images/", 'txtImage4');
		if($result4){
			$imgName4 = $result4;
			if($_POST['hid_image4']!= ""){
				unlink(ROOT_IMG_PATH.$_POST['hid_image4']);
			}
		}
	}else{
		$imgName4 = $_POST['hid_image4'];
	}
	if($_FILES['txtImage5']['name'] != ""){
		$result5 = $allClasses->forFileUpload_ren(SITEDOC_ROOT_PATH."images/", 'txtImage5');
		if($result5){
			$imgName5 = $result5;
			if($_POST['hid_image5']!= ""){
				unlink(ROOT_IMG_PATH.$_POST['hid_image5']);
			}
		}
	}else{
		$imgName5 = $_POST['hid_image5'];
	}	
	if(!empty($_FILES['txtImage']['name']))
	{		
		//Count number of files in array, loop through each file
		for($i=0; $i<count($_FILES['txtImage']['name']); $i++) {
	 
			// If the file in array exists
			if ($_FILES["txtImage"]["name"][$i]){
			
				// If the file isnt 0 bytes
				if ($_FILES["txtImage"]["error"][$i] > 0) {
					echo "Return Code: " . $_FILES["txtImage"]["error"][$i] . "<br>";
				}
				else {			
					// Code to action
					$filname= time().$_FILES["txtImage"]["name"][$i];
					$result = move_uploaded_file($_FILES["txtImage"]["tmp_name"][$i],"../images/" . $filname);
					$rimgName.= $filname.",";				
				}
			}
		}
		 
		$rimgName=rtrim($rimgName,',');		
		$rimgName=ltrim($rimgName,',');
		if($_POST['hid_image']!="")
		{
		$rimgName1=@$_POST['hid_image'].','.$rimgName;			
		}	else{ 
		$rimgName1=@$rimgName.','.$_POST['hid_image'];		
		}		
		
		$rimgName1=rtrim($rimgName1,',');		
	}else{
		$rimgName1=@$_POST['hid_image'];
	}
	$sql="insert into tbl_pages1(inc_cat_id,prod_title,prod_image,scontent,prod_desc,seo_title,seo_keywords,seo_desc,stat,short,dt_created,icon,content1)values(?,?,?,?,?,?,?,?,1,?,now(),?,?)";
	if ($stmt = $mysqli->prepare($sql)){
		$ssssi='issssssssss';
		$stmt->bind_param($ssssi,$inc_cat_id,$prod_title,$imgName4,$s_content,$l_content,$seo_title,$seo_keywords,$seo_desc,$rimgName1,$imgName5,$content1);
		$flag=$stmt->execute();
		if($flag){
			$_SESSION['stat']="SE";
			$allClasses->forRedirect ("addPages1.php");
			exit;
		}else{
			$_SESSION['stat']="FE";
			$allClasses->forRedirect ("addPages1.php");
			exit;
		}
	}
	//echo "Prepare failed: (" . $mysqli->errno . ") " . $mysqli->error;
}

if(isset($_POST["editPage1"]) && $_POST["editPage1"]=="Submit"){
	//if($_POST['cmbProductCat'] == 0){
//		$_SESSION['stat']="FE";
//		$allClasses->forRedirect ("editPages.php?act=edit&inc_prod_id=".$_POST['inc_prod_id']);
//		exit;
//	}
	
	$inc_cat_id=$_POST['cmbProductCat'];
	$prod_title=$_POST['txtTitle'];
	$txtSContent=base64_encode($_POST['txtSContent']);
	$l_content=base64_encode($_POST['txtContent']);
	$content1=base64_encode($_POST['txtContent1']);
	$seo_title=base64_encode($_POST['txtSeoTitle']);
	$seo_keywords=base64_encode($_POST['txtSeoKeywords']);
	$seo_desc=base64_encode($_POST['txtSeoDesc']);
	
	if($s_content==""){
$s_content=preg_replace("/[^[:alnum:][:space:]]/u", '', $prod_title);
$s_content=str_replace('   ',' ',$s_content);
$s_content=str_replace('  ',' ',$s_content);
$s_content=strtolower(str_replace(' ','-',$s_content));
}
	
	if($_FILES['txtImage4']['name'] != ""){
		$result4 = $allClasses->forFileUpload_ren(SITEDOC_ROOT_PATH."images/", 'txtImage4');
		if($result4){
			$imgName4 = $result4;
			if($_POST['hid_image4']!= ""){
				unlink(ROOT_IMG_PATH.$_POST['hid_image4']);
			}
		}
	}else{
		$imgName4 = $_POST['hid_image4'];
	}
	if($_FILES['txtImage5']['name'] != ""){
		$result5 = $allClasses->forFileUpload_ren(SITEDOC_ROOT_PATH."images/", 'txtImage5');
		if($result5){
			$imgName5 = $result5;
			if($_POST['hid_image5']!= ""){
				unlink(ROOT_IMG_PATH.$_POST['hid_image5']);
			}
		}
	}else{
		$imgName5 = $_POST['hid_image5'];
	}		
	if(!empty($_FILES['txtImage']['name']))
	{		
		//Count number of files in array, loop through each file
		for($i=0; $i<count($_FILES['txtImage']['name']); $i++) {
	 
			// If the file in array exists
			if ($_FILES["txtImage"]["name"][$i]){
			
				// If the file isnt 0 bytes
				if ($_FILES["txtImage"]["error"][$i] > 0) {
					echo "Return Code: " . $_FILES["txtImage"]["error"][$i] . "<br>";
				}
				else {			
					// Code to action
					$filname= time().$_FILES["txtImage"]["name"][$i];
					$result = move_uploaded_file($_FILES["txtImage"]["tmp_name"][$i],"../images/" . $filname);
					$rimgName.= $filname.",";				
				}
			}
		}
		 
		$rimgName=rtrim($rimgName,',');		
		$rimgName=ltrim($rimgName,',');
		if($_POST['hid_image']!="")
		{
		$rimgName1=@$_POST['hid_image'].','.$rimgName;			
		}	else{ 
		$rimgName1=@$rimgName.','.$_POST['hid_image'];		
		}		
		
		$rimgName1=rtrim($rimgName1,',');		
	}else{
		$rimgName1=@$_POST['hid_image'];
	}
		$sql="update tbl_pages1 set inc_cat_id=?,prod_title=?,prod_image=?,scontent=?,prod_desc=?,seo_title=?,seo_keywords=?,seo_desc=?,short=?,icon=?,content1=?,dt_created=now() where inc_prod_id=?";
		//echo "update tbl_pages set inc_cat_id=".inc_cat_id.",prod_title='".$prod_title."',prod_image='".$imgName."',scontent='".$s_content."',prod_desc='".$l_content."',dt_created=now() where inc_prod_id=".$_POST['inc_prod_id']."";
		if ($stmt = $mysqli->prepare($sql)){
			$ssssii='issssssssssi';
			$stmt->bind_param($ssssii, $inc_cat_id,$prod_title,$imgName4,$s_content,$l_content,$seo_title,$seo_keywords,$seo_desc,$rimgName1,$imgName5,$content1,$_POST['inc_prod_id']);
			$flag=$stmt->execute();
			
			if($flag){
				$_SESSION['stat']="SE";
				$allClasses->forRedirect ("viewPages1.php");
				exit;
			}else{
				$_SESSION['stat']="FE";
				$allClasses->forRedirect ("editPages1.php?act=edit&inc_prod_id=".$_POST['inc_prod_id']);
				exit;
			}
			//echo "Prepare failed: (" . $mysqli->errno . ") " . $mysqli->error;
		}
}
?>