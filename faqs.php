<?php 
include_once "includes/config.php";
include_once 'class/all-class.php';
$page='Faqs';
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
                    <h1>FAQ's</h1>
                    <ul>
                        <li><a href="<?=SITE_PATH?>">Home</a></li>
                        <li>FAQ's</li>
                    </ul>
                </div>
            </div>
        </section>
        <section class="innerbanner_gap"></section>

        <div class="page">
            <div class="container">
                <ul id="accordion" class="accordion">
                    <?php
					$homObj = new Home($db_con);
					$qui2DataArray=$homObj->getAllQuicklinks2();
					$qui3DataArray=$homObj->getAllQuicklinks3();
					if(is_array($qui3DataArray)){
					$qui3DataArray=array_filter($qui3DataArray);
					}
					?>
					<?php if(sizeof($qui3DataArray)>0){  ?>
					<?php 					
						for($c=0;$c<count($qui3DataArray);$c++){
					?>
					<li <?php if($c==0){?>class="open"<?php } ?>>
                        <div class="link">
                            <?=$qui3DataArray[$c]['title']?>
                        </div>
                        <ul class="submenu" <?php if($c==0){?>style="display: block"<?php } ?>>
                            <li>
                                <p>
                                    <?=$qui3DataArray[$c]['content']?>
                                </p>
                            </li>
                        </ul>
                    </li>
					<?php } } ?>
                </ul>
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
    <script>
        $(function () {
  var Accordion = function (el, multiple) {
    this.el = el || {};
    this.multiple = multiple || false;

    // Variables privadas
    var links = this.el.find(".link");
    // Evento
    links.on("click", { el: this.el, multiple: this.multiple }, this.dropdown);
  };

  Accordion.prototype.dropdown = function (e) {
    var $el = e.data.el;
    ($this = $(this)), ($next = $this.next());

    $next.slideToggle();
    $this.parent().toggleClass("open");

    if (!e.data.multiple) {
      $el.find(".submenu").not($next).slideUp().parent().removeClass("open");
    }
  };

  var accordion = new Accordion($("#accordion"), false);
});

    </script>
    
    <a href="#" class="scrollup">Scroll</a>
</body>

</html>