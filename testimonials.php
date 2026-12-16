<?php 
include_once "includes/config.php";
include_once 'class/all-class.php';
$page='Testimonials';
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
                    <h1>Testimonials</h1>
                    <ul>
                        <li><a href="<?=SITE_PATH?>">Home</a></li>
                        <li>Testimonials</li>
                    </ul>
                </div>
            </div>
        </section>
        <section class="innerbanner_gap"></section>
        <section class="section7 sims_testimonials_pg">
            <div class="container">
                <?php 
				$homObj = new Home($db_con);
				$tes1DataArray=$homObj->getAllTestimonials1();
				if(is_array($tes1DataArray)){
				$tes1DataArray=array_filter($tes1DataArray);
				}
				if(sizeof($tes1DataArray)>0){  
				?>
				<?php 					
					for($f=0;$f<count($tes1DataArray);$f++){
						$f1=$f+1;
				?>
				<div class="home_testimonial">
                    <div class="testim_top"></div>
                    <div class="testim_btm">
                        <div class="img"><img src="images/<?=$tes1DataArray[$f]['videolink']?>" alt=""></div>
                        <h3><?=$tes1DataArray[$f]['title']?></h3>
                        <div class="stars"><img src="images/stars.svg" alt=""></div>
                        <p><?=$tes1DataArray[$f]['content']?></p>
                    </div>
                </div>
				<?php } } ?>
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