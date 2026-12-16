<?php include_once "includes/config.php"; 
include_once "includes/loginAuth.php"; 

//Table & Page Details
$tableName="tbl_welcome";
$pageHeading="About Content";
$pageList="wContent1.php";

/*********************** Add Banners ***************************/
if(isset($_POST["addBanner"]) && $_POST["addBanner"]=="Submit"){
	
	$name = mysqli_real_escape_string($mysqli,stripslashes($_POST['txtName']));
	$name2 = base64_encode($_POST['txtName2']);
	$link = base64_encode($_POST['txtLink']);
	$content = base64_encode($_POST['txtContent']);
	$name1 = base64_encode($_POST['txtname1']);
	$name3 = base64_encode($_POST['txtname3']);
	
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
	
	$sql="update tbl_welcome set image=?,title=?,link=?, content=?,name=?,name2=?,name3=? where inc_cat_id=2";
	if ($stmt = $mysqli->prepare($sql)){
		$si='sssssss';
		$stmt->bind_param($si,$imgName,$name,$link,$content,$name1,$name2,$name3);
		$flag=$stmt->execute();
		if($flag){
			$_SESSION['stat']="SE";
			$allClasses->forRedirect ("wContent1.php");
			exit;
		}else{
			$_SESSION['stat']="FE";
			$allClasses->forRedirect ("wContent1.php");
			exit;
		}
	}
}
if(@$_REQUEST['act'] == 'del' &&  is_numeric($_REQUEST['id'])){
	$id=$_REQUEST['id'];
	$img=$_REQUEST['img'];
	unlink(SITEDOC_ROOT_PATH."images/".$img);
	$flag=mysqli_query($mysqli,"update $tableName set image='' where inc_cat_id=2");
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
								$cid =2;
									if ($cat = $mysqli->prepare("select inc_cat_id,title,content,link,image,name,name2,name3 from tbl_welcome where inc_cat_id=?")) {
									$cat->bind_param('i',$cid );
									$cat->execute();
									$cat->store_result();
									if($cat->num_rows>0){
										$cat->bind_result($det1,$det2,$det4,$det5,$det3,$det8,$det9,$det10);
										$cat->fetch();
										
										$det9 = base64_decode($det9);
										$det9 = str_replace('\"', '"', $det9);
										$det9 = str_replace("\'", "'", $det9);
										$det5 = base64_decode($det5);
										$det5 = str_replace('\"', '"', $det5);
										$det5 = str_replace("\'", "'", $det5);
										$det8 = base64_decode($det8);
										$det8 = str_replace('\"', '"', $det8);
										$det8 = str_replace("\'", "'", $det8);
										$det10 = base64_decode($det10);
										$det10 = str_replace('\"', '"', $det10);
										$det10 = str_replace("\'", "'", $det10);
										
										$det4 = base64_decode($det4);
										$det4 = str_replace('\"', '"', $det4);
										$det4 = str_replace("\'", "'", $det4);
										
										$det2 = trim($det2);
										$det2 = str_replace('\"', '"', $det2);
										$det2 = str_replace("\'", "'", $det2);
										
										
										$cat->close();
									}
								}
									?> 		
						<div class="row">																					
							<div class="col-lg-4">								
								<div class="card">
									<div class="card-body">
										<h4 class="header-title">Understand what <?=$pageHeading?> <i class="fa fa-arrow-right pull-right"></i></h4><hr>										 
										<a href="../img/wcontent1.png" target="_blank"><img src="../img/wcontent1.png"></a>
										
									</div>
								</div>								
							</div>
							<div class="col-lg-8">
								<div class="card">
									<div class="card-body">										
										<h4 class="header-title"><?=$pageHeading?></h4><hr>										 
										<div class="form-row">																																										
											<div class="col-md-12 mb-3">
												<label for="txtName">Title </label>
												<div class="input-group">													
													<input name="txtName" type="text" value="<?=@$det2?>" class="form-control" id="txtName" >
													<div id="txtNameErr"></div>
												</div>
											</div>																																	
										</div>
										
										<div class="form-row" style="display:none;">																																										
											<div class="col-md-12 mb-3">
												<label for="txtName">Link</label>
												<div class="input-group">													
													<input name="txtLink" type="text" value="<?=@$det5?>" class="form-control" id="txtLink">
													<div id="txtNameErr"></div>
												</div>
											</div>																																	
										</div>
										<div class="form-row" >												
											<div class="col-6 mb-3">
												<label for="txtImage">Image</label>	
												<input type="file" name="txtImage" id="txtImage" class="form-control" accept="image/*">										
												<p class="info">Recommended: W x H : 689 x 689 - jpg / png format </p>
											</div>												 
											<div class="col-6 mb-3">
												<?php
												if(@$det3!=''){
													echo '<input type="hidden" name="hid_image" value="'.$det3.'">';	
													?>
													<div class="wrapper" style="margin-bottom:10px">
														<div class="finput">
															<a href="../images/<?=$det3?>" target="_blank" alt="" title=""><img src="../images/<?=$det3?>" width="100" ></a>
															<a href="javascript:void(0)" class="anc_del" onClick="if(confirm('Do you want to remove?')){window.location.href='<?=$_SERVER['PHP_SELF']."?act=del&id=".$det1."&img=".$det3?>';return false;}"style="margin-top:40px;"><i class="fa fa-trash"></i></a>
														</div>
													</div>									
													<?php 
												}
												?>	
											</div>												 
										</div>	
										<div class="form-row" style="display:none;">																																										
											<div class="col-md-12 mb-3">
												<label for="txtName">Title 3</label>
												<div class="input-group">													
													<input name="txtName2" type="text" value="<?=@$det9?>" class="form-control" id="txtName2">
													<div id="txtNameErr"></div>
												</div>
											</div>																																	
										</div>
										<div class="form-row" >																																										
											<div class="col-md-12 mb-3">
												<label for="txtName">Content</label>
												<div class="input-group">													
													<textarea name="txtContent" type="text" class="form-control" id="txtContent" ><?=@$det4?></textarea>
													<div id="txtNameErr"></div>
												</div>
											</div>																																	
										</div>
										
										<div class="form-row" style="display:none;">																																										
											<div class="col-md-12 mb-3">
												<label for="txtName">Link</label>
												<div class="input-group">													
													<input name="txtname1" type="text" value="<?=@$det8?>" class="form-control" id="txtname1" >
													<div id="txtNameErr"></div>
												</div>
											</div>																																	
										</div>
										
											
										
										<div class="form-row" style="display:none;">
											<div class="col-md-12 mb-3">
												<label for="txtDesc">Link</label>
												<div class="input-group">													
													<input name="txtname3" type="text" value="<?=@$det10?>" class="form-control" id="txtname3" >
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