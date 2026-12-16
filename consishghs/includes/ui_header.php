<div class="mainheader-area">
	<div class="container">
		<div class="row align-items-center">
			<div class="col-md-3 ">
				<div class="logo">
					<a href="dashboard.php"><img src="../images/logo.svg" alt="logo" style="width: 50%;margin-top: 0px;"></a>
					<!--<h5><a class="text-white" style="max-width:250px" href="dashboard.php"><?=$siteTitle?></a></h5>-->
				</div>
			</div>
			<!-- profile info & task notification -->
			<div class="col-md-9 clearfix text-right">                         
				
				<div class="clearfix d-md-inline-block d-block">					
					<div class="user-profile m-0">
						<?php 
						if(isSet($_SESSION['admin_id'])){							
							?>
							<img class="avatar user-thumb" src="assets/images/blog/logo.jpg" alt="">							
							<h4 class="user-name dropdown-toggle" data-toggle="dropdown"><?php echo $_SESSION['admin_id']; ?> <i class="fa fa-angle-down"></i></h4>
							<div class="dropdown-menu">
								<a class="dropdown-item" href="changePassword.php">Change Password</a>
								<a class="dropdown-item" href="logout.php">Sign out</a>
							</div>
							<?php 
						}else{
							?>
							<a href="login.php"><h4 class="user-name">Login </h4></a> 
							&nbsp;&nbsp; &nbsp;&nbsp; 
							<a href="register.php"><h4 class="user-name">Register </h4></a>
							<?php
						}
						?>
					</div>
				</div>							 
			</div>
		</div>
	</div>
</div>
<!-- main header area end -->