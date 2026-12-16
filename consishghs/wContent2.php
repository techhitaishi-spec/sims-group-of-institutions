<?php include_once "includes/config.php"; 
include_once "includes/loginAuth.php"; 

//Table & Page Details
$tableName="tbl_welcome";
$pageHeading="Content";
$pageList="wContent2.php";
$pgimage="wContent2.png";

/*********************** Add Banners ***************************/
if(isset($_POST["addBanner"]) && $_POST["addBanner"]=="Submit"){
	
	$name = mysqli_real_escape_string($mysqli,stripslashes($_POST['txtName']));
	$link = $_POST['txtLink'];
	$content = base64_encode($_POST['txtContent']);
	$name1 = $_POST['txtname1'];
	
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
	
	
	$sql="update tbl_welcome set image=?,title=?,link=?, content=?,name=?,name2=? where inc_cat_id=3";
	if ($stmt = $mysqli->prepare($sql)){
		$si='ssssss';
		$stmt->bind_param($si,$rimgName1,$name,$link,$content,$name1,$imgName1);
		$flag=$stmt->execute();
	//	echo "Prepare failed: (" . $mysqli->errno . ") " . $mysqli->error; exit;
		if($flag){
			$_SESSION['stat']="SE";
			$allClasses->forRedirect ("wContent2.php");
			exit;
		}else{
			$_SESSION['stat']="FE";
			$allClasses->forRedirect ("wContent2.php");
			exit;
		}
	}
}
?>
<?php
//Delete Gallery Images
if(@$_REQUEST['act'] == 'del' && $_REQUEST['id']!='')
{
	 $id=$_REQUEST['id'];
	$hdnListCL=$_REQUEST['img_a'];
	$img_a=$_REQUEST['img_name'];
 
	$hdnListCL=explode(',',$hdnListCL);
	$index = array_search($img_a,$hdnListCL);
	if($index !== false){
			unset($hdnListCL[$index]);
			unlink(SITE_IMG_PATH.$img_a);			
	}
	$hdnListCL=implode(',',$hdnListCL);

	 
	$sql="update tbl_welcome set image ='".$hdnListCL."' where inc_cat_id=3";
	if ($stmt = $mysqli->prepare($sql)){
		//echo "Prepare failed: (" . $mysqli->errno . ") " . $mysqli->error;
		//exit;
		$flag=$stmt->execute();
		if($flag){			
			$_SESSION['stat']="SE";
			$allClasses->forRedirect ("wContent2.php");
			exit;
		}else{
			$_SESSION['stat']="FE";
			$allClasses->forRedirect ($current_page);
			exit;
		}
	}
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
								$cid =3;
									if ($cat = $mysqli->prepare("select inc_cat_id,title,content,link,image,name,name2 from tbl_welcome where inc_cat_id=?")) {
									$cat->bind_param('i',$cid );
									$cat->execute();
									$cat->store_result();
									if($cat->num_rows>0){
										$cat->bind_result($det1,$det2,$det4,$det5,$det3,$det8,$det9);
										$cat->fetch();
										
										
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
										<a href="../img/<?=$pgimage?>" target="_blank"><img src="../img/<?=$pgimage?>"></a>
										
									</div>
								</div>								
							</div>
							<div class="col-lg-8">
								<div class="card">
									<div class="card-body">										
										<h4 class="header-title"><?=$pageHeading?></h4><hr>										 
										
										
										<div class="form-row">																																										
											<div class="col-md-12 mb-3">
												<label for="txtName">Content</label>
												<div class="input-group">													
													<textarea name="txtname1" type="text" value="" class="form-control" id="txtname1" ><?=@$det8?></textarea>
													<div id="txtNameErr"></div>
												</div>
											</div>																																	
										</div>
										
										
										
										<div class="form-row">												
											<div class="col-6 mb-3">
												<label for="txtImage">Image</label>	
												<input type="file" name="txtImage[]" value="<?=$det3?>" id="txtImage" class="form-control" accept="image/*" multiple>							
												<p class="info">Recommended: W x H : 256 x 256 - jpg / png format </p>
											</div>												 
											<div class="col-6 mb-3">
												<?php
													if(@$det3!= ""){
														echo '<input type="hidden" name="hid_image" value="'.$det3.'">';	
														$det8A=explode(',',$det3);
														foreach(@$det8A as $k){
															?>
															<img src="<?=SITE_IMG_PATH.$k?>" style="width:60px;height:60px;padding:5px;margin-top:10px;background:#eee;border-radius:5px;margin-left:20px;">
															<a href="javascript:void(0)" onClick="if(confirm('Do you want to remove?')){window.location.href='<?=$_SERVER['PHP_SELF']."?act=del&id=".$det1."&img_name=".@$k."&img_a=".$det3?>';return false;}" style="text-decoration:none;background:#eee;border-radius:5px;">
																				<i class="fa fa-trash" style="color:#FF0000;font-size:12px;position:absolute;margin:55px 4px 0px 3px;" title="Delete"></i>
																			</a>
															<?php
														}											
													}
												 ?>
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
													</div>
													<?php
												}
												?>
											</div>												 
										</div>		
										<div class="form-row" style="display:none;">																																										
											<div class="col-md-12 mb-3">
												<label for="txtName">Link</label>
												<div class="input-group">													
													<input name="txtLink" type="text" value="<?=@$det5?>" class="form-control" id="txtLink" >
													<div id="txtNameErr"></div>
												</div>
											</div>																																	
										</div>
										<div class="form-row">	
											<div class="col-md-12 mb-3">
												<label for="txtName">Content</label>
												<div class="input-group">													
													<textarea name="txtContent" class="form-control" value=""><?php echo @$det4; ?></textarea>
													<div id="txtNameErr"></div>
												</div>
											</div>																																	
										</div>	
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