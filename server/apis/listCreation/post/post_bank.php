<?php
  if(!isset($_POST) OR !(sizeof($_POST) > 0)){die();}
  //print_r($_POST);die();
  $data = array(
    'ac_type_ref_id' => 1,//Assets
    //'group_ref_id' => 2,//Buyer group
    'ac_category_ref_id' => 5,//Bank category
    'insert_by_list' => 'true'
  );
  #Checking duplicate data in DB
  checkExistsDataInDB($coa_table,array(array('ac_name',trim($_POST['ac_name'])),array('ac_name',$_POST['ac_name'])),'Account already exists.','Info',$_POST['id']);
  $_POST = array_merge($_POST,$data);
  #Add as COA
  $res = dbQuery('post',$_POST,$coa_table);
  $res['successNotify'] = true;
  $res['successNotifyType'] = 'notify';
  if(@$_POST['id']){
    $res['successMsg'] = "Bank has been updated successfully";
  }else{
    $res['successMsg'] = "Bank has been added successfully";
  }//End if condition

  echo json_encode($res);

?>