<?php 
include_once "includes/config.php";
include_once 'class/all-class.php';
$page='Careers';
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
    <link href="css/bootstrapcss.css" rel="stylesheet" type="text/css">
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
                    <h1>Careers</h1>
                    <ul>
                        <li><a href="<?=SITE_PATH?>">Home</a></li>
                        <li>Careers</li>
                    </ul>
                </div>
            </div>
        </section>
        <section class="innerbanner_gap"></section>
<?php
$homObj = new Home($db_con);
$qui6DataArray=$homObj->getAllQuicklinks6();
$qui7DataArray=$homObj->getAllQuicklinks7();
if(is_array($qui7DataArray)){
$qui7DataArray=array_filter($qui7DataArray);
}
?>
        <section class="page sims_careers">
            <div class="container">
                <?php if(sizeof($qui7DataArray)>0){  ?>
				<div class="grid">
                    <img src="images/<?=$qui6DataArray['curl']?>" alt="">
                    <div class="">
                        <h2 class="heading-secondary">
                            <?=$qui6DataArray['title']?>
                        </h2>
                        <p><?=$qui6DataArray['content']?></p>
                    </div>
                </div>
                <div class="grid3">
                    <?php 					
						for($d=0;$d<count($qui7DataArray);$d++){
					?>
					<div class="sims_car_box1">
                        <h3><?=$qui7DataArray[$d]['title']?></h3>
                        <p><?=$qui7DataArray[$d]['link']?></p>
                    </div>
					<?php } ?>
                </div>
				<?php } ?>
<style>
    .submenu h3{
        font-size:24px;
        margin-bottom:20px;
    }
    .submenu ul li {
        margin-bottom: 1rem;
        position: relative;
        padding-left: 3rem;
        color: #818181;
        font-size: 1.8rem;
        background-image: url(images/Plus.svg);
        background-repeat: no-repeat;
        background-size: 1.3rem;
        background-position: left 10px;
    }
</style>				
                <div class="page sims_careers_bx2">
                    <div class="container">
                        <h2>Job Openings</h2>
                        <ul id="accordion" class="accordion">
                            <?php
							$carObj = new Careers($db_con);
							$carDataArray=$carObj->getAllCareer();
							if(is_array($carDataArray)){
							$carDataArray=array_filter($carDataArray);
							} 
							?>
							<?php if(sizeof($carDataArray)>0){ ?> 
							 <?php 					
								for($g=0;$g<count($carDataArray);$g++){
									$g1=$g+1;
							?>
							<li <?php if($g==0){?>class="open"<?php } ?>>
                                <div class="link">
                                    <?=$carDataArray[$g]['title']?>
                                </div>
                                <ul class="submenu" <?php if($g==0){?>style="display: block"<?php } ?>>
                                    <li>
                                        <p>
                                            <?=$carDataArray[$g]['content']?>
                                        </p>
                                        <a href="javascript:void(0);" data-toggle="modal"
                                            data-target="#exampleModalCenter">
                                            APPLY NOW <img src="images/ar_cic.svg" alt="">
                                        </a>
                                    </li>
                                </ul>
                            </li>
							<?php } } ?>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    </main>

    <!-- Modal -->
    <div class="modal fade" id="exampleModalCenter" tabindex="-1" role="dialog"
        aria-labelledby="exampleModalCenterTitle" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered" role="document">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title">Apply Now</h5>
                    <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                        <span aria-hidden="true">&times;</span>
                    </button>
                </div>
                <div class="modal-body">
                    <form class="row">
                        <div class="col-sm-12">
                            <label for="">Your Name*</label>
                            <input type="text" name="" class="form-control" placeholder="">
                        </div>
                        <div class="col-sm-12">
                            <label for="">Your Email*</label>
                            <input type="email" name="" class="form-control" placeholder="">
                        </div>
                        <div class="col-sm-12">
                            <label for="">Your Phone Number*</label>
                            <input type="text" name="" class="form-control" placeholder="">
                        </div>
                        <div class="col-sm-12">
                            <label for="">Upload Resume*</label>
                            <input type="file" name="" class="form-control" placeholder="">
                        </div>
                        <div class="col-sm-12">
                            <label for="">Skills*</label>
                            <textarea name="" class="form-control" id="" cols="30" rows="1" placeholder=""></textarea>
                        </div>
                        <div class="col-sm-12">
                            <input type="submit" name="" class="btn-1" value="submit">
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>

    <?php include_once "includes/ui_footer.php"; ?>

    <!-- jQuery (necessary for Bootstrap's JavaScript plugins) -->
    <script src="https://ajax.googleapis.com/ajax/libs/jquery/1.12.4/jquery.min.js"></script>
    <script src="js/bootstrap.js" type="text/javascript"></script>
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