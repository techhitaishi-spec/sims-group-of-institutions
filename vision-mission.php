<?php 
include_once "includes/config.php";
include_once 'class/all-class.php';
$page='Vision';
?>
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="utf-8">
    <meta name="theme-color" content="#002E52" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <!--[if lte IE 8]>
    <script src="http://html5shiv.googlecode.com/svn/trunk/html5.js"></script>
    <![endif]-->
    <!--[if lt IE 9]>
    <script src="http://ie7-js.googlecode.com/svn/version/2.1(beta4)/IE9.js&quot; type=" text/javascript"></script>
    <script src="http://ie7-js.googlecode.com/svn/version/2.1(beta4)/ie7-squish.js&quot; type="
        text/javascript"></script>
    <script src="http://html5shim.googlecode.com/svn/trunk/html5.js&quot; type=" text/javascript"></script>
    <![endif]-->
	<?php include_once "includes/ui_meta_tags.php"; ?>
    <!-- <link href="css/swiper.min.css" rel="stylesheet"> -->
    <link href="css/style.css" rel="stylesheet">
    <link href="css/style1.css" rel="stylesheet">
</head>

<body>
    <?php include_once "includes/ui_header.php"; ?>

    <main style="overflow: hidden;">
        <section class="inner_banner">
            <?php include_once "includes/ui_inner_banner.php"; ?>
            <div class="innertxt1">
                <div class="">
                    <h1>Vision, Mission & Objective</h1>
                    <ul>
                        <li><a href="<?=SITE_PATH?>">Home</a></li>
                        <li><a href="javascript:void(0);">About Us</a></li>
                        <li>Vision, Mission & Objective</li>
                    </ul>
                </div>
            </div>
        </section>
        <section class="innerbanner_gap"></section>
<?php
$homObj = new Home($db_con);
$aboDataArray=$homObj->getAllAbout();
$abo1DataArray=$homObj->getAllAbout1();
if(is_array($abo1DataArray)){
$abo1DataArray=array_filter($abo1DataArray);
}
?>
		
        <div class="page sims_vision_pg">
            <div class="container">
                <?php if(sizeof($abo1DataArray)>0){  ?>
				<?php 					
					for($b=0;$b<count($abo1DataArray);$b++){
						$b1=$b+1;
						if($b1%2==1){
				?>
				<div class="grid grid1 color1">
                    <img src="images/<?=$abo1DataArray[$b]['image']?>" alt="">
                    <div class="sims_vision_pg_bx">
                        <span><?=$abo1DataArray[$b]['title']?></span>
                        <p><?=$abo1DataArray[$b]['content']?></p>
                    </div>
                </div>
				<?php }else{ ?>
                <div class="grid grid2 color2">
                    <div class="sims_vision_pg_bx">
                        <span><?=$abo1DataArray[$b]['title']?></span>
                        <p><?=$abo1DataArray[$b]['content']?></p>
                    </div>
                    <img src="images/<?=$abo1DataArray[$b]['image']?>" alt="">
                </div>
				<?php }}} ?>
                <div class="grid grid3 color3">
                    <img src="images/<?=$aboDataArray['image']?>" alt="">
                    <div class="sims_vision_pg_bx">
                        <h3><?=$aboDataArray['title']?></h3>
                        <?=$aboDataArray['content']?>
                    </div>
                </div>
            </div>
        </div>
    </main>

    <?php include_once "includes/ui_footer.php"; ?>

    <!-- jQuery (necessary for Bootstrap's JavaScript plugins) -->
    <script src="https://ajax.googleapis.com/ajax/libs/jquery/1.12.4/jquery.min.js"></script>
    <script src="js/swiper.min.js"></script>
    <!--counter-->
    <script src="js/waypoints.min.js"></script>
    <script src="js/jquery.counterup.min.js"></script>
    <!--counter-->
    <script defer src="js/mob_script.js"></script>
    <script type="text/javascript" src="js/jquery.marquee.js"></script>

    <script defer src="js/script.js"></script>
    <a href="#" class="scrollup">Scroll</a>
</body>

</html>