<?php
$homObj = new Home($db_con);
$galDataArray=$homObj->getAllGallery2();
if(is_array($galDataArray)){
$galDataArray=array_filter($galDataArray);
}
?>
<?php if(sizeof($galDataArray)>0){  ?>
<section class="section6">
	<div class="container">
		<div class="heading-primary center-text">
			Gallery
		</div>
		<div class="swiper mySwiper3" style="overflow: hidden;">
			<div class="swiper-wrapper">
				<?php 					
					for($d=0;$d<count($galDataArray);$d++){
				?>
				<div class="swiper-slide">
					<a href="javascript:void(0);">
						<img src="images/<?=$galDataArray[$d]['image']?>" alt="">
					</a>
				</div>
				<?php } ?>
			</div>
			<div class="swiper-button-next2"></div>
			<div class="swiper-button-prev2"></div>
		</div>
	</div>	
</section>
<?php } ?>