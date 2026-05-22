<?php
  if(!isset($_POST) OR !(sizeof($_POST) > 0)){die();}
  checkExistsDataInDB($list_city_table, array(array('city_name', trim($_POST['city_name'])),array('country_ref_id', $_POST['country_ref_id'])), 'City already exists in this country.', 'Info', $_POST['id']);
  $res = dbQuery('post',$_POST,$list_city_table);
  $res['successNotify'] = true;
  $res['successNotifyType'] = 'notify';
  if(@$_POST['id']){
    $res['successMsg'] = "City has been updated successfully";
  }else{
    $res['successMsg'] = "City has been added successfully";
  }//End if condition
  echo json_encode($res);
?>