<?php
$homObj = new Home($db_con);
$quiDataArray=$homObj->getAllQuicklinks();
$qui1DataArray=$homObj->getAllQuicklinks10();
if(is_array($qui1DataArray)){
$qui1DataArray=array_filter($qui1DataArray);
}
if(sizeof($qui1DataArray)>0){
?>
<section class="section3">
	<div class="container">
		<div class="heading-primary center-text">
			<?=$quiDataArray['title']?>
		</div>
		<div class="swiper mySwiper2" style="overflow: hidden;">
			<div class="swiper-wrapper">
				<?php for($b=0;$b<count($qui1DataArray);$b++){ ?>
				<div class="swiper-slide">
					<a href="<?=$qui1DataArray[$b]['link']?>" target="_blank" class="b-b-c1">
						<img src="images/<?=$qui1DataArray[$b]['image']?>" alt="">
						<div class="inst_content">
							<h3><?=$qui1DataArray[$b]['title']?></h3>
							<p><?=$qui1DataArray[$b]['content']?></p>
						</div>
					</a>
				</div>
				<?php } ?>
			</div>
			<div class="swiper-button-next1"></div>
			<div class="swiper-button-prev1"></div>
		</div>
	</div>	
</section>
<?php } ?>