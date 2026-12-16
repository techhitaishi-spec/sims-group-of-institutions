<?php 
include_once "includes/config.php";
include_once 'class/all-class.php';
$page='Contact Us';
?>
<?php 
if(@$_POST['subres'] == "Submit"){
	$socialObj = new SOCIAL($db_con);
    $socialDataArray=$socialObj->getSOCIALByPage();
    $message="";
	$name = $_POST['txtName'];
	$from= $_POST['txtEmail'];
	
	$message.= '<table width="80%" align="center" style="border-collapse:collapse;border-color:#999999;font-family:Arial, Helvetica, sans-serif" cellpadding="8px" cellspacing="0" border="1" >
	<tr>
		<td colspan="2" bgcolor="#999999" style="color:#FFFFFF" align="center" >Contact Request</td>
	</tr>
	<tr>
		<td  align="left" style="color:#666666;font-weight:600"> Name</td>
		<td  align="left" style="color:#666666;">'.$name.'</td>
	</tr>
	<tr>
		<td  align="left" style="color:#666666;font-weight:600">Email</td>
		<td  align="left" style="color:#666666;">'.$_POST['txtEmail'].'</td>
	</tr>
	<tr>
		<td  align="left" style="color:#666666;font-weight:600">Phone Number</td>
		<td  align="left" style="color:#666666;">'.$_POST['txtPhone'].'</td>
	</tr>
	<tr>
		<td width="100%" colspan="2" align="left" style="color:#666666;"><span style="font-weight:600" >Message</span> <br>  '.$_POST['txtInfo'].'</td>
	</tr>
</table>';	
	$message = wordwrap($message, 70);
	
$subject = "Contact Us - Enquiry";
$headers  = "From: Ozark IT Solutions <info@ozark.com>\n";
$headers .= "X-Sender: Ozark IT Solutions <info@ozark.com>\n";
$headers .= 'X-Mailer: PHP/' . phpversion();
$headers .= "X-Priority: 1\n"; // Urgent message!
$headers .= "Return-Path: info@ozark.com\n"; // Return path for errors
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/html; charset=iso-8859-1\n";

if(@mail($socialDataArray['mail'], $subject, $message, $headers)){
$_SESSION['msg'] = 'Thank you. Your Query will be responded soon';
	}else{
		$_SESSION['msg'] = 'Error: Unable to send mail';
	}

	$allClasses->forRedirect ($current_page);
	exit;
}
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
                    <h1>Contact Us</h1>
                    <ul>
                        <li><a href="<?=SITE_PATH?>">Home</a></li>
                        <li><a href="javascript:void(0);">About Us</a></li>
                        <li>Contact Us</li>
                    </ul>
                </div>
            </div>
        </section>
        <section class="innerbanner_gap"></section>

        <section class="page sims_contatpg">
            <div class="container">
                <div class="grid">
                    <div class="sims_contatpg_left">
                        <h3>Send us a <span>message</span></h3>
                        
						<form action="" class="form-group" method="post">
                            <div class="grid1">
                                <span>Name</span>
                                <input type="text" class="form-control" placeholder="e.g. Sample Name" required>
                            </div>
                            <div class="grid1">
                                <span>Email</span>
                                <input type="text" class="form-control" placeholder="e.g. sample@company.com" required>
                            </div>
                            <div class="grid1">
                                <span>Phone</span>
                                <input type="text" class="form-control" placeholder="e.g. +91 98765 43210" required>
                            </div>
                            <div class="grid1">
                                <span>Message</span>
                                <textarea name="" class="form-control" placeholder="Let us know how we can help you?"
                                    id=""></textarea>
                            </div>
                            <div class="grid1">
                                <span></span>
                                <button class="btn" type="submit">Submit <img src="images/circlebn.svg" alt=""></button>
                            </div>
                        </form>
                    </div>
                    <div class="sims_contatpg_right">
                        <h4>SIMS Group of Institutions</h4>
                        <p><?=$socialDataArray['addr']?></p>
                        <h4>For Speaking,</h4>
                        <p><?=$socialDataArray['phone']?></p>
                        <h4>Reach Us on Mail:</h4>
                        <p><?=$socialDataArray['mail']?></p>
                    </div>
                </div>
            </div>
        </section>

        <iframe
            src="<?=$socialDataArray['dt_created']?>"
            width="100%" height="450" style="border:0; display: block;" allowfullscreen="" loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"></iframe>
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