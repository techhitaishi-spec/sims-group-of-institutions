<?php include_once "includes/config.php"; 
extract($_POST);
if(isset($btnUpdateProfile) && $btnUpdateProfile=='Update'){
	if(trim($txtPass)!=''){
		if(trim($txtPass) == trim($txtPassC)){
			$stmt = $mysqli->prepare("UPDATE tbl_admin_users SET password=?,modified_by=?,dt_modified=now() WHERE name=?");
			$stmt->bind_param('sss', $txtPass, $_SESSION['admin_id'], $_SESSION['admin_id']);
			$flag=$stmt->execute();
			//echo "Prepare failed: (" . $mysqli->errno . ") " . $mysqli->error;
			if($flag){			 
				$_SESSION['stat']="SE";		
			}else{
				$_SESSION['stat']="FE";		
			}
		}else{
			$_SESSION['stat']="FE";		
		}
	}else{
		$_SESSION['stat']="FE";		
	}
	$allClasses->forRedirect ("changePassword.php");
	exit;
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
			
        <!-- header area start -->
        <?php include "includes/ui_menu.php"; ?>  
				
        <!-- page title area end -->
        <div class="main-content-inner">
					<?php 
					if(isSet($_SESSION['stat'])){
						if($_SESSION['stat']=='SE'){
							$alertLabel='success';
							$alertMsg='Your password has been successfully changed.';							
						}else if($_SESSION['stat']=='INVALID'){
							$alertLabel='danger';
							$alertMsg='Invalid old password';
						}else if($_SESSION['stat']=='EMPTY'){
							$alertLabel='danger';
							$alertMsg='New password should not be same as old password';
						}else{
							$alertLabel='danger';
							$alertMsg='Unable to change your password, please contact administrator';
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
						<?php 						
						unset($_SESSION['stat']); 
					}
					?>
<style>
.login-form-head {
    text-align: center;
    background: #a4b6c1;
    padding: 10px;
}
</style>					
					<div class="container">
            <div class="login-box" style="min-height:75vh">
                <form action="" method="POST">
                    <div class="login-form-head">
                        <h4>Change Password</h4>                        
                    </div>
                    <div class="login-form-body">
                        <div class="form-gp">
                            <label for="txtPass">New Password</label>
                            <input type="password" name="txtPass" id="txtPass" autocomplete="off" maxlength="50" required>
                            <i class="ti-lock"></i>
                        </div>
                        <div class="form-gp">
                            <label for="txtPassC">Confirm Password</label>
                            <input type="password" name="txtPassC" id="txtPassC" autocomplete="off" maxlength="50" required>
                            <i class="ti-lock"></i>
                        </div>
                        <div class="submit-btn-area mt-5">
                            <button id="form_submit" name="btnUpdateProfile" type="submit" value="Update">Update <i class="ti-arrow-right"></i></button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
        </div>
        <!-- main content area end -->
        
        <?php include "includes/ui_footer.php"; ?>  
        <!-- footer area end-->
    </div>
    <!-- main wrapper start -->
     
		<?php include "includes/ui_js.php"; ?>  
		<script>	
		function validateProfile(){
			
			var txtName = document.getElementById("txtName").value.trim();			
			var txtPhone = document.getElementById("txtPhone").value.trim();
			var txtAddress = document.getElementById("txtAddress").value.trim();
			var txtCity = document.getElementById("txtCity").value.trim();
			var txtPincode = document.getElementById("txtPincode").value.trim();
			
			var nameformat = /^([a-zA-Z ]|\s)*$/;	
			var sNumber = /^(?:(?:\+|0{0,2})91(\s*[\-]\s*)?|[0]?)?[789]\d{9}$/;
			
			if (txtName.length == 0) {						
				document.getElementById("txtName").value = "";
				document.getElementById("txtName").focus();
				$("#txtNameErr").addClass('invalid-feedback');
				$("#profileFormId").addClass('was-validated');
				$("#txtNameErr").html('Enter valid name');
				return false;
			} 
			if(!txtName.match(nameformat))  
			{
				document.getElementById("txtName").value = "";
				document.getElementById("txtName").focus();
				$("#txtNameErr").addClass('invalid-feedback');
				$("#profileFormId").addClass('was-validated');
				$("#txtNameErr").html('Please provide a valid name, only alphabets are allowed');
				return false;
			}
			if(!txtPhone.match(sNumber))  
			{
				document.getElementById("txtPhone").value = "";
				document.getElementById("txtPhone").focus();
				$("#txtPhoneErr").addClass('invalid-feedback');
				$("#profileFormId").addClass('was-validated');
				$("#txtPhoneErr").html("Please provide a valid mobile number");						
				return false;
			}
			if (txtAddress.length == 0) {						
				document.getElementById("txtAddress").value = "";
				document.getElementById("txtAddress").focus();
				$("#txtAddressErr").addClass('invalid-feedback');
				$("#profileFormId").addClass('was-validated');
				$("#txtAddressErr").html('Enter address');
				return false;
			}
			if (txtCity.length == 0) {						
				document.getElementById("txtCity").value = "";
				document.getElementById("txtCity").focus();
				$("#txtCityErr").addClass('invalid-feedback');
				$("#profileFormId").addClass('was-validated');
				$("#txtCityErr").html('Enter city');
				return false;
			}
			if (txtPincode.length == 0) {						
				document.getElementById("txtPincode").value = "";
				document.getElementById("txtPincode").focus();
				$("#txtPincodeErr").addClass('invalid-feedback');
				$("#profileFormId").addClass('was-validated');
				$("#txtPincodeErr").html('Enter pincode');
				return false;
			} 			
			
		}
		</script>	
	</body>
</html>