<?php 
include_once "includes/config.php";
include_once 'class/all-class.php';
$page='Home';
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
        <?php include_once "includes/ui_banners.php"; ?>
        <?php //include_once "includes/ui_scroll.php"; ?>
        <?php include_once "includes/ui_wcontent.php"; ?>
        <?php include_once "includes/ui_quicklinks.php"; ?>
        <?php include_once "includes/ui_news.php"; ?>
        <?php include_once "includes/ui_gallery.php"; ?>
        <?php include_once "includes/ui_testimonials.php"; ?>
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