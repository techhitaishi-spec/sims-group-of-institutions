<?php 
$seoObj = new SEO($db_con);
$seoDataArray=$seoObj->getSEOByPage($page);
if(is_array($seoDataArray)){
	$seo_title=base64decode($seoDataArray['seo_title']);
	$seo_keywords=base64decode($seoDataArray['seo_keywords']);
	$seo_desc=base64decode($seoDataArray['seo_desc']);
	$seo_content=base64decode($seoDataArray['content']);
}
?>
<title><?=$seo_title?></title>
<meta name="description" content="<?=@$seo_desc?>"/>
<meta name="keywords" content="<?=@$seo_keywords?>"/>
<link rel="ico/png" href="images/favicon.ico" type="image/icon">
<link rel="shortcut icon" href="favicon.ico" />
