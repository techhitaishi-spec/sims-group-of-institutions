<?php
$homObj = new Home($db_con);
$qui6DataArray=$homObj->getAllQuicklinks6();
$qui7DataArray=$homObj->getAllQuicklinks7();
if(is_array($qui7DataArray)){
$qui7DataArray=array_filter($qui7DataArray);
}
?>
<?php if(sizeof($qui7DataArray)>0){  ?>
<section class="section5">
 <div class="container">
	<div class="grid1">
		<?php 					
			for($d=0;$d<2;$d++){
		?>
	   <a href="<?=$qui7DataArray[$d]['link']?>" class="wow zoomIn">
		  <img src="images/<?=$qui7DataArray[$d]['image']?>" alt="">
		  <h4><?=$qui7DataArray[$d]['title']?></h4>
	   </a>
		<?php } ?>
	   <div class="sec5_info wow fadeInUp">
		  <h3 class="helios_hd1"><?=$qui6DataArray['title']?></h3>
		  <p><?=$qui6DataArray['content']?></p>
	   </div>
	</div>
	<div class="grid1 grid2">
	   <?php 					
			for($d=2;$d<5;$d++){
		?>
	   <a href="<?=$qui7DataArray[$d]['link']?>" class="wow zoomIn">
		  <img src="images/<?=$qui7DataArray[$d]['image']?>" alt="">
		  <h4><?=$qui7DataArray[$d]['title']?></h4>
	   </a>
		<?php } ?>
	</div>
 </div>
</section>
<?php } ?>