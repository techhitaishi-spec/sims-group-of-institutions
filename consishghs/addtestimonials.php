<?php include_once "includes/config.php"; 
include_once "includes/loginAuth.php"; 

//Table & Page Details
$tableName="tbl_testimonials";
$pageHeading="Testimonials";
$pageAdd="addtestimonials.php";
$pageList="testimonials.php";
$pgimage="testimonials.png";

if(isset($_POST["subBanner"]) && $_POST["subBanner"]=="Submit"){
 
	$name=str_replace("'","",$_POST['txtName']);
	$content=mysqli_real_escape_string($mysqli,$_POST['txtContent']);
	
	$link=str_replace("'","",$_POST['txtLink']);
	$videolink=str_replace("'","",$_POST['txtvideolink']);
	$st=$_POST['txtst'];
	$ky=base64_encode($_POST['txtky']);
	$de=base64_encode($_POST['txtde']);
	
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
		$result = $allClasses->forFileUpload_ren(SITEDOC_ROOT_PATH."images/", 'txtImage1');
		
		if($result){
			$imgName1 = $result;
			if(@$_POST['hid_image1']!= ""){
				unlink(SITEDOC_ROOT_PATH."images/".$_POST['hid_image1']);
			}
		}
	}else{
		$imgName1 = $_POST['hid_image1'];
	}
	
	if($curl==""){
		$curl=preg_replace("/[^[:alnum:][:space:]]/u", '', $name);
		$curl=str_replace('   ',' ',$curl);
		$curl=str_replace('  ',' ',$curl);
		$curl=strtolower(str_replace(' ','-',$curl));
	} 
	
	if(@$_POST['hid_action']=="editcat" && @$_POST['hid_cat_id']!=""){
		$sql = "update $tableName set title='".$name."',image='".$rimgName1."',content='".$content."',link='".$link."',curl='".$curl."',videolink='".$imgName1."',meta_title='".$st."',meta_keywords='".$ky."',meta_descr='".$de."' where inc_cat_id=".$_POST['hid_cat_id'];
		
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
		$sql="insert into $tableName(title,link,image,content,curl,status,dt_created,videolink,meta_title,meta_keywords,meta_descr)values('".$name."','".$link."','".$rimgName1."','".$content."','".$curl."','1',now(),'".$imgName1."','".$st."','".$ky."','".$de."')";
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

	 
	$sql="update tbl_quicklinks4 set image ='".$hdnListCL."' where inc_cat_id=?";
	if ($stmt = $mysqli->prepare($sql)){
		$s='i';
		$stmt->bind_param($s, $id);
		//echo "Prepare failed: (" . $mysqli->errno . ") " . $mysqli->error;
		//exit;
		$flag=$stmt->execute();
		if($flag){			
			$_SESSION['stat']="SE";
			$allClasses->forRedirect ("quicklinks4.php");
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
								if ($cat = $mysqli->prepare("select inc_cat_id,title,link,image,content,curl,icon,videolink,meta_title,meta_keywords,meta_descr from $tableName where inc_cat_id=?")) {
										$cat->bind_param('i',$cid );
										$cat->execute();
										$cat->store_result();
										if($cat->num_rows>0){
											$cat->bind_result($det1,$det2,$det3,$det4,$det5,$det6,$det7,$det8,$det11,$det12,$det13);
											$cat->fetch();				
											
											$det12 = base64_decode($det12);
											$det12 = str_replace('\"', '"', $det12);
											$det12 = str_replace("\'", "'", $det12);	
											$det13 = base64_decode($det13);
											$det13 = str_replace('\"', '"', $det13);
											$det13 = str_replace("\'", "'", $det13);	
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
												<label for="txtName">Name</label>
												<div class="input-group">													
													<input name="txtName" type="text" value="<?=@$det2?>" class="form-control" id="txtName">
												</div>
											</div>																																																																												
										</div>								
										
										
										<div class="form-row">												
											<div class="col-6 mb-3">
												<label for="txtImage1">Image</label>	
												<input name="txtImage1" type="file" class="form-control" id="txtImage1" >										
												<p class="info">Recommended: W x H : 689 x 689 - jpg / png format </p>
											</div>												 
											<div class="col-6 mb-3">
												<?php 
												if(@$det8!=''){
													echo '<input type="hidden" name="hid_image1" value="'.$det8.'">';	
													?>
													<div class="">
														<a href="../images/<?=$det8?>" target="_blank"><img src="../images/<?=$det8?>" style="background-color:#333; padding:10px;" width="100"> </a>
														<a href="javascript:void(0)" class="anc_del" onClick="if(confirm('Do you want to remove?')){window.location.href='<?=$_SERVER['PHP_SELF']."?act=del&id=".$det1."&img=".$det8?>';return false;}"style="display: block;margin-top: -10px;margin-left: 105px;"><i class="fa fa-trash"></i></a>
													</div>
													<?php
												}
												?>
											</div>												 
										</div>		
										<div class="form-row" style="display:none;">												
											<div class="col-6 mb-3">
												<label for="txtImage">Images</label>	
												<input type="file" name="txtImage[]" value="<?=$det4?>" id="txtImage" class="form-control" accept="image/*" multiple>	
												<p class="info">Recommended: W x H : 256 x 256 - jpg / png format </p>
											</div>												 
											<div class="col-6 mb-3">
												<?php
													if(@$det4!= ""){
														echo '<input type="hidden" name="hid_image" value="'.$det4.'">';	
														$det8A=explode(',',$det4);
														foreach(@$det8A as $k){
															?>
															<img src="<?=SITE_IMG_PATH.$k?>" style="width:60px;height:60px;padding:5px;margin-top:10px;background:#eee;border-radius:5px;margin-left:20px;">
															<a href="javascript:void(0)" onClick="if(confirm('Do you want to remove?')){window.location.href='<?=$_SERVER['PHP_SELF']."?act=del&id=".$det1."&img_name=".@$k."&img_a=".$det4?>';return false;}" style="text-decoration:none;background:#eee;border-radius:5px;">
																				<i class="fa fa-trash" style="color:#FF0000;font-size:12px;position:absolute;margin:55px 4px 0px 3px;" title="Delete"></i>
																			</a>
															<?php
														}											
													}
												 ?>
											</div>												 
										</div>
										<div class="form-row" style="display:none;">
											<div class="col-md-12 mb-3">
												<label for="txtHeading">Designation</label>
												<div class="input-group">													
													<input name="txtst" type="text" value="<?=@$det11?>" class="form-control" id="txtst" >
												</div>												
											</div>												
										</div>
										<div class="form-row" style="display:none;">
											<div class="col-md-12 mb-3">
												<label for="txtHeading">Content 1</label>
												<div class="input-group">													
													<input name="txtLink" type="text" value="<?=@$det3?>" class="form-control" id="txtLink">
												</div>												
											</div>												
										</div>	
										<div class="form-row">
											<div class="col-md-12 mb-3">
												<label for="txtHeading">Content</label>
												<div class="input-group">													
													<textarea name="txtContent" type="text" class="form-control" id="txtContent" value=""><?=@$det5?></textarea>
												</div>												
											</div>												
										</div>
										
										
										
										<div class="form-row" style="display:none;">
											<div class="col-md-12 mb-3">
												<label for="txtHeading">Seo Keywords</label>
												<div class="input-group">													
													<input name="txtky" type="text" value="<?=@$det12?>" class="form-control" id="txtky" >
												</div>												
											</div>												
										</div>
										<div class="form-row" style="display:none;">
											<div class="col-md-12 mb-3">
												<label for="txtHeading">Seo Description</label>
												<div class="input-group">													
													<input name="txtde" type="text" value="<?=@$det13?>" class="form-control" id="txtde" >
												</div>												
											</div>												
										</div>												
										<div class="form-row">
											<button name="subBanner" value="Submit" class="btn btn-primary btn-xs mr-3" type="submit">Submit</button>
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