<?php include_once "includes/config.php"; 
include_once "includes/loginAuth.php"; 

//Table & Page Details
$tableName="tbl_clients";
$pageHeading="Clients";
$pageAdd="clients.php";
$pageList="clients.php";
$pgimage="clients.png";

if(isset($_POST["butSubmit1"]) && $_POST["butSubmit1"]=="Submit"){
	$cat = $_REQUEST['id'];
	if(!empty($_FILES['txtImage']['name'])){		
		//Count number of files in array, loop through each file
		for($i=0; $i<count($_FILES['txtImage']['name']); $i++) {
			// If the file in array exists
			if ($_FILES["txtImage"]["name"][$i]){
				// If the file isnt 0 bytes
				if ($_FILES["txtImage"]["error"][$i] > 0) {
					echo "Return Code: " . $_FILES["txtImage"]["error"][$i] . "<br>";
				}
				else{			
					// Code to action
					$filname= time().$_FILES["txtImage"]["name"][$i];
					$result = move_uploaded_file($_FILES["txtImage"]["tmp_name"][$i],SITEDOC_ROOT_PATH."images/". $filname);
					
					$sql="insert into tbl_clients(link,image,priority,status)values(?,?,0,1)";
					if($stmt = $mysqli->prepare($sql)){
						$s='ss';
						$stmt->bind_param($s,$cat,$filname);
						$flag=$stmt->execute();
						if($flag){
							$_SESSION['stat']= "SA";
						}else{
							$_SESSION['stat']= "FA";
						}
					}
				}
			}
		}		
	}
}
/*********************** Delete ***************************/
if(@$_REQUEST['act'] == 'del' &&  is_numeric($_REQUEST['id'])){
	$id=$_REQUEST['id'];
	
	if($stmt1 = $mysqli->prepare("select id,image,link from $tableName where id=?")) {
		$stmt1->bind_param('i', $id);
		$stmt1->execute();
		$stmt1->store_result();
		$stmt1->bind_result($inc_cat_id,$image,$link);
		$stmt1->fetch();
		if($stmt1->num_rows>0){
			if($image!=""){
				unlink(SITEDOC_ROOT_PATH."images/".$image);
			}
			$sql="delete from $tableName where id =?";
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
				$allClasses->forRedirect ($pageAdd."?id=".$link);
				exit;
			}
		}	
	}
}

/*********************** Sort / Priority ***************************/
if(@$_POST['butSubmit11']=="Update"){
		for($k=1;$k<=$_POST['hidTotal'];$k++){
			$inc_id=@$_POST['hidID'.$k];
			$txtTitle=@$_POST['txtTitle'.$k];
			mysqli_query($mysqli,"update $tableName set priority='".@$_POST['txtPriority'.$k]."' where id='".$inc_id."'");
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
	<script>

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
	txtImageDetails ='<div class="wrapper table form_upload"><div class="wrapper"><form action="" name="frmCase" method="POST" class="wrapper" onSubmit="return validate();" enctype="multipart/form-data"><input type="hidden" name="txtCurecases1" id="txtCurecases1" value='+caseimages+'><div class="form-body" style="width: 98%;"><div class="row">';
	for(i=1;i<=caseimages;i++){
		txtImageDetails += '<div class="wrapper span-2"><div class="label_left">Title'+i+'</div><div class="label_right"><input type="text" class="input_control" name="txtTitle1'+i+'" id="txtTitle1'+i+'"></div></div><div class="wrapper span-2"><div class="label_left">Date'+i+'</div><div class="label_right"><input type="date" style="width: 50%;" class="input_control" name="txtDate1'+i+'" id="txtDate1'+i+'"></div></div><div class="wrapper span-2"><div class="label_left">Image'+i+'</div><div class="label_right"><input type="file" class="input_control" placeholder="12n" name="txtImage'+i+'" id="txtImage'+i+'"><small class="form-control-feedback">W x H:100 x 100</small></div></div>';		
	}
	txtImageDetails +='</div></div><input type="submit" name="butSubmit" class="butt" value="Submit"> </form></div></div>';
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
		window.location = 'clients.php?id='+id;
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
						}else if($_SESSION['stat']=='SA'){
							$alertLabel='success';
							$alertMsg='Successfully Added';
						}else if($_SESSION['stat']=='SD'){
							$alertLabel='success';
							$alertMsg='Successfully Deleted';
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
									if ($cat = $mysqli->prepare("select inc_cat_id,title,content,link,image,name,name2 from tbl_welcome where inc_cat_id=?")) {
									$cat->bind_param('i',$cid );
									$cat->execute();
									$cat->store_result();
									if($cat->num_rows>0){
										$cat->bind_result($det1,$det2,$det4,$det5,$det3,$det8,$det9);
										$cat->fetch();
										
										$det9 = trim($det9);
										$det9 = str_replace('\"', '"', $det9);
										$det9 = str_replace("\'", "'", $det9);
										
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
							<div class="col-lg-3" style="display:none;">								
								<div class="card">
									<div class="card-body">
										<h4 class="header-title">Understand what <?=$pageHeading?> <i class="fa fa-arrow-right pull-right"></i></h4><hr>										 
										<a href="../img/<?=$pgimage?>" target="_blank"><img src="../img/<?=$pgimage?>"></a>
									</div>
								</div>								
							</div>
							<div class="col-lg-4">
								<div class="card">
									<div class="card-body">										
										<h4 class="header-title">Add <?=$pageHeading?></h4><hr>										 
										<div class="form-row">																																										
											<div class="col-md-12 mb-3">
												<label for="txtName">Title </label>
												<div class="input-group">													
													<select name="txtCat" id="txtCat" class="form-control" style="width:100%;" onChange="return go(this.value);" required>
														<option value="">-Select Page-</option>
														<option value="Gallery" <?php if(@$_REQUEST['id'] == 'Gallery'){ ?> selected="selected" <?php } ?>>Gallery</option>
														<option value="Approvals" <?php if(@$_REQUEST['id'] == 'Approvals'){ ?> selected="selected" <?php } ?>>Approvals & Affiliations</option>
													</select>
													<div id="txtNameErr"></div>
												</div>
											</div>																																	
										</div>
										<div class="form-row">																																										
											<div class="col-md-12 mb-3">
												<label for="txtName">Select Images </label>
												<div class="input-group">													
													<input type="file" name="txtImage[]" class="form-control" multiple accept='image/*'>
													<div id="txtNameErr"></div>
												</div>
											</div>																																	
										</div>
										<div class="form-row">
											<button name="butSubmit1" class="btn btn-primary btn-xs mr-3" type="submit" onClick="" value="Submit">Submit</button>
										</div>	
									</div>
								</div>								
							</div>
											<?php 
if(@$_REQUEST['id']!=""){
	$id=$_REQUEST['id'];
 $query = "SELECT * FROM $tableName where link='$id' ORDER BY priority asc";
$res=mysqli_query($mysqli,$query);	
if(mysqli_num_rows($res)>0){ $i=1;
?>
							<div class="col-lg-8">
								<form method="POST">
									<div class="card">
										<div class="card-body">                                
											<h4 class="header-title"><?=$pageHeading?>
											<ul class="list-inline align-items-center pull-right">																			
												<li class="list-inline-item">
												<button type="submit" class="btn btn-info btn-xs" name="butSubmit11" value="Update">Save Ordering</button>
												</li>
											</ul>
											</h4>
											<div class="table-responsive">
												<table id="<?=$pageListName?>Table" class="table font-14">
													<thead class="bg-dark">
														<tr class="text-white">																								
															<th>S.no</th>                                                    
															<th>Image</th>                                                    
															<th style="width: 80px;">Ordering</th>
															<th class="pull-right">Action</th>
														</tr>
													</thead>
													<tbody>
														<?php 
													   $i=1;
																while($row = mysqli_fetch_array($res)){  
																?>	
																<input type="hidden" name="hidID<?=$i?>" value="<?=$row['id']?>"  />
																<tr>																									
																	<td><?=$i?></td>
																	<td><a href="<?=SITE_PATH?>../images/<?=$row['image']?>" target="_blank"><img src="<?=SITE_PATH?>../images/<?=$row['image']?>" width="150" height="100"></a></td>
																	<td style="width: 80px">
																		<input type="hidden" name="hidID<?=$i?>" value="<?=$row['id']?>"  />
																		<input type="text" name="txtPriority<?=$i?>" id="txtPriority<?=$i?>" class="form-control text-center" value="<?=@$row['priority']?>">
																	</td>
																	<td class="pull-right">
																			<ul class="list-inline align-items-center">																			
																				<li class="list-inline-item">
																					<a href="javascript:void(0)" class="btn btn-xs btn-danger" onClick="if(confirm('Do you want to remove?')){window.location.href='<?=$_SERVER['PHP_SELF']."?act=del&id=".$row['id']."&img=".$row['image']?>';return false;}" class="">Delete</a>
																				</li>
																			</ul>
																	</td>
																</tr>
																<?php	
															$i++;}
														?>
														<input type="hidden"  name="hidTotal" value="<?=$i?>" />
													</tbody>
												</table>
											</div>                                
										</div>
									</div>
								</form>
							</div>	
							<?php } ?>				
	<?php 
}
?>	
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