<?php
	$heaObj = new Home($db_con);
	$newDataArray=$heaObj->getAllNews2();
	if(is_array($newDataArray)){
	$newDataArray=array_filter($newDataArray);
	}
	if(sizeof($newDataArray)>0){
?>
<section class="section5">
	<div class="container">
		<h2 class="heading-primary center-text">
			Latest News
		</h2>
		<div class="grid">
			<?php
				for($f=0;$f<1;$f++){
			?>
			<a href="news-details.php?title=<?=$newDataArray[$f]['curl']?>" class="grid_box ln_color1">
				<div class="grid_box_img">
					<img src="images/<?=$newDataArray[$f]['videolink']?>" alt="">
				</div>
				<div class="grid_box_cont">
					<div class="date"><span><?=date('d M, Y',strtotime($newDataArray[$f]['link']))?></span></div>
					<h3><?=$newDataArray[$f]['title']?></h3>
					<i>READ MORE <img src="images/ar_cic.svg" alt=""></i>
				</div>
			</a>
			<?php } ?>
			<div class="">
				<?php
					for($f=1;$f<4;$f++){
				?>
				<a href="news-details.php?title=<?=$newDataArray[$f]['curl']?>" class="grid_box grid_box1 ln_color2">
					<div class="grid_box_img">
						<img src="images/<?=$newDataArray[$f]['videolink']?>" alt="">
					</div>
					<div class="grid_box_cont">
						<div class="date"><span><?=date('d M, Y',strtotime($newDataArray[$f]['link']))?></span></div>
						<h3><?=$newDataArray[$f]['title']?></h3>
						<i>READ MORE <img src="images/ar_cic.svg" alt=""></i>
					</div>
				</a>
				<?php } ?>
				<div class="main_lt_btn">
					<span>Get all the latest news from SIMS College</span>
					<a href="news.php" class="btn">VIEW ALL</a>
				</div>
			</div>
		</div>
	</div>
</section>
<?php } ?>