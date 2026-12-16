<?php 
include_once "includes/config.php";
include_once 'class/all-class.php';
$page='Video Gallery';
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
    <link rel="stylesheet" href="assets/owlcarousel/assets/owl.carousel.css">
    <link rel="stylesheet" href="assets/owlcarousel/assets/owl.theme.default.css">
    <link href="css/lity.min.css" rel="stylesheet">
</head>

<body>
    <?php include_once "includes/ui_header.php"; ?>

    <main style="overflow: hidden;">
        <section class="inner_banner">
            <?php include_once "includes/ui_inner_banner.php"; ?>
            <div class="innertxt1">
                <div class="">
                    <h1>Video Gallery</h1>
                    <ul>
                        <li><a href="<?=SITE_PATH?>">Home</a></li>
                        <li>Video Gallery</li>
                    </ul>
                </div>
            </div>
        </section>
        <section class="innerbanner_gap"></section>

        <section class="gallery1">
            <div class="container">
                <?php
				$homObj = new Home($db_con);
				$vidDataArray=$homObj->getAllVideos();
				if(is_array($vidDataArray)){
				$vidDataArray=array_filter($vidDataArray);
				}
				?>
				<?php if(sizeof($vidDataArray)>0){  ?>
				<ul class="owl-carousel owl-theme awards">
					<?php 					
						for($d=0;$d<count($vidDataArray);$d++){
					?>
					<li class="item">
                        <div class="awards_bx" href="<?=$vidDataArray[$d]['link']?>" data-lity>
                            <img src="images/<?=$vidDataArray[$d]['image']?>" alt="">
                            <span></span>
                        </div>
                    </li>
					<?php } ?>
                </ul>
				<?php }else{ ?>
				<p style="text-align: center;font-size: 28px;margin-top: 100px;margin-bottom: 100px;">Videos will be updated soon</p>
				<?php } ?>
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

    <script src="assets/owlcarousel/owl.carousel.js"></script>
    <script src="js/lity.min.js" type="text/javascript"></script>
    <script type="text/javascript">
        $(document).on('click', '[data-lightbox]', lity);
    </script>

    <script defer src="js/script.js"></script>
    <a href="#" class="scrollup">Scroll</a>
</body>

</html>