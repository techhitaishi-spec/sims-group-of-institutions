<?php include_once "includes/config.php"; 
include_once "includes/loginAuth.php"; 

//Table & Page Details
$tableName="tbl_welcome";
$pageHeading="Content";
$pageList="wContent.php";

/*********************** Add Banners ***************************/
if(isset($_POST["addBanner"]) && $_POST["addBanner"]=="Submit"){
	
	$name = mysqli_real_escape_string($mysqli,stripslashes($_POST['txtName']));
	$link = mysqli_real_escape_string($mysqli,stripslashes($_POST['txtLink']));
	$content = base64_encode($_POST['txtContent']);
	$name1 = mysqli_real_escape_string($mysqli,stripslashes($_POST['txtname1']));
	$name2 = $_POST['txtname2'];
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
	if($_FILES['txtImage1']['name'] != ""){
		$result1 = $allClasses->forFileUpload_ren(SITEDOC_ROOT_PATH."images/", 'txtImage1');
		
		if($result1){
			$imgName1 = $result1;
			if(@$_POST['hid_image1']!= ""){
				unlink(SITEDOC_ROOT_PATH."images/".$_POST['hid_image1']);
			}
		}
	}else{
		$imgName1 = $_POST['hid_image1'];
	}
	
	
	$sql="update tbl_welcome set image=?,title=?,link=?, content=?,name=?,name2=?,name3=? where inc_cat_id=1";
	if ($stmt = $mysqli->prepare($sql)){
		$si='sssssss';
		$stmt->bind_param($si,$imgName,$name,$link,$content,$name1,$imgName1,$name2);
		$flag=$stmt->execute();
	//	echo "Prepare failed: (" . $mysqli->errno . ") " . $mysqli->error; exit;
		if($flag){
			$_SESSION['stat']="SE";
			$allClasses->forRedirect ("wContent.php");
			exit;
		}else{
			$_SESSION['stat']="FE";
			$allClasses->forRedirect ("wContent.php");
			exit;
		}
	}
}
?>
<?php
if(@$_REQUEST['act'] == 'del' &&  is_numeric($_REQUEST['id'])){
	$id=$_REQUEST['id'];
	$img=$_REQUEST['img'];
	unlink(SITEDOC_ROOT_PATH."images/".$img);
	$flag=mysqli_query($mysqli,"update $tableName set image='' where inc_cat_id=1");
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
						if($_SESSION['stat']=='SE'){
							$alertLabel='success';
							$alertMsg='Successfully updated';
						}else if($_SESSION['stat']=='FE'){
							$alertLabel='danger';
							$alertMsg='Sorry, unable to update, please try again later';
						}else if($_SESSION['stat']=='EXIST'){
							$alertLabel='danger';
							$alertMsg='Sorry, you have already added this data';
						}else if($_SESSION['stat']=='ND'){
							$alertLabel='danger';
							$alertMsg='Please fill all required fields';
						}else{
							$alertLabel='danger';
							$alertMsg='unable to update, please contact administrator';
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
						<?php
								$cid =1;
									if ($cat = $mysqli->prepare("select inc_cat_id,title,content,link,image,name,name2,name3 from tbl_welcome where inc_cat_id=?")) {
									$cat->bind_param('i',$cid );
									$cat->execute();
									$cat->store_result();
									if($cat->num_rows>0){
										$cat->bind_result($det1,$det2,$det4,$det5,$det3,$det8,$det9,$det10);
										$cat->fetch();
										
										
										$det4 = base64_decode($det4);
										$det4 = str_replace('\"', '"', $det4);
										$det4 = str_replace("\'", "'", $det4);
										$det5 = str_replace('\"', '"', $det5);
										$det5 = str_replace("\'", "'", $det5);
										
										$det2 = trim($det2);
										$det2 = str_replace('\"', '"', $det2);
										$det2 = str_replace("\'", "'", $det2);
										$det8 = trim($det8);
										$det8 = str_replace('\"', '"', $det8);
										$det8 = str_replace("\'", "'", $det8);
										
										
										$cat->close();
									}
								}
									?> 					
						<div class="row">																					
							<div class="col-lg-4">								
								<div class="card">
									<div class="card-body">
										<h4 class="header-title">Understand what <?=$pageHeading?> <i class="fa fa-arrow-right pull-right"></i></h4><hr>										 
										<a href="../img/content.png" target="_blank"><img src="../img/content.png"></a>
										
									</div>
								</div>								
							</div>
							<div class="col-lg-8">
								<div class="card">
									<div class="card-body">										
										<h4 class="header-title"><?=$pageHeading?></h4><hr>										 
										<div class="form-row">																																										
											<div class="col-md-12 mb-3">
												<label for="txtName">Title</label>
												<div class="input-group">													
													<input name="txtName" type="text" value="<?=@$det2?>" class="form-control" id="txtName" >
													<div id="txtNameErr"></div>
												</div>
											</div>																																	
										</div>
										<div class="form-row">												
											<div class="col-6 mb-3">
												<label for="txtImage">Image</label>	
												<input name="txtImage" type="file" class="form-control" id="txtImage" >										
												<p class="info">Recommended: W x H : 1349 x 394 - jpg / png format </p>
											</div>												 
											<div class="col-6 mb-3">
												<?php 
												if(@$det3!=''){
													echo '<input type="hidden" name="hid_image" value="'.$det3.'">';	
													?>
													<div class="">
														<a href="../images/<?=$det3?>" target="_blank"><img src="../images/<?=$det3?>" style="background-color:#333; padding:10px;margin-top: 25px;" width="100"> </a>
														<a href="javascript:void(0)" class="anc_del" onClick="if(confirm('Do you want to remove?')){window.location.href='<?=$_SERVER['PHP_SELF']."?act=del&id=".$det1."&img=".$det3?>';return false;}"style="display: block;margin-top: -10px;margin-left: 105px;"><i class="fa fa-trash"></i></a>
													</div>
													<?php
												}
												?>
											</div>												 
										</div>		
										<div class="form-row">																																										
											<div class="col-md-12 mb-3">
												<label for="txtName">Link</label>
												<div class="input-group">													
													<input name="txtLink" type="text" value="<?=@$det5?>" class="form-control" id="txtLink" >
													<div id="txtNameErr"></div>
												</div>
											</div>																																	
										</div>
										
										<div class="form-row" style="display:none;">																																										
											<div class="col-md-12 mb-3">
												<label for="txtName">Link 2 </label>
												<div class="input-group">													
													<input name="txtname2" type="text" value="<?=@$det10?>" class="form-control" id="txtname2" >
													<div id="txtNameErr"></div>
												</div>
											</div>																																	
										</div>
										<div class="form-row" style="display:none;">																																										
											<div class="col-md-12 mb-3">
												<label for="txtName">Title 4</label>
												<div class="input-group">													
													<input name="txtname1" type="text" value="<?=@$det8?>" class="form-control" id="txtname1" >
													<div id="txtNameErr"></div>
												</div>
											</div>																																	
										</div>
										
										
										
										
										
										<div class="form-row" style="display:none;">												
											<div class="col-6 mb-3">
												<label for="txtImage1">Image</label>	
												<input name="txtImage1" type="file" class="form-control" id="txtImage1" >										
												<p class="info">Recommended: W x H : 689 x 689 - jpg / png format </p>
											</div>												 
											<div class="col-6 mb-3">
												<?php 
												if(@$det9!=''){
													echo '<input type="hidden" name="hid_image1" value="'.$det9.'">';	
													?>
													<div class="">
														<a href="../images/<?=$det9?>" target="_blank"><img src="../images/<?=$det9?>" style="background-color:#333; padding:10px;" width="100"> </a>
														<a href="javascript:void(0)" class="anc_del" onClick="if(confirm('Do you want to remove?')){window.location.href='<?=$_SERVER['PHP_SELF']."?act=del&id=".$det1."&img=".$det9?>';return false;}"style="display: block;margin-top: -10px;margin-left: 105px;"><i class="fa fa-trash"></i></a>
													</div>
													<?php
												}
												?>
											</div>												 
										</div>		
										<div class="form-row">
											<div class="col-md-12 mb-3">
												<label for="txtDesc">Content</label>
												<div class="input-group">													
													<textarea name="txtContent" class="form-control"><?php echo @$det4; ?></textarea>
												</div>												
											</div>												
										</div>	
										<div class="form-row">
											<button name="addBanner" class="btn btn-primary btn-xs mr-3" type="submit" onClick="" value="Submit">Submit</button>
											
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