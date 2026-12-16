<?php 
include_once "includes/config.php";
if(isset($_FILES['file']['name'])){
   //id
   $id = $_POST['id'];
   
   // file name
   $filename = $id."_".$_FILES['file']['name'];

   // Location
   $location = 'upload/'.$filename;

   // file extension
   $file_extension = pathinfo($location, PATHINFO_EXTENSION);
   $file_extension = strtolower($file_extension);

   // Valid extensions
   $valid_ext = array("pdf","doc","docx","jpg","png","jpeg");

   $response = 0;
   if(in_array($file_extension,$valid_ext)){
      // Upload file
      if(move_uploaded_file($_FILES['file']['tmp_name'],$location)){
        $sql = "update tbl_results set res='".$filename."' where inc_cat_id=".$id;		
		if($sql != ""){
			$result = mysqli_query($mysqli,$sql);
			$error = mysqli_error($mysqli);
		}			
		 $response = 1;
      } 
   }

   echo $response;
   exit;
}
?>