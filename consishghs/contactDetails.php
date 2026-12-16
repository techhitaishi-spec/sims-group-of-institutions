<?php include_once "includes/config.php"; 
include_once "includes/loginAuth.php"; 

//Table & Page Details
$tableName="tbl_other_links";
$pageHeading="Contact Details";
$pageList="contactDetails.php";

/*********************** Add Banners ***************************/
if(isset($_POST["updateContact"]) && $_POST["updateContact"]=="Save"){
	
    $id=0;
	$mail=$_POST['txtMail'];
	$phone=$_POST['txtPhone'];
	$facebook=$_POST['txtFace'];
	$addr=$_POST['txtAddr'];
	$linked=$_POST['txtLinked'];
	$twitter=$_POST['txtTwitter'];
	$gplus=$_POST['txtgoogle'];
	$youtube=$_POST['txtYT'];
	$dt_created=$_POST['txtMap'];
	$web=$_POST['txtWeb'];
	$numbers=$_POST['txtnumbers'];
	$emails=$_POST['txtemails'];
	
	if($_POST['hid_action']=="editcat" && $_POST['hid_contact_id']!=""){
	
		$sql="update tbl_other_links set mail =?,phone =?,face=?,linked=?,twitter=?,youtube=?,google_plus=?,addr=?,dt_created=?,web=?,numbers=?,emails=? where cid=?";
		
		if ($stmt = $mysqli->prepare($sql)){
			$bind='ssssssssssssi';
			$stmt->bind_param($bind,$mail,$phone,$facebook,$linked,$twitter,$youtube,$gplus,$addr,$dt_created,$web,$numbers,$emails,$_POST['hid_contact_id']);
			$flag=$stmt->execute();
			//echo "Prepare failed: (" . $mysqli->errno . ") " . $mysqli->error;  exit;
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
						if($_SESSION['stat']=='SUCCESS'){
							$alertLabel='success';
							$alertMsg='Successfully added';
						}else if($_SESSION['stat']=='FAILED'){
							$alertLabel='danger';
							$alertMsg='Sorry, unable to add, please try again later';
						}else if($_SESSION['stat']=='EXIST'){
							$alertLabel='danger';
							$alertMsg='Sorry, you have already added this data';
						}else if($_SESSION['stat']=='ND'){
							$alertLabel='danger';
							$alertMsg='Please fill all required fields';
						}else if($_SESSION['stat']=='SE'){
							$alertLabel='success';
							$alertMsg='Updated Sucessfully';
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
							$cid=777;
						if ($cat = $mysqli->prepare("select * from tbl_other_links where cid =?")) {
								//echo "Prepare failed: (" . $mysqli->errno . ") " . $mysqli->error;
								$cat->bind_param('i',$cid );
								$cat->execute();
								$cat->store_result();
								if($cat->num_rows>0){
									$cat->bind_result($cid,$mail,$phone,$facebook,$linked,$twitter,$youtube,$google_plus,$addr,$web,$numbers,$emails,$dt_created);
									$cat->fetch();
									
									echo '<input type="hidden" name="hid_contact_id" value="'.$cid.'" />';
									echo '<input type="hidden" name="hid_action" value="editcat" />';
									$cat->close();
								}
							}
							?> 
						<div class="row">																					
							<div class="col-lg-6">
								<div class="card">
									<div class="card-body">										
										<h4 class="header-title">Update <?=$pageHeading?></h4><hr>										 
										<div class="form-row">																																										
											<div class="col-md-12 mb-3">
												<label for="txtName">Email Address *</label>
												<div class="input-group">													
													<input name="txtMail" type="text" value="<?=$mail?>" class="form-control" id="txtMail" >													
												</div>
												<p class="info">All contact enquires will reach this email id</p>
											</div>																																	
										</div>
										<div class="form-row">																																										
											<div class="col-md-12 mb-3">
												<label for="txtName">Contact Number *</label>
												<div class="input-group">													
													<input name="txtPhone" type="text" value="<?=$phone?>" class="form-control" id="txtPhone" >													
												</div>
												
											</div>																																	
										</div>
										<div class="form-row" style="display:none;">																																										
											<div class="col-md-12 mb-3">
												<label for="txtName">Fax</label>
												<div class="input-group">													
													<input name="txtWeb" type="text" value="<?=$web?>" class="form-control" id="txtWeb" >													
												</div>
												
											</div>																																	
										</div>		
										<div class="form-row has-primary">
											<div class="col-md-12 mb-3">
												<label for="txtDesc">Address</label>
												<div class="input-group">													
													<textarea class="form-control" style="" name="txtAddr" id="txtAddr" ><?=$addr?></textarea>												
												</div>												
											</div>												
										</div>										 												 	
									</div>
								</div>								
							</div> 							 
							<div class="col-lg-6">								
								<div class="card">
									<div class="card-body">										
										<h4 class="header-title">Social Details</h4><hr>										 										 
										<div class="form-row">																																										
											<div class="col-md-12 mb-3">
												<label for="txtName">Facebook</label>
												<div class="input-group">													
													<input name="txtFace" type="text" value="<?=$facebook?>" class="form-control" id="txtFace" >
												</div>												
											</div>																																	
										</div>
										<div class="form-row" style="display:none;">																																										
											<div class="col-md-12 mb-3">
												<label for="txtName">Twitter</label>
												<div class="input-group">													
													<input name="txtTwitter" type="text" value="<?=$twitter?>" class="form-control" id="txtTwitter" >
												</div>												
											</div>																																	
										</div>
										<div class="form-row">																																										
											<div class="col-md-12 mb-3">
												<label for="txtName">Instagram</label>
												<div class="input-group">													
													<input name="txtYT" type="text" value="<?=$youtube?>" class="form-control" id="txtYT" >
												</div>												
											</div>																																	
										</div>
										<div class="form-row">																																										
											<div class="col-md-12 mb-3">
												<label for="txtName">Linkedin</label>
												<div class="input-group">													
													<input name="txtLinked" type="text" value="<?=$linked?>" class="form-control" id="txtLinked" >
												</div>												
											</div>																																	
										</div>
										<div class="form-row">																																										
											<div class="col-md-12 mb-3">
												<label for="txtName">Google Map</label>
												<div class="input-group">													
													<input name="txtMap" type="text" class="form-control" id="txtMap" value="<?=$dt_created?>">												
												</div>												
											</div>																																	
										</div>	
									</div>
								</div>								
							</div>
						</div>	
						<div class="row">									
							<div class="col-lg-12">									
								<div class="card mt-3">									
									<div class="card-body">										
										<div class="form-row">
											<button name="updateContact" class="btn btn-primary btn-xs mr-3" type="submit" onClick="" value="Save">Submit</button>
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