<?php include_once "includes/config.php"; 
include_once "includes/loginAuth.php"; 

//Table & Page Details
$tableName="tbl_inner_banners1";
$pageHeading="Inner Banners";
$pageAdd="innerBanners.php";
$pageList="innerBanners.php";

if(isset($_POST["butSubmit"]) && $_POST["butSubmit"]=="Submit"){
	$txtCurecases = $_POST['txtCurecases1'];
	$cat = $_REQUEST['id'];
	if($txtCurecases >0){
		for($i=1;$i<=$txtCurecases;$i++){
			$title = $_POST['txtTitle'.$i];	
			if($_FILES['txtImage'.$i]['name'] != ""){
				$result = $allClasses->forFileUpload_ren(SITEDOC_ROOT_PATH."images/", 'txtImage'.$i);			
				if($result){
					$imgName = $result;
					//$result = $allClasses->resizeImage(SITEDOC_ROOT_PATH."images/".$imgName,104,58,SITEDOC_ROOT_PATH."images/product_thumbs/".$imgName);
				}
				$image = $imgName;
				$sql="insert into tbl_inner_banners1(prop_id,title,image,date_created)values(?,?,?,now())";
				if($stmt = $mysqli->prepare($sql)){
					$s='sss';
					$stmt->bind_param($s,$cat,$title,$image);
					$flag=$stmt->execute();
					if($flag){
						$_SESSION['stat']= "SA";
					}else{
						$_SESSION['stat']= "FA";
					}
				}
			}else{
				$_SESSION['stat']= "ND";
			}
		}
	}else{
		$_SESSION['stat']= "ND";
	}
	$allClasses->forRedirect ($current_page); exit;
}

/*********************** Delete ***************************/
if(@$_REQUEST['act'] == 'del' &&  is_numeric($_REQUEST['id'])){
	$id=$_REQUEST['id'];
	
	if($stmt1 = $mysqli->prepare("select inc_img_id,image from $tableName where inc_img_id=?")) {
		$stmt1->bind_param('i', $id);
		$stmt1->execute();
		$stmt1->store_result();
		$stmt1->bind_result($inc_cat_id,$image);
		$stmt1->fetch();
		if($stmt1->num_rows>0){
			if($image!=""){
				unlink(SITEDOC_ROOT_PATH."images/".$image);
			}
			$sql="delete from $tableName where inc_img_id =?";
			if ($stmt = $mysqli->prepare($sql)){
				$s='i';
				$stmt->bind_param($s, $id);
				//echo "Prepare failed: (" . $mysqli->errno . ") " . $mysqli->error;
				$flag=$stmt->execute();
				if($flag){					
					$_SESSION['stat']="SD";					
				}else{
					$_SESSION['stat']="FD";
				}
				$allClasses->forRedirect ('innerBanners.php?id='.$_REQUEST['id2']);
				exit;
			}
		}	
	}
}

/*********************** Sort / Priority ***************************/
if(@$_POST['butSubmit']=="Update"){
	//echo 'hii';exit;
		for($k=1;$k<=$_POST['hidTotal'];$k++){
			$inc_id=@$_POST['hidID'.$k];
			$txtTitle=@$_POST['txtTitle'.$k];
			mysqli_query($mysqli,"update $tableName set title='".$txtTitle."' where inc_img_id='".$inc_id."'");
	}
	$_SESSION['stat']="SE";
	$allClasses->forRedirect ($current_page);
	exit;
}
?>
<!doctype html>
<html class="no-js" lang="en">
	<head>
    <?php include "includes/ui_meta_tags.php"; ?>
    <?php include "includes/ui_editor.php"; ?> 
<script>
function validate(){
   
	if(document.frmCase.txtCurecases1.value >0){ 
		
		for(i=1;i<=document.frmCase.txtCurecases1.value;i++){
			img = document.getElementById('txtImage'+i).value;
		if(img == ""){
			alert("image should not be empty.");
			document.getElementById('txtImage'+i).focus();
			return false;
		}
		
		var lpos = img.lastIndexOf('.');
		ext = img.substr(lpos+1);
		ext = ext.toLowerCase();
		if(ext != "jpeg" & ext !='gif' & ext !='png' & ext !='jpg'){
			alert("Please select a jpeg or jpg or gif or png image.");
			document.getElementById('txtImage'+i).focus();
			return false;
		}
			
		}
	}
return true;
}	
var vldnum=/^[0-9]+$/;
var i =0;	
function displayChildInfo(caseimages){
	
var txtImageDetails = "";
match=vldnum.test(caseimages);
if(!match){	  
alert("Enter numbers only.");
return false;
}else{
if(caseimages >0){
	txtImageDetails ='<div class="col-lg-12"><div class="card"><div class="card-body"><form action="" name="frmCase" method="POST" class="wrapper" onSubmit="return validate();" enctype="multipart/form-data"><input type="hidden" name="txtCurecases1" id="txtCurecases1" value='+caseimages+'><div class="form-body"><div class="row">';
	for(i=1;i<=caseimages;i++){
		txtImageDetails += '<div class="col-md-12 mb-3"><div class=""><label for="folder">Title'+i+'</label><div class="input-group"><input type="text" class="form-control" name="txtTitle'+i+'" id="txtTitle'+i+'"></div></div></div><div class="col-md-12 mb-3"><div class=""><label for="folder">Img'+i+'</label><div class="input-group"><input type="file" class="form-control" placeholder="12n" name="txtImage'+i+'" id="txtImage'+i+'"></div><small class="form-control-feedback">W x H:1349 x 261</small></div></div>';		
	}
	
}else{
	document.getElementById('divImageInfo').innerHTML = '';
}
}
if(txtImageDetails != ""){
document.getElementById('divImageInfo').innerHTML = txtImageDetails;
}
}			
	</script>
	<script language="javascript" type="text/javascript">
function go(id){
		window.location = 'innerBanners.php?id='+id;
}
</script>	
	</head>
	<body class="body-bg">
    <?php include "includes/ui_pre_loader.php"; ?>  
    <!-- preloader area end -->
		
    <!-- main wrapper start -->
    <div class="horizontal-main-wrapper">
			
			<?php include "includes/ui_header.php"; ?>  
			<!-- main header area  -->
			
        <?php include "includes/ui_menu.php"; ?>  
        <!-- header area end -->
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
							}else if($_SESSION['stat']=='SE' || $_SESSION['stat']=='SUCCESS'){
								$alertLabel='success';
								$alertMsg="Successfully updated..!";
							}else if($_SESSION['stat']=='FE' || $_SESSION['stat']=='FAIL'){
								$alertLabel='danger';
								$alertMsg='Sorry, unable to update, please try again later..!';
							}else if($_SESSION['stat']=='SD'){
								$alertLabel='success';
								$alertMsg="Successfully deleted..!";
							}else if($_SESSION['stat']=='FD'){
								$alertLabel='danger';
								$alertMsg='Sorry, unable to delete, please try again later..!';
							}else if($_SESSION['stat']=='ND' || $_SESSION['stat']=='EXIST'){
								$alertLabel='danger';
								$alertMsg='Required fields missing';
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
						<div class="row">                  
							<!-- Hoverable Rows Table start -->
							
							<div class="col-lg-12">
								<div class="card">
									<div class="card-body">
										<form class="wrapper" method="post" enctype="multipart/form-data">
											<h4 class="header-title"><?=$pageHeading?>
											<ul class="list-inline align-items-center pull-right">																			
												<li class="list-inline-item">
												<button type="submit" class="btn btn-info btn-xs" name="butSubmit" value="Submit">Save</button>
												</li>
											</ul>
											</h4>
											<div class="wrapper span-2">
												<div class="label_left">Title</div>
												<div class="label_right"><select name="txtCat" id="txtCat" class="form-control" style="width:100%;" onChange="return go(this.value);" required>
														<option value="" >--Select--</option>
														<option value="About" <?php if(@$_REQUEST['id'] == 'About'){ ?> selected="selected" <?php } ?>>Our Story</option>
														<option value="Founders" <?php if(@$_REQUEST['id'] == 'Founders'){ ?> selected="selected" <?php } ?>>Founders Message</option>
														<option value="Director" <?php if(@$_REQUEST['id'] == 'Director'){ ?> selected="selected" <?php } ?>>Director Message</option>
														<option value="Secretary" <?php if(@$_REQUEST['id'] == 'Secretary'){ ?> selected="selected" <?php } ?>>Secretary & Correspondent Message</option>
														<option value="Vision" <?php if(@$_REQUEST['id'] == 'Vision'){ ?> selected="selected" <?php } ?>>Vision, Mission & Objectives</option>
														<option value="Approvals" <?php if(@$_REQUEST['id'] == 'Approvals'){ ?> selected="selected" <?php } ?>>Approvals & Affiliations</option>
														<option value="Results" <?php if(@$_REQUEST['id'] == 'Results'){ ?> selected="selected" <?php } ?>>Results</option>
														<option value="News" <?php if(@$_REQUEST['id'] == 'News'){ ?> selected="selected" <?php } ?>>News</option>
														<option value="Careers" <?php if(@$_REQUEST['id'] == 'Careers'){ ?> selected="selected" <?php } ?>>Careers</option>
														<option value="Photo" <?php if(@$_REQUEST['id'] == 'Photo'){ ?> selected="selected" <?php } ?>>Photo</option>
														<option value="Video" <?php if(@$_REQUEST['id'] == 'Video'){ ?> selected="selected" <?php } ?>>Video</option>
														<option value="Faqs" <?php if(@$_REQUEST['id'] == 'Faqs'){ ?> selected="selected" <?php } ?>>Faqs</option>
														<option value="Testimonials" <?php if(@$_REQUEST['id'] == 'Testimonials'){ ?> selected="selected" <?php } ?>>Testimonials</option>
														<option value="Contactus" <?php if(@$_REQUEST['id'] == 'Contactus'){ ?> selected="selected" <?php } ?>>Contact Us</option>
													</select>
														</div>
											</div>
											<div class="wrapper span-2">
												<div class="label_left"> No Of Images</div>
												<div class="label_right"><input class="form-control" name="txtCurecases" type="text" id="txtCurecases" size="3" maxlength="2" value="0" onKeyUp="displayChildInfo(this.value)" />
																		<small class="form-control-feedback"> Enter Only 1 images you can upload </small></div>
											</div>
											<div class="wrapper span-2">
												<div class="label_left"></div>
												<div class="label_right">
												<div id="divImageInfo"></div>
												</div>
											</div>
										</form>
									</div>
								</div>
							</div>
							<?php 
if(@$_REQUEST['id']!=""){
	$id=$_REQUEST['id'];
 $query = "SELECT inc_img_id,title,image,date_created,date_last_updated FROM $tableName where prop_id='$id' ORDER BY inc_img_id DESC";
$res=mysqli_query($mysqli,$query);	
if(mysqli_num_rows($res)>0){ $i=1;
?>	
							<div class="col-lg-12 mt-3">
								<form method="POST">
									<div class="card">
										<div class="card-body">                                
											<h4 class="header-title"><?=$pageHeading?></h4>
											<div class="table-responsive">
												<table id="<?=$pageListName?>Table" class="table font-14">
													<thead class="bg-dark">
														<tr class="text-white">																								
															<th>S.No</th>                                                    
															<th>Image</th>                                                    
															<th class="pull-right">Action</th>
														</tr>
													</thead>
													<tbody>
														<?php 
														while($row = mysqli_fetch_array($res)){  
														?>	
														<input type="hidden" name="hidID<?=$i?>" value="<?=$row['inc_img_id']?>"  />
																<tr>																									
																	<td><?=$i?></td>
																	<td><img src="<?=SITE_PATH?>../images/<?=$row['image']?>" style="width: 10%;"></td>
																	<td class="pull-right">
																			<ul class="list-inline align-items-center">																			
																				<li class="list-inline-item">
																					<a href="javascript:void(0)" class="btn btn-xs btn-danger" onClick="if(confirm('Do you want to remove?')){window.location.href='<?=$_SERVER['PHP_SELF']."?act=del&id=".$row['inc_img_id']."&img=".$row['image']."&id2=".$_REQUEST['id']?>';return false;}" class="">Delete</a>
																				</li>
																			</ul>
																	</td>
																</tr>
																<?php $i++;} ?>
														
													</tbody>
												</table>
											</div>                                
										</div>
									</div>
									<input type="hidden"  name="hidTotal" value="<?=$i?>" />
								</form>
							</div>
							<?php } } ?>
							<!-- Hoverable Rows Table end -->												 
						</div>								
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