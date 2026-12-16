<?php include_once "includes/config.php"; 
include_once "includes/loginAuth.php"; 

//Table & Page Details
$tableName="tbl_banners";
$pageHeading="Banners";
$pageAdd="addbanners.php";
$pageList="banners.php";

if(@$_REQUEST['act']=="delete" && @$_REQUEST['cid']!=""){
$sql="delete from $tableName where inc_cat_id='".$_REQUEST['cid']."'";
mysqli_query($mysqli,$sql);
$_SESSION['stat']="SD";
$allClasses->forRedirect ($pageList);
exit;
}
?>
<?php 
	if(@$_POST['butSubmit']=="Submit"){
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
							}else if($_SESSION['stat']=='SE'){
								$alertLabel='success';
								$alertMsg="Successfully updated..!";
							}else if($_SESSION['stat']=='FE'){
								$alertLabel='danger';
								$alertMsg='Sorry, unable to update, please try again later..!';
							}else if($_SESSION['stat']=='SD'){
								$alertLabel='success';
								$alertMsg="Successfully deleted..!";
							}else if($_SESSION['stat']=='FD'){
								$alertLabel='danger';
								$alertMsg='Sorry, unable to delete, please try again later..!';
							}else if($_SESSION['stat']=='ND'){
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
							<div class="col-lg-4">								
								<div class="card">
									<div class="card-body">
										<h4 class="header-title">Understand what <?=$pageHeading?> Are <i class="fa fa-arrow-right pull-right"></i></h4><hr>										 
										<a href="../img/banner.png" target="_blank"><img src="../img/banner.png"></a>
										
									</div>
								</div>								
							</div>
							<div class="col-lg-8">
								<form method="POST">
									<input type="hidden" name="hidBtnName" value="<?=$pageListName?>">
									<div class="card">
										<div class="card-body">                                
											<h4 class="header-title"><?=$pageHeading?>
											<ul class="list-inline align-items-center pull-right">																			
												<li class="list-inline-item">
												<button type="submit" class="btn btn-info btn-xs" name="butSubmit" value="Submit">Save Ordering</button>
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
															$query = "select *,date_format(dt_created, '%d %M, %Y')as dt_created2 from $tableName order by priority asc";
															$res=mysqli_query($mysqli,$query);
																if(mysqli_num_rows($res)>0){
																$i=1;
																while($row = mysqli_fetch_array($res)){    
															?>	
																<tr>																									
																	<td><?=$i?></td>
																	<td style="width:20%;"><img src="../images/<?=$row['image']?>"></td>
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