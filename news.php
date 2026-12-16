<?php 
include_once "includes/config.php";
include_once 'class/all-class.php';
$page='News';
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
                    <h1>News</h1>
                    <ul>
                        <li><a href="<?=SITE_PATH?>">Home</a></li>
                        <li>News</li>
                    </ul>
                </div>
            </div>
        </section>
        <section class="innerbanner_gap"></section>
        <section class="section5 sims_news_pg1">
            <div class="container">
                <div class="grid">
                    <?php
						$heaObj = new Home($db_con);
						$newDataArray=$heaObj->getAllNews2();
						if(is_array($newDataArray)){
						$newDataArray=array_filter($newDataArray);
						}
						if(sizeof($newDataArray)>0){
					?>
					<?php
						for($f=0;$f<count($newDataArray);$f++){
					?>
					<a href="news-details.php?title=<?=$newDataArray[$f]['curl']?>" class="grid_box ln_color2">
                        <div class="grid_box_img">
                            <img src="images/<?=$newDataArray[$f]['videolink']?>" alt="">
                        </div>
                        <div class="grid_box_cont">
                            <div class="date"><span><?=date('d M, Y',strtotime($newDataArray[$f]['link']))?></span></div>
                            <h3><?=$newDataArray[$f]['title']?></h3>
                            <i>READ MORE <img src="images/ar_cic.svg" alt=""></i>
                        </div>
                    </a>
					<?php }} ?>
                </div>
            </div>
        </section>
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