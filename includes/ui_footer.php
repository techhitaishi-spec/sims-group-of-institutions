<footer class="footer">
	<div class="container">
		<div class="footer_in grid">
			<div class="footer_in_first">
				<a href="<?=SITE_PATH?>" class="footer_logo"><img src="images/footerlogo.svg" alt=""></a>

				<div class="footer_socical">
					<?php if($socialDataArray['face']!=""){?>
					<a href="<?=$socialDataArray['face']?>" aria-label="facebook" target="_blank">
						<img src="images/fb.svg" alt="">
					</a>
					<?php } ?>
					<?php if($socialDataArray['face']!=""){?>
					<a href="<?=$socialDataArray['linked']?>" aria-label="linkedin" target="_blank">
						<img src="images/lin.svg" alt="">
					</a>
					<?php } ?>
					<?php if($socialDataArray['face']!=""){?>
					<a href="<?=$socialDataArray['youtube']?>" target="_blank">
						<img src="images/insta1.svg" alt="" aria-label="instagram">
					</a>
					<?php } ?>
				</div>
			</div>
			<div class="footer_in_second">
				<h3>Quick Links</h3>
				<ul>
					<li><a href="<?=SITE_PATH?>">Home</a></li>
					<li><a href="aboutus.php">About Us</a></li>
					<li><a href="gallery.php">Gallery</a></li>
					<li><a href="results.php">Results</a></li>
					<li><a href="news.php">News</a></li>
					<li><a href="faqs.php">FAQs</a></li>
					<li><a href="careers.php">Careers</a></li>
					<li><a href="testimonials.php">Testimonials</a></li>
					<li><a href="contactus.php">Contact Us</a></li>
				</ul>
			</div>

			<div class="footer_in_second">
				<h3>SIM GROUP OF INSTITUTIONS</h3>
				<ul>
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
					<?php } } ?>
				</ul>
			</div>
			<div class="footer_in_second">
				<h3>CONTACT</h3>
				<ul>
					<li><?=$socialDataArray['addr']?></li>
					<li><a href="mailto:<?=$socialDataArray['mail']?>"><?=$socialDataArray['mail']?></a></li>
					<li><?=$socialDataArray['phone']?></li>
				</ul>
			</div>
		</div>
		<div class="copyrights">
			<span>Copyright &copy; <?php echo date('Y'); ?> SIMS Group of Institutions<br>
				All Rights Reserved.</span>
		</div>
	</div>
</footer>