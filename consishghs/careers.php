<?php include_once "includes/config.php"; 
include_once "includes/loginAuth.php"; 


//Table & Page Details
$tableName="tbl_careers";
$pageHeading="Careers";
$pageAdd="addcareers.php";
$pageList="careers.php";

/*********************** Add Banners ***************************/
if(isset($_POST["addBanner"]) && $_POST["addBanner"]=="Save"){

	$txtName=$_POST['txtName'];
	$txtLink=$_POST['txtLink'];
	$txtContent=$_POST['txtContent'];
	
	if($_FILES['txtImage1']['name'] != ""){
	
		$result = $allClasses->forFileUpload_ren(SITEDOC_ROOT_PATH."images/", 'txtImage1');
		
		if($result){
			$imgName = $result;
			if(@$_POST['hid_image']!= ""){
				unlink(SITEDOC_ROOT_PATH."images/".$_POST['hid_image']);
			}
		}
	}else{
		$imgName = $_POST['hid_image'];
	}
	
		if(@$_POST['hid_action']=="edit" && $_POST['hid_id']!=""){
	
		$stmt_1 = $mysqli->prepare("update $tableName set title=?,content=?,link=?,curl=? where image=1 and inc_cat_id=?");
		$stmt_1->bind_param("sssss",$txtName,$txtContent,$txtLink,$imgName,$_POST['hid_id']);							
		$flag_1=$stmt_1->execute();			
		$_SESSION['stat']="SE";
		$link=$_POST['hid_id']; 
		}
		
		$sql1="insert into $tableName(title,link,content,image,status,priority,dt_created)values(?,?,?,'0','1','1',now())";
		$stmt = $mysqli->prepare($sql1);
		//echo "Prepare failed: (" . $mysqli->errno . ") " . $mysqli->error;
			
		$allClasses->forRedirect ($pageList);
		exit;
		
	
	
	 
}

if(@$_REQUEST['act']=="delete" && @$_REQUEST['cid']!=""){
$sql="delete from $tableName where inc_cat_id='".$_REQUEST['cid']."'";
mysqli_query($mysqli,$sql);
$_SESSION['stat']="SD";
$allClasses->forRedirect ($pageList);
exit;
}
if(@$_REQUEST['act'] == 'del1' &&  is_numeric($_REQUEST['id'])){
	$id=$_REQUEST['id'];
	$img=$_REQUEST['img'];
	unlink(SITEDOC_ROOT_PATH."images/".$img);
	$flag=mysqli_query($mysqli,"update $tableName set content='' where inc_cat_id=1");
	if($flag){
		$_SESSION['stat']="SD";		
	}else{
		$_SESSION['stat']="FD";
	}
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
										<a href="../img/careers.png" target="_blank"><img src="../img/careers.png"></a>
										
									</div>
								</div>								
							</div>
							
							<div class="col-lg-9">
								<form method="POST">
									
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
							if ($cat1 = $mysqli->prepare("select inc_cat_id,title,link,content,status,image,priority from $tableName  order by priority asc ")) 
			{
				$cat1->execute();
				$cat1->store_result();
				if($cat1->num_rows>0){
					$cat1->bind_result($det11,$det21,$det31,$det41,$det51,$det61,$det71);
										$i=1;
											while($cat1->fetch()){
									?>	
																<tr>																									
																	<td><?=$i?></td>
																	<td><?=$det21?></td>
																	<input type="hidden" name="hidID<?=$i?>" value="<?=$det11?>"  />		
																	<td style="width: 80px">
																		<input type="text" name="txtPriority<?=$i?>" class="form-control text-center" id="txtPriority<?=$i?>" value="<?=$det71?>">
																	</td>
																	<td class="text-center">
																		<span class="btn-round">
																	<?php	if($det51==1){
																				$btn_success='success fa fa-check';																													
																				$data_label="Unpublish Item from website";
																				$stat="0";																				
																			}else{
																				$btn_success='danger fa fa-times-circle';	
																				$data_label="Publish Item on the website";
																				$stat="1";
																			}
																			?>
																			<a class="btn btn-micro hasTooltip" href="<?=$pageList?>?act=editSatus&id=<?=$det11?>&changeStatus=<?=$stat?>" data-original-title="<?=$data_label?>">
																				<i class="text-<?=$btn_success?>"></i>
																			</a>																		
																		</span>
																	</td>
																	<td class="pull-right">
																			<ul class="list-inline align-items-center">																			
																				<li class="list-inline-item">
																					<a href="<?=$pageAdd?>?act=edit&id=<?=$det11?>" class="btn btn-xs btn-info">Edit</a>
																				</li>
																				<li class="list-inline-item">
																					<a href="javascript:void(0)" class="btn btn-xs btn-danger" onClick="if(confirm('Do you want to remove?')){window.location.href='<?=$_SERVER['PHP_SELF']."?act=delete&cid=".$det11?>';return false;}" class="">Delete</a>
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
														}}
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