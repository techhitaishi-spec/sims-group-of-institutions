<?php include_once "includes/config.php"; 
if(isset($_SESSION['admin_id'])) {
    $allClasses->forRedirect("home.php");
}
?>
<!doctype html>
<html class="no-js" lang="en">
	<head>
    <?php include "includes/ui_meta_tags.php"; ?>  
		
	</head>
	<body>
    <?php include "includes/ui_pre_loader.php"; ?>  
		<!-- preloader area -->
		
    <!-- login area start -->
    <div class="login-area">
			<div class="container">
				<div class="login-box ptb--50">
					<form name="frmAdminLogin" method="post" action="actions.php" id="myForm">
						<div class="login-form-box">
							<div class="login-form-head">
								<h4><img src="../images/logo.svg"></h4>
								<div class="<?=@$_SESSION['stat']?>">
									<?php if(@$_SESSION['stat']!=""){ echo $err[$_SESSION['stat']];unset($_SESSION['stat']);  }?>
								</div>
							</div>
							<div class="login-form-body">                        
								<div class="form-gp">
										<label for="txtUser">Username</label>
										<input type="text" name="txtUser" id="txtUser">
										<i class="ti-email"></i>
								</div>
								<div class="form-gp">
										<label for="txtPassword">Password</label>
										<input type="password"  id="txtPassword" name="txtPassword">
										<i class="ti-lock"></i>
								</div>                        
								<div class="submit-btn-area">
										<button name="logintoadmin" type="submit" value="Login">Submit <i class="ti-arrow-right"></i></button>										
								</div>
								<!--<div class="form-footer text-center mt-3">
										<p class="text-muted">Forgot password? <a href="forgot.php">Click here</a></p>                            
								</div>-->
							</div>
						</div>
					</form>
				</div>
			</div>
    </div>
    <!-- login area end -->

    <!-- All JS-->
		<?php include "includes/ui_js.php"; ?>  
	<script type="text/javascript">
        $(function() {
            $("#myForm").validate({
                rules: {
                    name: "required",
                    password: "required",
                },
                messages: {
                    name: "Please enter your username",
                    password: "Please enter your password",
                },
                submitHandler: function(form) {
                    form.submit();
                }
            });
        });
    </script>
	</body>
</html>