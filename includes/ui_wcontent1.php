<?php
$poffObj = new Home($db_con);
$wcon1DataArray=$poffObj->getAllWContent1();
?>
<section class="section7">
	<div class="circles">
	   <span class="zoom-in-zoom-out"></span>
	   <span class="zoom-in-zoom-out"></span>
	   <span class="zoom-in-zoom-out"></span>
	   <span class="zoom-in-zoom-out"></span>
	</div>
	<div class="container wow fadeInUp">
	   <h3 class="helios_hd1"><?=$wcon1DataArray['title']?></h3>
	   <p><?=base64_decode($wcon1DataArray['content'])?></p>
	   <a href="<?=base64_decode($wcon1DataArray['link'])?>" class="btn"><span>Enquire Now</span></a>
	</div>
 </section>