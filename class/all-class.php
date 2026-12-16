<?php 
/**************** ***************/

/**************** ****************/
class SEO
{
    private $db; 
    function __construct($db_con)
	{
		$this->db = $db_con;
	} 
	
	public function getSEOByPage($page_name){
		try
		{
			$sql="SELECT page_name, content, seo_title, seo_keywords, seo_desc FROM tbl_content WHERE page_name = :page_name";
			$stmt = $this->db->prepare($sql);
			$stmt->execute(array(':page_name'=>$page_name));
			$userRow = $stmt->fetch(PDO::FETCH_ASSOC);
			return $userRow;
		}
		catch(PDOException $e)
		{
			return $e->getMessage();
		}
	}
}
class SOCIAL
{
    private $db; 
    function __construct($db_con)
	{
		$this->db = $db_con;
	} 
	
	public function getSOCIALByPage(){
		try
		{
			$sql="SELECT mail, phone, face,linked, twitter,youtube,google_plus,addr,web,dt_created,numbers,emails FROM tbl_other_links WHERE cid = 777";
			$stmt = $this->db->prepare($sql);
			$stmt->execute();
			$userRow = $stmt->fetch(PDO::FETCH_ASSOC);
			return $userRow;
		}
		catch(PDOException $e)
		{
			return $e->getMessage();
		}
	}
}
class INNERB
{
    private $db; 
    function __construct($db_con)
	{
		$this->db = $db_con;
	} 
	
	public function getInnerbByPage($id){
		try
		{
			$sql="select inc_img_id,image,title from tbl_inner_banners1 where prop_id=:id";
			$stmt = $this->db->prepare($sql);
			$stmt->execute(array(':id'=>$id));
			$userRow = $stmt->fetch(PDO::FETCH_ASSOC);
			return $userRow;
		}
		catch(PDOException $e)
		{
			return $e->getMessage();
		}
	}
}
class Home
{
    private $db; 
    function __construct($db_con)
	{
		$this->db = $db_con;
	}	
	public function getAllBanners(){		
		$sql="SELECT title,link,content,image FROM tbl_banners WHERE status='1' order by priority asc";
		$stmt = $this->db->prepare($sql);
		$stmt->execute();
		while($userRow[] = $stmt->fetch(PDO::FETCH_ASSOC));		
		return $userRow;
	}
	public function getAllWContent3(){		
		$sql="SELECT title,link,content,image,name,name2,name3 FROM tbl_welcome WHERE inc_cat_id=2";
		$stmt = $this->db->prepare($sql);
		$stmt->execute();
		$userRow = $stmt->fetch(PDO::FETCH_ASSOC);		
		return $userRow;
	}
	public function getAllWContent(){		
		$sql="SELECT title,link,content,image,name,name2,name3 FROM tbl_welcome WHERE inc_cat_id=1";
		$stmt = $this->db->prepare($sql);
		$stmt->execute();
		$userRow = $stmt->fetch(PDO::FETCH_ASSOC);		
		return $userRow;
	}
	public function getAllQuicklinks(){		
		$sql="SELECT title,content,curl,videolink FROM tbl_quicklinks WHERE inc_cat_id=1";
		$stmt = $this->db->prepare($sql);
		$stmt->execute();
		$userRow = $stmt->fetch(PDO::FETCH_ASSOC);		
		return $userRow;
	}
	public function getAllQuicklinks1(){		
		$sql="SELECT title,link,image,content,meta_title,videolink FROM tbl_quicklinks WHERE status=1 and inc_cat_id!=1 ORDER BY priority ASC";
		$stmt = $this->db->prepare($sql);
		$stmt->execute();
		while($userRow[] = $stmt->fetch(PDO::FETCH_ASSOC));		
		return $userRow;
	}
	public function getAllQuicklinks2(){		
		$sql="SELECT title,link,image,content,meta_title,videolink FROM tbl_quicklinks1 WHERE inc_cat_id=1";
		$stmt = $this->db->prepare($sql);
		$stmt->execute();
		$userRow = $stmt->fetch(PDO::FETCH_ASSOC);		
		return $userRow;
	}
	public function getAllQuicklinks3(){		
		$sql="SELECT title,link,image,content,meta_title,videolink FROM tbl_quicklinks1 WHERE status=1 and inc_cat_id!=1 ORDER BY priority ASC";
		$stmt = $this->db->prepare($sql);
		$stmt->execute();
		while($userRow[] = $stmt->fetch(PDO::FETCH_ASSOC));		
		return $userRow;
	}
	public function getAllQuicklinks4(){		
		$sql="SELECT title,link,image,content,meta_title,videolink FROM tbl_quicklinks WHERE inc_cat_id=1";
		$stmt = $this->db->prepare($sql);
		$stmt->execute();
		$userRow = $stmt->fetch(PDO::FETCH_ASSOC);		
		return $userRow;
	}
	public function getAllQuicklinks5(){		
		$sql="SELECT title,link,image,content,meta_title,videolink,curl FROM tbl_quicklinks WHERE status=1 and inc_cat_id!=1 ORDER BY priority ASC";
		$stmt = $this->db->prepare($sql);
		$stmt->execute();
		while($userRow[] = $stmt->fetch(PDO::FETCH_ASSOC));		
		return $userRow;
	}
	public function getAllQuicklinks6(){		
		$sql="SELECT * FROM tbl_quicklinks2 WHERE inc_cat_id=1";
		$stmt = $this->db->prepare($sql);
		$stmt->execute();
		$userRow = $stmt->fetch(PDO::FETCH_ASSOC);		
		return $userRow;
	}
	public function getAllQuicklinks7(){		
		$sql="SELECT * FROM tbl_quicklinks2 WHERE status=1 and inc_cat_id!=1 ORDER BY priority ASC";
		$stmt = $this->db->prepare($sql);
		$stmt->execute();
		while($userRow[] = $stmt->fetch(PDO::FETCH_ASSOC));		
		return $userRow;
	}
	public function getAllPage71($curl){		
		$sql="SELECT * FROM tbl_quicklinks2 WHERE curl=:curl and status=1 order by priority asc";
		$stmt = $this->db->prepare($sql);
		$stmt->execute(array(':curl'=>$curl));
		$userRow = $stmt->fetch(PDO::FETCH_ASSOC);		
		return $userRow;
	}
	public function getAllWContent1(){		
		$sql="SELECT title,link,content,image,name,name2 FROM tbl_welcome WHERE inc_cat_id=2";
		$stmt = $this->db->prepare($sql);
		$stmt->execute();
		$userRow = $stmt->fetch(PDO::FETCH_ASSOC);		
		return $userRow;
	}
	public function getAllWContent2(){		
		$sql="SELECT title,link,content,image,name,name2 FROM tbl_welcome WHERE inc_cat_id=3";
		$stmt = $this->db->prepare($sql);
		$stmt->execute();
		$userRow = $stmt->fetch(PDO::FETCH_ASSOC);		
		return $userRow;
	}
	public function getAllWContent4(){		
		$sql="SELECT title,link,content,image,name,name2 FROM tbl_welcome WHERE inc_cat_id=4";
		$stmt = $this->db->prepare($sql);
		$stmt->execute();
		$userRow = $stmt->fetch(PDO::FETCH_ASSOC);		
		return $userRow;
	}
	public function getAllQuicklinks9(){		
		$sql="SELECT title,content,videolink,curl FROM tbl_quicklinks3 WHERE inc_cat_id=1";
		$stmt = $this->db->prepare($sql);
		$stmt->execute();
		$userRow = $stmt->fetch(PDO::FETCH_ASSOC);		
		return $userRow;
	}
	public function getAllQuicklinks10(){		
		$sql="SELECT * FROM tbl_quicklinks3 WHERE status=1 and inc_cat_id!=1 ORDER BY priority ASC";
		$stmt = $this->db->prepare($sql);
		$stmt->execute();
		while($userRow[] = $stmt->fetch(PDO::FETCH_ASSOC));		
		return $userRow;
	}
	public function getAllQuicklinks101($curl){		
		$sql="SELECT * FROM tbl_quicklinks3 WHERE status=1 and inc_cat_id!=1 and curl=:curl ORDER BY priority ASC";
		$stmt = $this->db->prepare($sql);
		$stmt->execute(array(':curl'=>$curl));
		$userRow = $stmt->fetch(PDO::FETCH_ASSOC);		
		return $userRow;
	}
	public function getAllQuicklinks15(){		
		$sql="SELECT title,content,link,image FROM tbl_quicklinks4 WHERE status=1 and inc_cat_id!=1 ORDER BY priority ASC";
		$stmt = $this->db->prepare($sql);
		$stmt->execute();
		while($userRow[] = $stmt->fetch(PDO::FETCH_ASSOC));		
		return $userRow;
	}
	public function getAllAbout(){		
		$sql="SELECT inc_cat_id,title,curl,content,link FROM tbl_about WHERE inc_cat_id='1'";
		$stmt = $this->db->prepare($sql);
		$stmt->execute();
		$userRow = $stmt->fetch(PDO::FETCH_ASSOC);		
		return $userRow;
	}
	public function getAllAbout1(){		
		$sql="SELECT inc_cat_id,title,image,content,link FROM tbl_about WHERE inc_cat_id!='1' and status='1' order by priority asc";
		$stmt = $this->db->prepare($sql);
		$stmt->execute();
		while($userRow[] = $stmt->fetch(PDO::FETCH_ASSOC));		
		return $userRow;
	}
	
	public function getAllTeam(){		
		$sql="SELECT * FROM tbl_team WHERE inc_cat_id='1' and status='1' order by priority asc";
		$stmt = $this->db->prepare($sql);
		$stmt->execute();
		$userRow = $stmt->fetch(PDO::FETCH_ASSOC);		
		return $userRow;
	}
	public function getAllTeam1(){		
		$sql="SELECT * FROM tbl_team WHERE inc_cat_id!='1' and status=1 order by priority asc";
		$stmt = $this->db->prepare($sql);
		$stmt->execute();
		while($userRow[] = $stmt->fetch(PDO::FETCH_ASSOC));		
		return $userRow;
	}
	public function getAllManagajax($inc_cat_id){		
		$sql="SELECT * FROM tbl_team WHERE status=1 and inc_cat_id = :inc_cat_id order by priority asc";
		$stmt = $this->db->prepare($sql);
		$stmt->execute(array(':inc_cat_id'=>$inc_cat_id));
		$userRow = $stmt->fetch(PDO::FETCH_ASSOC);		
		return $userRow;
	}
	public function getAllNews(){		
		$sql="SELECT inc_cat_id,title,videolink,content,link,curl,meta_title,meta_keywords,meta_descr FROM tbl_news WHERE status=1 order by inc_cat_id desc";
		$stmt = $this->db->prepare($sql);
		$stmt->execute();
		while($userRow[] = $stmt->fetch(PDO::FETCH_ASSOC));		
		return $userRow;
	}
	public function getAllNews2(){		
		$sql="SELECT inc_cat_id,title,videolink,content,link,curl,meta_title,meta_keywords,meta_descr FROM tbl_news WHERE status=1 order by inc_cat_id desc";
		$stmt = $this->db->prepare($sql);
		$stmt->execute();
		while($userRow[] = $stmt->fetch(PDO::FETCH_ASSOC));		
		return $userRow;
	}
	public function getAllNews1($curl){		
		$sql="SELECT * FROM tbl_news WHERE curl=:curl and status=1";
		$stmt = $this->db->prepare($sql);
		$stmt->execute(array(':curl'=>$curl));
		$userRow = $stmt->fetch(PDO::FETCH_ASSOC);		
		return $userRow;
	}
	public function getAllQuicklinks16(){		
		$sql="SELECT title,content,link,image FROM tbl_quicklinks9 WHERE status=1 and inc_cat_id!=1 ORDER BY priority ASC";
		$stmt = $this->db->prepare($sql);
		$stmt->execute();
		while($userRow[] = $stmt->fetch(PDO::FETCH_ASSOC));		
		return $userRow;
	}
	public function getAllGallery(){		
		$sql="SELECT * FROM tbl_gallery WHERE status=1 order by priority asc";
		$stmt = $this->db->prepare($sql);
		$stmt->execute();
		while($userRow[] = $stmt->fetch(PDO::FETCH_ASSOC));		
		return $userRow;
	}
	public function getAllGallery1($curl){		
		$sql="SELECT inc_cat_id,title,image FROM tbl_gallery WHERE curl=:curl and status=1";
		$stmt = $this->db->prepare($sql);
		$stmt->execute(array(':curl'=>$curl));
		$userRow = $stmt->fetch(PDO::FETCH_ASSOC);		
		return $userRow;
	}
	public function getAllTestimonials(){		
		$sql="SELECT * FROM tbl_testimonials WHERE status=1 and inc_cat_id=1 ORDER BY priority ASC";
		$stmt = $this->db->prepare($sql);
		$stmt->execute();
		$userRow = $stmt->fetch(PDO::FETCH_ASSOC);		
		return $userRow;
	}
	public function getAllTestimonials1(){		
		$sql="SELECT * FROM tbl_testimonials WHERE status=1 and inc_cat_id!=1 ORDER BY priority ASC";
		$stmt = $this->db->prepare($sql);
		$stmt->execute();
		while($userRow[] = $stmt->fetch(PDO::FETCH_ASSOC));		
		return $userRow;
	}
	public function getAllGallery2(){		
		$sql="SELECT image FROM tbl_clients WHERE link='Gallery'";
		$stmt = $this->db->prepare($sql);
		$stmt->execute();
		while($userRow[] = $stmt->fetch(PDO::FETCH_ASSOC));		
		return $userRow;
	}
	public function getAllQuicklinks17(){		
		$sql="SELECT * FROM tbl_quicklinks14 WHERE status=1 and inc_cat_id!=1 ORDER BY priority ASC";
		$stmt = $this->db->prepare($sql);
		$stmt->execute();
		while($userRow[] = $stmt->fetch(PDO::FETCH_ASSOC));		
		return $userRow;
	}
	public function getAllQuicklinks12(){		
		$sql="SELECT title,content,link,image FROM tbl_quicklinks7 WHERE status=1 and inc_cat_id!=1 ORDER BY priority ASC";
		$stmt = $this->db->prepare($sql);
		$stmt->execute();
		while($userRow[] = $stmt->fetch(PDO::FETCH_ASSOC));		
		return $userRow;
	}
	public function getAllApprovals(){		
		$sql="SELECT image FROM tbl_clients WHERE link='Approvals'";
		$stmt = $this->db->prepare($sql);
		$stmt->execute();
		while($userRow[] = $stmt->fetch(PDO::FETCH_ASSOC));		
		return $userRow;
	}
	public function getAllQuicklinks20(){		
		$sql="SELECT title,content,link,image FROM tbl_quicklinks5 WHERE status=1 and inc_cat_id!=1 ORDER BY priority ASC";
		$stmt = $this->db->prepare($sql);
		$stmt->execute();
		while($userRow[] = $stmt->fetch(PDO::FETCH_ASSOC));		
		return $userRow;
	}
	public function getAllVideos(){		
		$sql="SELECT * FROM tbl_videos WHERE status=1 and inc_cat_id!=1 ORDER BY priority ASC";
		$stmt = $this->db->prepare($sql);
		$stmt->execute();
		while($userRow[] = $stmt->fetch(PDO::FETCH_ASSOC));		
		return $userRow;
	}
}
class Careers
{
    private $db; 
    function __construct($db_con)
	{
		$this->db = $db_con;
	} 
	public function getAllCareer(){	
		$sql="SELECT inc_cat_id,title,link,image,content,videolink,icon,meta_title FROM tbl_careers WHERE status=1 order by priority asc";
		$stmt = $this->db->prepare($sql);
		$stmt->execute();
		while($userRow[] = $stmt->fetch(PDO::FETCH_ASSOC));		
		return $userRow;
	}
	public function getAllCareer1($inc_cat_id){		
		$sql="SELECT title,content,image,videolink,icon,link,meta_title FROM tbl_careers WHERE status=1 and inc_cat_id = :inc_cat_id order by priority asc";
		$stmt = $this->db->prepare($sql);
		$stmt->execute(array(':inc_cat_id'=>$inc_cat_id));
		$userRow = $stmt->fetch(PDO::FETCH_ASSOC);		
		return $userRow;
	}

}
?>