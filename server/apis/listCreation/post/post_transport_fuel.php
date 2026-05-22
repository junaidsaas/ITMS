<?php
  if(!isset($_POST) OR !(sizeof($_POST) > 0)){die();}
  checkExistsDataInDB($list_transport_fuel_table, array(array('fuel_cost', trim($_POST['fuel_cost'])),array('transport_ref_id', $_POST['transport_ref_id'])), 'This Fuel Cost is already exists in this transport.', 'Info', $_POST['id']);
  $res = dbQuery('post',$_POST,$list_transport_fuel_table);
  $res['successNotify'] = true;
  $res['successNotifyType'] = 'notify';
  if(@$_POST['id']){
    $res['successMsg'] = "Fuel Cost has been updated successfully";
  }else{
    $res['successMsg'] = "Fuel Cost has been added successfully";
  }//End if condition
  echo json_encode($res);
?>