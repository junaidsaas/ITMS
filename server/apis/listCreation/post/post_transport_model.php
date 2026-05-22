<?php
  if(!isset($_POST) OR !(sizeof($_POST) > 0)){die();}
  checkExistsDataInDB($list_transport_model_table, array(array('vehicle_model', trim($_POST['vehicle_model'])),array('transport_ref_id', $_POST['transport_ref_id'])), 'Vehicle Model already exists in this transport.', 'Info', $_POST['id']);
  $res = dbQuery('post',$_POST,$list_transport_model_table);
  $res['successNotify'] = true;
  $res['successNotifyType'] = 'notify';
  if(@$_POST['id']){
    $res['successMsg'] = "Vehicle Model has been updated successfully";
  }else{
    $res['successMsg'] = "Vehicle Model has been added successfully";
  }//End if condition
  echo json_encode($res);
?>