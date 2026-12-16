<?php
$poffObj = new Home($db_con);
$wconDataArray=$poffObj->getAllWContent();
if(is_array($wconDataArray)){
$wconDataArray=array_filter($wconDataArray);
}
?>
<section class="section2">
	<div class="">
		<div class="section2_grid">
			<div class="section2_grid_left">
				<h2 class="heading-secondary">
					<?=$wconDataArray['title']?>
				</h2>
				<p><?=base64_decode($wconDataArray['content'])?></p>
				<a href="<?=$wconDataArray['link']?>" class="btn">
					Read More
				</a>
			</div>
			<picture>
				<source srcset="images/<?=$wconDataArray['image']?>" media="(max-width: 600px)">
				<source srcset="images/<?=$wconDataArray['image']?>">
				<img src="images/<?=$wconDataArray['image']?>" alt="">
			</picture>
		</div>
	</div>
</section>