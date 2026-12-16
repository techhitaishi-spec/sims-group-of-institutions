<?php 
/****************  ****************/
//Author: Sai Kumar
//Created On: 30/04/20 - Development Phase
//Last modified: 30/04/20 
//Reason: Development Phase 
/**************** ****************/
class User
{
	private $db; 
	function __construct($db_con)
	{
		$this->db = $db_con;
	} 
	public function checkUser($email){		
		$sql="SELECT admin_username FROM tbl_admin WHERE admin_username=:email";
		$stmt = $this->db->prepare($sql);
		$stmt->execute(array(':email'=>$email));	
		return $stmt->rowCount();
	}
	public function checkLogin($email,$password){		
		$sql="SELECT admin_username FROM tbl_admin WHERE admin_username=:email and admin_pwd=:password";
		$stmt = $this->db->prepare($sql);
		$stmt->execute(array(':email'=>$email,':password'=>$password));	
		return $stmt->rowCount();	
	}
	public function userPasswordUpdate($password,$email){
		$sql="UPDATE tbl_admin SET admin_pwd=:password WHERE admin_username=:email";
		$stmt = $this->db->prepare($sql);
		return $stmt->execute(array(':password'=>$password,':email'=>$email));						
	}
}
?>