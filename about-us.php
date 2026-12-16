<?php 
include_once "includes/config.php";
include_once 'class/all-class.php';
$page='About Us';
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
                    <h1>About Us</h1>
                    <ul>
                        <li><a href="<?=SITE_PATH?>">Home</a></li>
                        <li>About Us</li>
                    </ul>
                </div>
            </div>
        </section>
        <section class="innerbanner_gap"></section>
<?php
$poffObj = new Home($db_con);
$wcon2DataArray=$poffObj->getAllWContent2();
if(is_array($wcon2DataArray)){
$wcon2DataArray=array_filter($wcon2DataArray);
}
?>
        <section class="page sims_about_bx1">
            <div class="container">
                <p><?=$wcon2DataArray['name']?></p>
                <?php 
				$img=explode(',',$wcon2DataArray['image']);
				?>
				<div class="grid">
                    <img src="images/<?=$img[0]?>" alt="">
                    <img src="images/<?=$img[1]?>" class="sab_img" alt="">
                    <img src="images/<?=$img[2]?>" alt="">
                </div>
            </div>
        </section>

        <section class="page sims_about_bx2">
            <div class="container">
                <p><?=base64_decode($wcon2DataArray['content'])?></p>
            </div>
        </section>

        <section class="page sims_about_bx3">
            <div class="container">
                <h2><?=$wcon2DataArray['title']?></h2>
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