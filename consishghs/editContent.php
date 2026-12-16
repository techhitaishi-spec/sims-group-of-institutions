<?php include_once "includes/config.php"; 
include_once "includes/loginAuth.php"; 

$tableName="tbl_home_content";
$pageHeading="Edit SEO Content";
$pageAdd="editContent.php";
$pageList="editContent.php";

if(isset($_POST["addContent"]) && $_POST["addContent"]=="Submit"){
	$id=0;
	$category = $pages[$_POST['cmbPGNames']];
	$content = base64_encode($_POST['txtContent']);
	$seo_title = base64_encode($_POST['txtSeoTitle']);
	$seo_keywords = base64_encode($_POST['txtSeoKeywords']);
	$seo_desc = base64_encode($_POST['txtSeoDesc']);
	
		$cat = $mysqli->prepare("select content from tbl_content where page_name=?");
		//echo "Prepare failed: (" . $mysqli->errno . ") " . $mysqli->error;
		$cat->bind_param('s',$category );
		$cat->execute();
		$cat->store_result();
		if($cat->num_rows>0){
				$sql="update tbl_content set content=?,seo_title=?,seo_keywords=?,seo_desc=? where page_name =?";
				if ($stmt = $mysqli->prepare($sql)){
					$si='sssss';
					$stmt->bind_param($si,$content,$seo_title,$seo_keywords,$seo_desc,$category);
					//echo "Prepare failed: (" . $mysqli->errno . ") " . $mysqli->error;
					$flag=$stmt->execute();
					if($flag){
						$_SESSION['stat']="SA";
						$allClasses->forRedirect ("editContent.php?pgId=".$_REQUEST['pgId']);
						exit;
					}else{
						$_SESSION['stat']="FE";
						$allClasses->forRedirect ("editContent.php?pgId=".$_REQUEST['pgId']);
						exit;
					}
				}
		}else{
				$sql="insert into tbl_content(page_name,content,seo_title,seo_keywords,seo_desc,dt_created)values(?,?,?,?,?,current_date())";
				if($stmt = $mysqli->prepare($sql)){
					$s='sssss';
					$stmt->bind_param($s,$category, $content,$seo_title,$seo_keywords,$seo_desc);
					$flag=$stmt->execute();
					if($flag){
						$_SESSION['stat']="SA";
						$allClasses->forRedirect ("editContent.php?pgId=".$_REQUEST['pgId']);
						exit;
					}else{
						$_SESSION['stat']="FA";
						$allClasses->forRedirect ("editContent.php?pgId=".$_REQUEST['pgId']);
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
    <?php include "includes/ui_editor.php"; ?>		 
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
							$alertMsg='Successfully updated';
						}else if($_SESSION['stat']=='FAILED'){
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
							$alertMsg='Successfully Updated';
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
					<form action="" class="needs-validation" novalidate="" enctype="multipart/form-data" method="POST">		
						<div class="row">																												 							 
							<div class="col-12">								
								<div class="card">
									<div class="card-body">										
										<div class="row">																												 							 
											<div class="col-2">								
												<h4 class="header-title">Select Page</h4>
											</div>
											<div class="col-3">								
												<select class="custom-select" name="cmbPGNames" onChange="javascript:window.location='<?=$_SERVER['PHP_SELF']."?pgId="?>'+this.value">
													<option value="">-- select a page --</option>
													<?php 
													foreach($pages as $key => $val){																												
														$selected = '';
														if($key >= 1){
															if(@$_REQUEST['pgId'] == $key){
															$selected = ' selected="selected"';
															}
														?>
														<option value="<?=$key?>" <?=$selected?>><?=$val?></option>
														<?php
														}
													}
													?>
												</select>
											</div>
										</div>
									</div>									
								</div>									
							</div>							
						</div>
						<?php
							if(isSet($_REQUEST['pgId']) && is_numeric(@$_REQUEST['pgId'])){
								$pgId = @$_REQUEST['pgId'];
							if(@$pgId <= count($pages)){
								@$cat_name = $pages[@$pgId];
								if ($cat = $mysqli->prepare("select content, seo_title, seo_keywords, seo_desc from tbl_content where page_name=?")) {
									$cat->bind_param('s',$cat_name );
									$cat->execute();
									$cat->store_result();
									if($cat->num_rows>0){
										$cat->bind_result($content,$seo_title,$seo_keywords,$seo_desc);
										$cat->fetch();
										
										$content = base64_decode($content);
										$content = str_replace('\"', '"', $content);
										$content = str_replace("\'", "'", $content);
										
										$seo_title = base64_decode($seo_title);
										$seo_title = str_replace('\"', '"', $seo_title);
										$seo_title = str_replace("\'", "'", $seo_title);
										
										$seo_keywords = base64_decode($seo_keywords);
										$seo_keywords = str_replace('\"', '"', $seo_keywords);
										$seo_keywords = str_replace("\'", "'", $seo_keywords);
										
										$seo_desc = base64_decode($seo_desc);
										$seo_desc = str_replace('\"', '"', $seo_desc);
										$seo_desc = str_replace("\'", "'", $seo_desc);
										
										$cat->close();
									}
								}
						?>	
						
							<input type="hidden" name="hidID" value="<?=@$id?>">
							<input type="hidden" name="hidPageName" value="<?=@$pages[$id];?>">
							<div class="row">																												 							 
								<div class="col-12 mt-3">								
									<div class="card">
										<div class="card-body">																															
											<div class="form-row has-primary">
												<div class="col-md-12 mb-3">
													<label for="txtDesc">Content</label>
													<div class="input-group">													
														<textarea class="form-control" name="txtContent" ><?php echo @$content; ?></textarea>													
													</div>												
												</div>												
											</div>	
											<div class="form-row has-primary">
												<div class="col-md-12 mb-3">
													<label for="txtMetaTitle">Meta title</label>
													<div class="input-group">													
														<input type="text" class="form-control" name="txtSeoTitle" id="txtSeoTitle" value="<?=@$seo_title?>"/>
													</div>
													<p class="info">Recommended: 0-70 characters </p>	
												</div>												
											</div>
											<div class="form-row has-primary">
												<div class="col-md-12 mb-3">
													<label for="txtMetaKeywords">Meta keywords</label>
													<div class="input-group">													
														<input type="text" class="form-control" name="txtSeoKeywords" id="txtSeoKeywords" value="<?=@$seo_keywords?>"/>	
													</div>	
													<p class="info">Recommended: 0-320 characters </p>			
												</div>												
											</div>
											<div class="form-row has-primary">
												<div class="col-md-12 mb-3">
													<label for="txtMetaDesc">Meta description</label>
													<div class="input-group">													
														<input type="text" class="form-control" name="txtSeoDesc" id="txtSeoDesc" value="<?=@$seo_desc?>"/>
													</div>	
													<p class="info">Recommended: 0-320 characters </p>		
												</div>												
											</div>		
											<div class="form-row">
												<button name="addContent" class="btn btn-primary btn-xs mr-3" type="submit" onClick="" value="Submit">Submit</button>
											</div>	
										</div>
									</div>									
								</div>							
							</div>
						</form>
						<?php 
						}}
						?>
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