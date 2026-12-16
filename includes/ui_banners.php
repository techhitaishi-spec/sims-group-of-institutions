<?php 
$banObj = new Home($db_con);
$banDataArray=$banObj->getAllBanners();
if(is_array($banDataArray)){
$banDataArray=array_filter($banDataArray);
}
if(sizeof($banDataArray)>0){  ?>
<section class="banner">
	<div class="swiper mySwiper1">
		<div class="swiper-wrapper">
			<?php 					
				for($a=0;$a<count($banDataArray);$a++){
			?>
			<div class="swiper-slide">
				<div class="banner_box">
					<div class="banner_box-shape">
						<picture>
							<source srcset="images/<?=$banDataArray[$a]['image']?>" media="(max-width: 600px)">
							<source srcset="images/<?=$banDataArray[$a]['image']?>">
							<img src="images/<?=$banDataArray[$a]['image']?>" alt="">
						</picture>
					</div>
				</div>
			</div>
			<?php } ?>
		</div>
		<!-- <div class="swiper-pagination"></div> -->
		<div class="swiper-button-next"></div>
		<div class="swiper-button-prev"></div>
	</div>
</section>
<?php } ?>