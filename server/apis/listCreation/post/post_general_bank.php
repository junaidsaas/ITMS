<?php
  if(!isset($_POST) OR !(sizeof($_POST) > 0)){die();}
  checkExistsDataInDB($list_general_bank_table, array(array('bank_title', trim($_POST['bank_title']))), 'Bank already exists.', 'Info', $_POST['id']);
  $res = dbQuery('post',$_POST,$list_general_bank_table);
  $res['successNotify'] = true;
  $res['successNotifyType'] = 'notify';
  if(@$_POST['id']){
    $res['successMsg'] = "Bank has been updated successfully";
  }else{
    $res['successMsg'] = "Bank has been added successfully";
  }//End if condition
  echo json_encode($res);
?>