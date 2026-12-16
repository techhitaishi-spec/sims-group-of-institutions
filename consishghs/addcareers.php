<?php include_once "includes/config.php"; 
include_once "includes/loginAuth.php"; 

//Table & Page Details
$tableName="tbl_careers";
$pageHeading="Careers";
$pageAdd="addcareers.php";
$pageList="careers.php";
$pgimage="careers.png";

if(isset($_POST["addBanner"]) && $_POST["addBanner"]=="Save"){
 
	$name=str_replace("'","",$_POST['txtName']);
	$content=mysqli_real_escape_string($mysqli,$_POST['txtContent']);
	//$content=str_replace("'","", $_POST['txtContent']);
	$link=str_replace("'","",$_POST['txtLink']);
	$videolink=str_replace("'","",$_POST['txtvideolink']);
	$curl=$_POST['txtcurl'];
	$time=$_POST['txttime'];
	$txtst=$_POST['txtst'];
	$job=str_replace("'","",$_POST['txtjob']);
	if($_FILES['txtImage']['name'] != ""){
		$result = $allClasses->forFileUpload_ren(SITEDOC_ROOT_PATH."images/", 'txtImage');
		
		if($result){
			$imgName = $result;
			if(@$_POST['hid_image']!= ""){
				unlink(SITEDOC_ROOT_PATH."images/".$_POST['hid_image']);
			}
		}
	}else{
		$imgName = $_POST['hid_image'];
	}
	if(@$_POST['hid_action']=="editcat" && @$_POST['hid_cat_id']!=""){
		$sql = "update $tableName set title='".$name."',image='".$job."',content='".$content."',link='".$link."',curl='".$imgName."',videolink='".$videolink."',icon='".$time."',meta_title='".$txtst."' where inc_cat_id=".$_POST['hid_cat_id'];
		
		if($sql != ""){
			$result = mysqli_query($mysqli,$sql);
			$error = mysqli_error($mysqli);
			if($error == ""){
				$_SESSION['stat']="SE";				
			}else{
				$_SESSION['stat']="FE";
			}
			$allClasses->forRedirect ($pageList);
			exit;
		}
	}else{
		$sql="insert into $tableName(title,link,image,content,curl,status,dt_created,icon,videolink,meta_title)values('".$name."','".$link."','".$job."','".$content."','".$imgName."','1',now(),'".$time."','".$videolink."','".$txtst."')";
		if($sql != ""){
			$result = mysqli_query($mysqli,$sql);
			echo $error = mysqli_error($mysqli);
			if($error == ""){
				$_SESSION['stat']="SA";
				$allClasses->forRedirect ($pg);
				exit;
			}else{
				$_SESSION['stat']="FA";
				$allClasses->forRedirect ($pg);
				exit;
			}
		}
	}
}
//Change status of Gallery Categories
if(@$_REQUEST['id'] != '' && @$_REQUEST['changeStat'] != ''){
	$bid = $_REQUEST['id'];
	$sql="update tbl_gal_cat set active_flag='".$_REQUEST['changeStat']."' where inc_cat_id=?";
	if ($stmt = $mysqli->prepare($sql)){
		$si='i';
		$stmt->bind_param($si,$bid);
		//echo "Prepare failed: (" . $mysqli->errno . ") " . $mysqli->error;
		$flag=$stmt->execute();
		if($flag){
			$_SESSION['stat']="SE";
			$allClasses->forRedirect ($pg);
			exit;
		}else{
			$_SESSION['stat']="FE";
			$allClasses->forRedirect ($pg);
			exit;
		}
	}
}
if(@$_REQUEST['act'] == 'del' &&  is_numeric($_REQUEST['id'])){
	$id=$_REQUEST['id'];
	$img=$_REQUEST['img'];
	unlink(SITEDOC_ROOT_PATH."images/".$img);
	$flag=mysqli_query($mysqli,"update $tableName set image='' where inc_cat_id='".$id."'");
	if($flag){
		$_SESSION['stat']="SD";		
	}else{
		$_SESSION['stat']="FD";
	}
	$allClasses->forRedirect ($pageList);
	exit;
}


?>
<!doctype html>
<html class="no-js" lang="en">
	<head>
    <?php include "includes/ui_meta_tags.php"; ?>
		<!-- Textarea editor -->
		<?php include "includes/ui_editor.php"; ?>  		
		<style>
		.mce-panel{
			width:99.9% !important;
		}
		.info{
			margin:10px 0;
			font-size:13px;
			color:red;				
		}
		</style>
	</head>
	<body class="body-bg">
    <?php include "includes/ui_pre_loader.php"; ?>  
    <!-- preloader area end -->
		
    <!-- main wrapper start -->
    <div class="horizontal-main-wrapper">
			
			<?php include "includes/ui_header.php"; ?>  
			<!-- main header area  -->
			
        <!-- header area start -->
        <?php include "includes/ui_menu.php"; ?>  
				
				<!-- page title area end -->
        <div class="main-content-inner">					 
					<?php 
					if(isSet($_SESSION['stat'])){
						if($_SESSION['stat']=='SA'){
								$alertLabel='success';
								$alertMsg="Successfully added..!";
							}else if($_SESSION['stat']=='FA'){
								$alertLabel='danger';
								$alertMsg='Sorry, unable to added, please try again later..!';
							}else if($_SESSION['stat']=='SE'){
								$alertLabel='success';
								$alertMsg="Successfully updated..!";
							}else if($_SESSION['stat']=='FE'){
								$alertLabel='danger';
								$alertMsg='Sorry, unable to update, please try again later..!';
							}else if($_SESSION['stat']=='ND'){
								$alertLabel='danger';
								$alertMsg='Required fields missing';
							}else if($_SESSION['stat']=='SD'){
								$alertLabel='success';
								$alertMsg='Successfully Deleted';
							}else{
								$alertLabel='danger';
								$alertMsg='unable to delete, please contact administrator';
							}

						?>
						<div class="container">
							<div class="alert-area">
								<div class="row">									 
									<!-- dismiss alert area start -->
									<div class="col-12 mt-3">								
										<div class="alert-dismiss">														 
											<div class="alert alert-<?=$alertLabel?> alert-dismissible fade show" role="alert">
												<strong><?=$alertMsg?></strong> 
												<button type="button" class="close" data-dismiss="alert" aria-label="Close">
													<span class="fa fa-times"></span>
												</button>
											</div>										 
										</div>								
									</div>
									<!-- dismiss alert area end -->
								</div>
							</div>
						</div>
						<?php unset($_SESSION['stat']); 
					}
					?>
					<div class="container">
						<form id="courseFormId" action="" class="needs-validation" novalidate="" enctype="multipart/form-data" method="POST">
						<div class="row">																					
							<div class="col-lg-4">								
								<div class="card">
									<div class="card-body">
										<h4 class="header-title">Understand what <?=$pageHeading?> Are <i class="fa fa-arrow-right pull-right"></i></h4><hr>										 
										<a href="../img/<?=$pgimage?>" target="_blank"><img src="../img/<?=$pgimage?>"></a>										
									</div>
								</div>								
							</div>
							<?php
									if(@$_REQUEST['act']=="edit" && $_REQUEST['id']!=""){
								$cid=$_REQUEST['id'];
								if ($cat = $mysqli->prepare("select inc_cat_id,title,link,image,content,curl,icon,videolink,meta_title from $tableName where inc_cat_id=?")) {
										$cat->bind_param('i',$cid );
										$cat->execute();
										$cat->store_result();
										if($cat->num_rows>0){
											$cat->bind_result($det1,$det2,$det3,$det4,$det5,$det6,$det7,$det8,$det9);
											$cat->fetch();											
											//$det3 = base64_decode($det3);
											$det3 = str_replace('\"', '"', $det3);
											$det3 = str_replace("\'", "'", $det3);																						
											echo '<input type="hidden" name="hid_cat_id" value="'.$det1.'" />';											
											echo '<input type="hidden" name="hid_action" value="editcat" />';
											$cat->close();
										}
									}
							}else{
								$cid=0;
							}
									?> 
							<div class="col-lg-8">
								<div class="card">
									<div class="card-body">										
										<h4 class="header-title"><?php if(@$_REQUEST['id']){?>Edit<?php }else{ ?>Add<?php } ?> <?=$pageHeading?></h4><hr>										 
										<div class="form-row">																																										
											<div class="col-md-12 mb-3">
												<label for="txtName">Title</label>
												<div class="input-group">													
													<input name="txtName" type="text" value="<?=@$det2?>" class="form-control" id="txtName" required>
												</div>
											</div>																																																																												
										</div>						
										<div class="form-row">
											<div class="col-md-12 mb-3">
												<label for="txtHeading">Job Type</label>
												<div class="input-group">													
													<select name="txtst" class="form-control" required>
														<option value="">--Select--</option>
														<option value="1" <?php if($det9==1){?>selected="selected"<?php } ?>>Full-Time</option>
														<option value="2" <?php if($det9==2){?>selected="selected"<?php } ?>>Part-Time</option>
													</select>
												</div>												
											</div>												
										</div>
										<div class="form-row">
											<div class="col-md-12 mb-3">
												<label for="txtHeading">Job Id</label>
												<div class="input-group">													
													<input name="txtLink" type="text" value="<?=@$det3?>" class="form-control" id="txtLink">
												</div>												
											</div>												
										</div>
										<div class="form-row">
											<div class="col-md-12 mb-3">
												<label for="txtHeading">Experiance</label>
												<div class="input-group">													
													<input name="txtvideolink" type="text" value="<?=@$det8?>" class="form-control" id="txtvideolink" required>
												</div>												
											</div>												
										</div>
										<div class="form-row" >
											<div class="col-md-12 mb-3">
												<label for="txtHeading">Location</label>
												<div class="input-group">													
													<input name="txtjob" type="text" value="<?=@$det4?>" class="form-control" id="txtjob" required>
												</div>												
											</div>												
										</div>	
												
										<div class="form-row">
											<div class="col-md-12 mb-3">
												<label for="txtHeading">Content</label>
												<div class="input-group">													
													<textarea name="txtContent" type="text" value="" class="" id="txtContent" ><?=@$det5?></textarea>
												</div>												
											</div>												
										</div>											
										<div class="form-row">
											<button name="addBanner" value="Save" class="btn btn-primary btn-xs mr-3" type="submit">Submit</button>
											<button type="button" class="btn btn-dark btn-xs" onclick="window.location.href='<?=$pageList?>'">Back</button>
										</div>	
									</div>
								</div>								
							</div> 							 							 
						</div>							 
						</form>
					</div>
        </div>
        <!-- main content area end -->				
        <?php include "includes/ui_footer.php"; ?>  
        <!-- footer area end-->
    </div>
    <!-- main wrapper start -->    
		<?php include "includes/ui_js.php"; ?>		
	</body>
</html>