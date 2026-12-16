<?php
$homObj = new Home($db_con);
$qui2DataArray=$homObj->getAllQuicklinks2();
$qui3DataArray=$homObj->getAllQuicklinks3();
if(is_array($qui3DataArray)){
$qui3DataArray=array_filter($qui3DataArray);
}
?>
<?php if(sizeof($qui3DataArray)>0){  ?>
<section class="section4">
 <div class="circles1">
	<span class="zoom-in-zoom-out"></span>
	<span class="zoom-in-zoom-out"></span>
	<span class="zoom-in-zoom-out"></span>
	<span class="zoom-in-zoom-out"></span>
	<span class="zoom-in-zoom-out"></span>
 </div>
 <div class="container">
	<div class="grid">
	   <div class="img wow fadeInLeft"><img src="images/sec4img.png" alt=""></div>
	   <div class="info wow fadeInRight">
		  <img src="images/puzzle.png" alt="">
		  <h3 class="helios_hd1">
			 <?=$qui2DataArray['title']?>
		  </h3>
		  <p><?=base64_decode($qui2DataArray['content'])?></p>
		  <div class="facilitiesbx">
			 <?php 					
				for($c=0;$c<count($qui3DataArray);$c++){
			?>
			 <div class="f_bx1">
				<img src="images/<?=$qui3DataArray[$c]['image']?>" alt="">
				<h4><?=$qui3DataArray[$c]['title']?></h4>
			 </div>
			<?php } ?>
		  </div>
		  <div class="btns">
			 <a href="<?=$qui2DataArray['videolink']?>" class="btn"><span>View Curriculum</span></a>
			 <a href="admissions.php" class="btn"><span>Admissions</span></a>
		  </div>
	   </div>
	</div>
 </div>
</section>
<?php } ?>