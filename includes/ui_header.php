<?php 	
$socialObj = new SOCIAL($db_con);
$socialDataArray=$socialObj->getSOCIALByPage();
?>
<header class="header">
	<div class="">
		<div class="header_top_links">
			<ul class="header_top_left_links">
				<li><a href="tel:<?=$socialDataArray['phone']?>"><img src="images/phone.svg" alt=""><?=$socialDataArray['phone']?></a></li>
				<li><a href="mailto:<?=$socialDataArray['mail']?>"><img src="images/mail.svg" alt=""><?=$socialDataArray['mail']?></a></li>
			</ul>
			<ul>
				<li><a href="">Gallery</a>
					<ul class="submenu">
						<li><a href="photo-gallery.php">Photo Gallery</a></li>
						<li><a href="video-gallery.php">Video Gallery</a></li>
					</ul>
				</li>
				<li><a href="faqs.php">FAQ's</a></li>
				<li><a href="testimonials.php">Testimonials</a></li>
				<li><a href="contactus.php">Contact Us</a></li>
			</ul>
		</div>
		<div class="header_in">
			<div class="header__logo-box">
				<a href="<?=SITE_PATH?>" class="header__logo">
					<img class="logo" alt="Logo" src="images/logo.svg" />
				</a>
			</div>

			<nav class="main-nav">
				<ul class="main-nav-list">
					<li><a class="main-nav-link active" href="<?=SITE_PATH?>">Home</a></li>
					<li><a class="main-nav-link" href="javascript:void(0);">About Us</a>
						<ul class="submenu">
							<li><a href="about-us.php">About Sims</a></li>
							<li><a href="founders-message.php">Founders Message</a></li>
							<li><a href="vision-mission.php">Vision, Mission & Objective</a></li>
							<li><a href="approvals-affiliations.php">Approvals & Affiliations</a></li>
						</ul>
					</li>
					<li><a class="main-nav-link" href="javascript:void(0);">Academics</a>
						<ul class="submenu">
							<?php
							$homObj = new Home($db_con);
							$qui1DataArray=$homObj->getAllQuicklinks10();
							if(is_array($qui1DataArray)){
							$qui1DataArray=array_filter($qui1DataArray);
							}
							if(sizeof($qui1DataArray)>0){	
							?>
							<?php for($b=0;$b<count($qui1DataArray);$b++){ ?>
							<li><a href="<?=$qui1DataArray[$b]['link']?>"><?=$qui1DataArray[$b]['title']?></a></li>
							<?php }} ?>
						</ul>
					</li>
					<li><a class="main-nav-link" href="results.php">Results</a></li>
					<li><a class="main-nav-link" href="news.php">News</a></li>
					<li><a class="main-nav-link" href="careers.php">Careers</a></li>
				</ul>
			</nav>
		</div>

	</div>

	<div class="menu2">
		<a href="javascript:void(0);" class="menuicon1 sidemenu">
			<span class="bars-wrap">
				<span class="icon-bar"></span>
				<span class="icon-bar"></span>
				<span class="icon-bar"></span>
			</span>
		</a>
	</div>

	<div class="cart_open">
		<div class="cartbg1"></div>
		<div class="cart_bx1">
			<a href="javascript:void(0);" class="closebtn">
				<img src="images/close.png" alt="" />
			</a>
			<nav>
				<div id="menu" class="menu1">
					<ul>
						<li><a href="<?=SITE_PATH?>">Home</a></li>
						<li><a href="">About Us</a>
							<ul class="submenu">
								<li><a href="about-us.php">About Sims</a></li>
    							<li><a href="founders-message.php">Founders Message</a></li>
    							<li><a href="vision-mission.php">Vision, Mission & Objective</a></li>
    							<li><a href="approvals-affiliations.php">Approvals & Affiliations</a></li>
							</ul>
						</li>
						<li><a href="javascript:void(0);">Academics</a>
						    <ul class="submenu">
							<?php
							$homObj = new Home($db_con);
							$qui1DataArray=$homObj->getAllQuicklinks10();
							if(is_array($qui1DataArray)){
							$qui1DataArray=array_filter($qui1DataArray);
							}
							if(sizeof($qui1DataArray)>0){	
							?>
							<?php for($b=0;$b<count($qui1DataArray);$b++){ ?>
							<li><a href="<?=$qui1DataArray[$b]['link']?>"><?=$qui1DataArray[$b]['title']?></a></li>
							<?php }} ?>
						</ul>
						</li>
						<li><a href="results.php">Results</a></li>
						<li><a href="news.php">News</a></li>
						<li><a href="careers.php">Careers</a></li>
						<li><a href="javascript:void(0);">Gallery</a>
							<ul class="submenu">
								<li><a href="photo-gallery.php">Photo Gallery</a></li>
						        <li><a href="video-gallery.php">Video Gallery</a></li>
							</ul>
						</li>
						<li><a href="faqs.php">FAQ's</a></li>
						<li><a href="testimonials.php">Testimonials</a></li>
						<li><a href="contactus.php">Contact Us</a></li>
					</ul>
				</div>
			</nav>
		</div>
	</div>
</header>