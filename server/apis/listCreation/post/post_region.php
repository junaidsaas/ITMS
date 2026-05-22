<?php
  if(!isset($_POST) OR !(sizeof($_POST) > 0)){die();}
  checkExistsDataInDB($list_region_table, array(array('region_name', trim($_POST['region_name'])),array('country_ref_id', $_POST['country_ref_id'])), 'Region already exists in this country.', 'Info', $_POST['id']);
  $res = dbQuery('post',$_POST,$list_region_table);
  $res['successNotify'] = true;
  $res['successNotifyType'] = 'notify';
  if(@$_POST['id']){
    $res['successMsg'] = "Region has been updated successfully";
  }else{
    $res['successMsg'] = "Region has been added successfully";
  }//End if condition
  echo json_encode($res);
?>