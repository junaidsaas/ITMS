<?php
  
  if(!isset($_POST) OR !(sizeof($_POST) > 0)){die();}
  #Check if user already exists or not -------------//
  if(@!$_POST['id']){
    $em = dbQuery("SELECT email,username FROM $users_table WHERE email = '".$_POST['email']."' OR username = '".$_POST['username']."'");
    $us = @$em['data'][0]['username'];
    $em = @$em['data'][0]['email'];
    if($em === $_POST['email'] OR $us === $_POST['username']){
      $res = array();
      $res['status'] = false;
      $res['errorNotifyType'] = 'notify';
      $res['errorMsg'] = ($em === $_POST['email'] ? 'Email already exists' : 'Username is not available' );
      echo json_encode($res);
      die();
    }//End if condition
  }//End if condition
  // die();
  #------------------------------------------------//
  $fullName = $_POST['full_name'];
  $profileImage = @$_POST['profileImageCurrent'];
  $profileOldImgName = @$_POST['profileOldImgName'];
  $_POST['full_name'] = split_name($_POST['full_name']);
  $_POST['first_name'] = $_POST['full_name'][0];
  $_POST['last_name'] = $_POST['full_name'][1];
  unset($_POST['full_name']);
  unset($_POST['profileImageCurrent']);
  unset($_POST['profileOldImgName']);
  $_POST['approve_status'] = 'true';
  if(!@$_POST['company_ref_ids']){$_POST['company_ref_ids'] = '1';}
  // if(!@$_POST['branch_ref_ids']){$_POST['branch_ref_ids'] = '1';}
  // print_rp($_POST);die();
  $res = dbQuery('post',$_POST,$users_table);

  
  if($res['status']){
    #If images in uploaded
    if ($profileImage) {
      $fileName = $res['id'].'_'.randCode(5).'profileImage.png';
      $folderPath = '../uploads/user_profiles/';
      if (base64_to_image($profileImage, $folderPath, $fileName)) {
          dbQuery('post', array('id' => $res['id'], 'profileImage' => $fileName), $users_table);
          $res['data']['profileImage'] = $fileName;
          @unlink($folderPath.$profileOldImgName);
      } //End if condition
    } //End if condition

    #Set user setting from DB by id '1'  
    // $setting = dbQuery("SELECT user_json_data FROM $setting_table WHERE id = '1'");
    // $setting = $setting['data'][0]['user_json_data'];
    // dbQuery('post',array('user_ref_id' => $res['id'],'user_json_data' => $setting),$setting_table);
  }//End if condition

  #Send email on New USer
  // if($res['status'] AND @!$_POST['id']){
  //   require_once '../plugins/PHPMailer_v5.1/class.phpmailer.php'; //library added in download source
  //   include "../apis/usersManagement/post/email_templates/addNewUserTemplate.php";//$newUserEmailContent
  //   $receiver = array('name' =>  $fullName, 'email' => $_POST['email']);
  //   $res['email_status'] = emailPHPMailer($emailSenderArr,array($receiver),$newUserEmailContent,$SMTPCred,false,array(),$emailBCCArr);
  // }//End if condition

  $res['successNotify'] = true;
  $res['successNotifyType'] = 'notify';
  if(@$_POST['id']){
    $res['successMsg'] = "User has been updated successfully";
  }else{
    $res['successMsg'] = "User has been added successfully";
  }//End if condition

  echo json_encode($res);
  // print_r($res);

?>