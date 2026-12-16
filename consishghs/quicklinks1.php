<?php include_once "includes/config.php"; 
include_once "includes/loginAuth.php"; 


//Table & Page Details
$tableName="tbl_quicklinks1";
$pageHeading="Quicklinks";
$pageAdd="addquicklinks1.php";
$pageList="quicklinks1.php";



/*********************** Add Banners ***************************/
if(isset($_POST["subBanner"]) && $_POST["subBanner"]=="Submit"){

	$txtName=$_POST['txtName'];
	$txtLink=$_POST['txtLink'];
	$txtvideolink=$_POST['txtvideolink'];
	$txtContent=base64_encode($_POST['txtContent']);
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
		
	$sql = "update $tableName set title='".$txtName."',content='".$txtContent."',videolink='".$txtvideolink."',image='".$imgName."',link='".$imgName1."' where inc_cat_id=1";	
	if($sql != ""){
		$result = mysqli_query($mysqli,$sql);
		$error = mysqli_error($mysqli);
		if($error == ""){
			$_SESSION['stat']="SE";
			$allClasses->forRedirect ($pageList);
			exit;
		}else{
			$_SESSION['stat']="FE";
			$allClasses->forRedirect ($pg);
			exit;
		}
	}	 
}



if(@$_REQUEST['act']=="delete" && @$_REQUEST['cid']!=""){
$sql="delete from $tableName where inc_cat_id='".$_REQUEST['cid']."'";
mysqli_query($mysqli,$sql);
$_SESSION['stat']="SD";
$allClasses->forRedirect ($pageList);
exit;
}
?>
<?php 
	if(@$_POST['butSubmit']=="Update"){
	for($k=1;$k<=$_POST['hidTotal'];$k++){
		$inc_id=@$_POST['hidID'.$k];
		//echo "update $tableName set priority='".@$_POST['txtPriority'.$k]."' where inc_cat_id='".$inc_id."'"; exit;
		mysqli_query($mysqli,"update $tableName set priority='".@$_POST['txtPriority'.$k]."' where inc_cat_id='".$inc_id."'");
	}
	$_SESSION['stat']="SE";
	$allClasses->forRedirect ($pageList);
	exit;
}
	?>
<?php 
if(@$_REQUEST['act']=="editSatus" && $_REQUEST['id']!="" ){
	if(@ $_REQUEST['changeStatus']=="1" || @$_REQUEST['changeStatus']=="0" ){
		$sql="select inc_cat_id from $tableName where inc_cat_id=?";
		if ($stmt = $mysqli->prepare($sql)){
			$i='i';
			$stmt->bind_param($i,$_REQUEST['id']);
			$flag=$stmt->execute();
			$stmt->store_result();
			if($stmt->num_rows>0){
				$sql="update $tableName set status=? where inc_cat_id=?";
				if ($stmt = $mysqli->prepare($sql)){
					$ii='ss';
					$stmt->bind_param($ii,$_REQUEST['changeStatus'],$_REQUEST['id']);
					$flag=$stmt->execute();
					//echo "Prepare failed: (" . $mysqli->errno . ") " . $mysqli->error;
					if($flag){
						$_SESSION['stat']="SE";
						$allClasses->forRedirect ($pageList);
						exit;
					}else{
						$_SESSION['stat']="FE";
						$allClasses->forRedirect ($pageList);
						exit;
					}
				}
			}
		}
	}
}
?>
<!doctype html>
<html class="no-js" lang="en">
	<head>
    <?php include "includes/ui_meta_tags.php"; ?>
    <?php include "includes/ui_editor.php"; ?> 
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
							<div class="col-lg-3">								
								<div class="card">
									<div class="card-body">
										<h4 class="header-title">Understand What <?=$pageHeading?> <i class="fa fa-arrow-right pull-right"></i></h4><hr>										 
										<a href="../img/quicklinks1.png" target="_blank"><img src="../img/quicklinks1.png"></a>
										
									</div>
								</div>								
							</div>
							<div class="col-lg-4" style="display:none;">
								<form id="courseFormId" action="" class="needs-validation" novalidate="" enctype="multipart/form-data" method="POST">					 	
									<?php
								$cid="1";
							if ($cat = $mysqli->prepare("select inc_cat_id,title,link,content,curl,videolink,image from $tableName where inc_cat_id=?")) {
									$cat->bind_param('i',$cid );
									$cat->execute();
									$cat->store_result();
									if($cat->num_rows>0){
										$cat->bind_result($det1,$det2,$det3,$det4,$det5,$det6,$det7);
										$cat->fetch();
										
										$det4 = base64_decode($det4);
										$det4 = str_replace('\"', '"', $det4);
										$det4 = str_replace("\'", "'", $det4);
										
										$det2 = str_replace('\"', '"', $det2);
										$det2 = str_replace("\'", "'", $det2);
										
										echo '<input type="hidden" name="hid_id" value="'.$det1.'" />';
										echo '<input type="hidden" name="hid_action" value="edit" />';
										$cat->close();
									}
								}
								?> 
									<div class="row">																															 
										<div class="col-lg-12">
											<div class="card">
												<div class="card-body">										
													<h4 class="header-title">Update</h4><hr>										 
													<div class="form-row">																																										
														<div class="col-md-12 mb-3">
															<label for="txtName">Title</label>
															<div class="input-group">													
																<input name="txtName" type="text" class="form-control" id="txtName" value="<?=@$det2?>" placeholder="">
																<div id="txtNameErr"></div>
															</div>
														</div>																																	
													</div>
														
                                                    <div class="form-row">
    													<div class="col-md-12 mb-3">
															<label for="txtBtnLink">Link</label>
															<div class="input-group">													
																<input name="txtvideolink" type="text" class="form-control" value="<?=@$det6?>" id="txtvideolink" placeholder="">
															</div>												
														</div>												
													</div>
													<div class="form-row">
														<div class="col-md-12 mb-3">
															<label for="txtDesc">Content</label>
															<div class="input-group">													
																<textarea name="txtContent" type="text" class="form-control" value="" id="txtContent" placeholder=""><?=@$det4?></textarea>													
															</div>												
														</div>												
													</div>
													<div class="form-row" style="display:none;">												
														<div class="col-6 mb-3">
															<label for="txtImage">Image</label>	
															<input type="file" class="form-control" name="txtImage" id="txtImage" accept="image/*">
															<p class="info">Recommended: W x H : 1920 x 860 - jpg / png format </p>
														</div>												 
														<div class="col-6 mb-3">
															<?php 
															if(@$det7!=''){
																echo '<input type="hidden" name="hid_image" value="'.$det7.'">';	
																?>
																<div class="">
																	<a href="../images/<?=$det7?>" target="_blank"><img src="../images/<?=$det7?>" style="background-color:#333; padding:10px;" width="100"> </a>
																</div>
																<?php
															}
															?>
														</div>												 
													</div>
													<div class="form-row" style="display:none;">												
														<div class="col-6 mb-3">
															<label for="txtImage">Image1</label>	
															<input type="file" class="form-control" name="txtImage1" id="txtImage1" accept="image/*">
															<p class="info">Recommended: W x H : 1920 x 860 - jpg / png format </p>
														</div>												 
														<div class="col-6 mb-3">
															<?php 
															if(@$det3!=''){
																echo '<input type="hidden" name="hid_image1" value="'.$det3.'">';	
																?>
																<div class="">
																	<a href="../images/<?=$det3?>" target="_blank"><img src="../images/<?=$det3?>" style="background-color:#333; padding:10px;" width="100"> </a>
																</div>
																<?php
															}
															?>
														</div>												 
													</div>
															
													<div class="form-row">
														<button name="subBanner" value="Submit" class="btn btn-primary btn-xs mr-3" type="submit" onClick="">Submit</button>
														
													</div>	
												</div>
											</div>								
										</div> 							 							 
									</div>							 
								</form>
							</div>
							<div class="col-lg-9">
								<form method="POST">
									<input type="hidden" name="hidBtnName" value="<?=$pageListName?>">
									<div class="card">
										<div class="card-body">                                
											<h4 class="header-title"><?=$pageHeading?>
											<ul class="list-inline align-items-center pull-right">																			
												<li class="list-inline-item">
												<button type="submit" class="btn btn-info btn-xs" name="butSubmit" value="Update">Save Ordering</button>
												</li>
												<li class="list-inline-item">
													<a href="<?=$pageAdd?>" class="btn btn-success btn-xs"><i class="fa fa-plus"></i> New</a>
												</li>
											</ul>
											</h4>
											<div class="table-responsive">
												<table id="<?=$pageListName?>Table" class="table font-14">
													<thead class="bg-dark">
														<tr class="text-white">																								
															<th>ID</th>                                                    
															<th>Title/Name</th>                                                    
															<th style="width: 80px;">Ordering</th>
															<th class="text-center">Status</th>
															<th class="pull-right">Action</th>
														</tr>
													</thead>
													<tbody>
														<?php
															$query = "select *,date_format(dt_created, '%d %M, %Y')as dt_created2 from $tableName where inc_cat_id!='1' order by priority asc";
															$res=mysqli_query($mysqli,$query);
																if(mysqli_num_rows($res)>0){
																$i=1;
																while($row = mysqli_fetch_array($res)){    
															?>	
																<tr>																									
																	<td><?=$i?></td>
																	<td><?=$row['title']?></td>
																	<input type="hidden" name="hidID<?=$i?>" value="<?=$row['inc_cat_id']?>"  />
																	<td style="width: 80px">
																		<input type="text" size="5" class="form-control text-center" name="txtPriority<?=$i?>" id="txtPriority<?=$i?>" value="<?=@$row['priority']?>">
																	</td>
																	<td class="text-center">
																		<span class="btn-round">
																	<?php	if($row['status']==1){
																				$btn_success='success fa fa-check';																													
																				$data_label="Unpublish Item from website";
																				$stat="0";																				
																			}else{
																				$btn_success='danger fa fa-times-circle';	
																				$data_label="Publish Item on the website";
																				$stat="1";
																			}
																			?>
																			<a class="btn btn-micro hasTooltip" href="<?=$pageList?>?act=editSatus&id=<?=$row['inc_cat_id']?>&changeStatus=<?=$stat?>" data-original-title="<?=$data_label?>">
																				<i class="text-<?=$btn_success?>"></i>
																			</a>																		
																		</span>
																	</td>
																	<td class="pull-right">
																			<ul class="list-inline align-items-center">																			
																				<li class="list-inline-item">
																					<a href="<?=$pageAdd?>?act=edit&id=<?=$row['inc_cat_id']?>" class="btn btn-xs btn-info">Edit</a>
																				</li>
																				<li class="list-inline-item">
																					<a href="javascript:void(0)" class="btn btn-xs btn-danger" onClick="if(confirm('Do you want to remove?')){window.location.href='<?=$_SERVER['PHP_SELF']."?act=delete&cid=".$row['inc_cat_id']?>';return false;}" class="">Delete</a>
																				</li>
																			</ul>
																	</td>
																</tr>
																<?php	
															$i++;}
														}else{
															?>
															<tr>
																<td colspan="5">No records found</td>
															</tr>
															<?php
														}
														?>
														<input type="hidden"  name="hidTotal" value="<?=$i?>" />
													</tbody>
												</table>
											</div>                                
										</div>
									</div>
								</form>
							</div>
							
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