<?php include_once "includes/config.php"; 
include_once "includes/loginAuth.php"; 
//include_once "includes/ui_stats.php";
$allClasses->forRedirect ('banners.php');	exit;		
?>
<!doctype html>
<html class="no-js" lang="en">
	<head>
    <?php include "includes/ui_meta_tags.php"; ?>  
		<style>
		.single-report .icon{
			font-size:26px;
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
			
        <?php include "includes/ui_menu.php"; ?>  
        <!-- header area end -->
        <!-- page title area end -->
        <div class="main-content-inner">             
					<div class="container">                
						<div class="row">
							<div class="col-lg-12">
								<div class="card">
										<div class="card-body">														
											<div class="additional-content">
													<div class="row">
														<div class="col-sm-12">
															<h4 class="alert-heading"><?=ucfirst($_SESSION['admin_id'])?> Dashboard</h4>
															<p>Welcome to CMS Admin Panel</p>																		
														</div> 																
													</div>
											</div>
										</div>
								</div>
							</div>
						</div>
						<div class="row" <?php if($_SESSION['admin_type']==1){ ?>style="display:none;"<?php } ?> style="display:none">
							<div class="col-md-3 mt-4">
								<div class="single-report">
									<div class="s-report-inner pr--20 pt--30 mb-3">
										<div class="icon"><i class="fa fa-book"></i></div>
										<div class="s-report-title d-flex justify-content-between">
											<h4 class="header-title mb-0">Total Orders</h4>
										</div>
										<div class="d-flex justify-content-between pb-2">
											<h2>0</h2>																		
										</div>
									</div>														
								</div>
							</div>
							<div class="col-md-3 mt-4">
								<div class="single-report">
									<div class="s-report-inner pr--20 pt--30 mb-3">
										<div class="icon"><i class="fa fa-file-pdf-o"></i></div>
										<div class="s-report-title d-flex justify-content-between">
											<h4 class="header-title mb-0">Total Customers</h4>																		
										</div>
										<div class="d-flex justify-content-between pb-2">
											<h2>0</h2>																																			
										</div>
									</div>														
								</div>
							</div>
							<div class="col-md-3 mt-4">
								<div class="single-report">
									<div class="s-report-inner pr--20 pt--30 mb-3">
										<div class="icon"><i class="fa fa-users"></i></div>
										<div class="s-report-title d-flex justify-content-between">
											<h4 class="header-title mb-0">Total Products</h4>																		
										</div>
										<div class="d-flex justify-content-between pb-2">
											<h2>0</h2>																		
										</div>
									</div>														
								</div>
							</div>
							<div class="col-md-3 mt-4">
								<div class="single-report">
									<div class="s-report-inner pr--20 pt--30 mb-3">
										<div class="icon"><i class="fa fa-list"></i></div>
										<div class="s-report-title d-flex justify-content-between">
											<h4 class="header-title mb-0">Total Vendors</h4>																		
										</div>
										<div class="d-flex justify-content-between pb-2">
											<h2>0</h2>																		
										</div>
									</div>														
								</div>
							</div>
						</div>
						<div class="row" style="display:none">                  
							<div class="col-md-3 mt-4 mb-2">
								<div class="card">
									<div class="seo-fact sbg1"> 
										<div class="p-4 d-flex justify-content-between align-items-center">
											<div class="seofct-icon"><i class="ti-list"></i> Total Course</div>
											<h2>0</h2>
										</div>															
									</div>
								</div>
							</div>
							<div class="col-md-3 mt-2 mb-2">
								<div class="card">
									<div class="seo-fact sbg2"> 
										<div class="p-4 d-flex justify-content-between align-items-center">
											<div class="seofct-icon"><i class="ti-share"></i> Total Test</div>
											<h2>0</h2>
										</div>															 
									</div>
								</div>
							</div>
							<div class="col-md-3 mt-2 mb-2">
								<div class="card">
									<div class="seo-fact sbg3"> 
										<div class="p-4 d-flex justify-content-between align-items-center">
											<div class="seofct-icon"><i class="ti-pencil"></i> Total Exam</div>
											<h2>0</h2>
										</div>															
									</div>
								</div>
							</div>
							<div class="col-md-3 mt-2 mb-2">
								<div class="card">
									<div class="seo-fact sbg4"> 
										<div class="p-4 d-flex justify-content-between align-items-center">
											<div class="seofct-icon"><i class="ti-user"></i> Total Candidate</div>
											<h2>0</h2>
										</div>															 
									</div>
								</div>
							</div>													 
						</div>								
						<div class="row" style="display:none">                  
							<div class="col-md-3 mt-4 mb-2">
								<a href="addQuestion.php">
									<div class="card">
										<div class="seo-fact sbg1"> 
											<div class="p-4 d-flex justify-content-between align-items-center">
												<div class="seofct-icon"><i class="ti-plus"></i> Add Question</div>																	
											</div>															
										</div>
									</div>
								</a>
							</div>
							<div class="col-md-3 mt-2 mb-2">
								<a href="question.php">
									<div class="card">
										<div class="seo-fact sbg2"> 
											<div class="p-4 d-flex justify-content-between align-items-center">
												<div class="seofct-icon"><i class="ti-book"></i> Question Bank</div>																	
											</div>															
										</div>
									</div>
								</a>
							</div>
							<div class="col-md-3 mt-2 mb-2">
								<a href="">
									<div class="card">
										<div class="seo-fact sbg3"> 
											<div class="p-4 d-flex justify-content-between align-items-center">
												<div class="seofct-icon"><i class="ti-user"></i> User Management</div>																	
											</div>																														
										</div>
									</div>
								</a>
							</div>
							<div class="col-md-3 mt-2 mb-2">
								<a href="">
									<div class="card">
										<div class="seo-fact sbg4"> 
											<div class="p-4 d-flex justify-content-between align-items-center">
												<div class="seofct-icon"><i class="ti-stats-up"></i> Insights</div>																	
											</div>																													 
										</div>
									</div>
								</a>
							</div>													 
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