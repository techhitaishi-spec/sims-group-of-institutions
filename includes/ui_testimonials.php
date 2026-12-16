<?php 
$tes1DataArray=$homObj->getAllTestimonials1();
if(is_array($tes1DataArray)){
$tes1DataArray=array_filter($tes1DataArray);
}
if(sizeof($tes1DataArray)>0){  
?>
<section class="section7">
	<div class="container">
		<div class="swiper mySwiper4" style="overflow: hidden;">
			<div class="swiper-wrapper">
				<?php 					
					for($f=0;$f<count($tes1DataArray);$f++){
						$f1=$f+1;
				?>
				<div class="swiper-slide">
					<div class="home_testimonial">
						<div class="testim_top"></div>
						<div class="testim_btm">
							<div class="img"><img src="images/<?=$tes1DataArray[$f]['videolink']?>" alt=""></div>
							<h3><?=$tes1DataArray[$f]['title']?></h3>
							<div class="stars"><img src="images/stars.svg" alt=""></div>
							<p><?=$tes1DataArray[$f]['content']?></p>
						</div>
					</div>
				</div>
				<?php } ?>
			</div>
			<div class="swiper-button-next3"></div>
			<div class="swiper-button-prev3"></div>
		</div>
	</div>	
</section>
<?php } ?>