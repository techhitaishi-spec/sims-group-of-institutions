<?php
if($pg=="about-us.php"){ $id = "About";  }
if($pg=="founders-message.php"){ $id = "Founders";  }
if($pg=="our-story.php"){ $id = "Director";  }
if($pg=="our-story.php"){ $id = "Secretary";  }
if($pg=="vision-mission.php"){ $id = "Vision";  }
if($pg=="approvals-affiliations.php"){ $id = "Approvals";  }
if($pg=="results.php"){ $id = "Results";  }
if($pg=="news.php" || $pg=="news-details.php"){ $id = "News";  }
if($pg=="careers.php"){ $id = "Careers";  }
if($pg=="photo-gallery.php" || $pg=="gallery-details.php"){ $id = "Photo";  }
if($pg=="video-gallery.php"){ $id = "Video";  }
if($pg=="faqs.php"){ $id = "Faqs";  }
if($pg=="testimonials.php"){ $id = "Testimonials";  }
if($pg=="contactus.php"){ $id = "Contactus";  }


$innbObj = new INNERB($db_con);
$innbDataArray=$innbObj->getInnerbByPage(@$id);
if(@$innbDataArray['image']!=""){?>
<img src="images/<?=@$innbDataArray['image']?>">
<?php }else{ ?>
<img src="images/inner.jpg">
<?php } ?>