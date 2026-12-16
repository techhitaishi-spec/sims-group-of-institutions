<?php include_once "includes/config.php"; 
include_once "includes/loginAuth.php"; 

//Table & Page Details
$tableName="tbl_about";
$pageHeading="Quicklinks";
$pageAdd="addabout.php";
$pageList="about.php";


if(isset($_POST["addBanner"]) && $_POST["addBanner"]=="Save"){
 
	$name=str_replace("'","",$_POST['txtName']);
	$link=str_replace("'","",$_POST['txtLink']);
	$content=mysqli_real_escape_string($mysqli,$_POST['txtContent']);
	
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
		$sql = "update $tableName set title='".$name."',image='".$imgName."',content='".$content."',link='".$link."' where inc_cat_id=".$_POST['hid_cat_id'];
		
		if($sql != ""){
			$result = mysqli_query($mysqli,$sql);
			$error = mysqli_error($mysqli);
			if($error == ""){
				$_SESSION['stat']="SE";				
			}else{
				$_SESSION['stat']="FE";
			}
			$allClasses->forRedirect ($pageAdd."?act=edit&id=".$_POST['hid_cat_id']);
			exit;
		}
	}else{
		$sql="insert into $tableName(title,image,content,link,status,dt_created)values('".$name."','".$imgName."','".$content."','".$link."','1',now())";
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
	$allClasses->forRedirect ($pageAdd."?act=edit&id=".$id);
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
										<a href="../img/about.png" target="_blank"><img src="../img/about.png"></a>										
									</div>
								</div>								
							</div>
							<?php
									if(@$_REQUEST['act']=="edit" && $_REQUEST['id']!=""){
								$cid=$_REQUEST['id'];
								if ($cat = $mysqli->prepare("select inc_cat_id,title,link,image,content,curl,icon,videolink,meta_title,meta_keywords,meta_descr from $tableName where inc_cat_id=?")) {
										$cat->bind_param('i',$cid );
										$cat->execute();
										$cat->store_result();
										if($cat->num_rows>0){
											$cat->bind_result($det1,$det2,$det3,$det4,$det5,$det6,$det7,$det8,$det9,$det10,$det11);
											$cat->fetch();											
											//$det3 = base64_decode($det3);
											$det3 = str_replace('\"', '"', $det3);
											$det3 = str_replace("\'", "'", $det3);
											$det9 = base64_decode($det9);
											$det9 = str_replace('\"', '"', $det9);
											$det9 = str_replace("\'", "'", $det9);
											$det10 = base64_decode($det10);
											$det10 = str_replace('\"', '"', $det10);
											$det10 = str_replace("\'", "'", $det10);
											$det11 = base64_decode($det11);
											$det11 = str_replace('\"', '"', $det11);
											$det11 = str_replace("\'", "'", $det11);
											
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
										<div class="form-row" style="display:none;" >																																										
											<div class="col-md-12 mb-3">
												<label for="txtName">Designation</label>
												<div class="input-group">													
													<input name="txtLink" type="text" value="<?=@$det3?>" class="form-control" id="txtLink" >
												</div>
											</div>																																																																												
										</div>	
										<div class="form-row">												
											<div class="col-6 mb-3">
												<label for="txtImage">Image</label>	
												<input type="file" name="txtImage" id="txtImage" accept="image/*" class="form-control">						
												<p class="info">Recommended: W x H : 413 x 286 - jpg / png format </p>
											</div>												 
											<div class="col-6 mb-3">
												<?php 
												if(@$det4!=''){
													echo '<input type="hidden" name="hid_image" value="'.$det4.'">';	
													?>
													<div class="">
														<a href="../images/<?=$det4?>" target="_blank"><img src="../images/<?=$det4?>" style="background-color:#333; padding:10px;" width="100"> </a>
														<a href="javascript:void(0)" class="anc_del" onClick="if(confirm('Do you want to remove?')){window.location.href='<?=$_SERVER['PHP_SELF']."?act=del&id=".$det1."&img=".$det4?>';return false;}"style="display: block;margin-top: -10px;margin-left: 105px;"><i class="fa fa-trash"></i></a>
													</div>
													<?php
												}
												?>
											</div>												 
										</div>
										
										<div class="form-row">
											<div class="col-md-12 mb-3">
												<label for="txtHeading">Content</label>
												<div class="input-group">													
													<textarea name="txtContent" type="text" value="" class="form-control" id="txtContent" ><?=@$det5?></textarea>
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