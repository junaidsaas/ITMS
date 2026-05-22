<?php
  if(!isset($_POST) OR !(sizeof($_POST) > 0)){die();}
  #Set Post Variable
  if(!@$_POST['id']){
    $_POST['it_number'] = getNewITNumber();
    $_POST['status'] = 'active';
  }//End if condition
  
  #Set default company if not given
  if(!@$_POST['company_ref_id']){
    $_POST['company_ref_id'] = $_SESSION['defaultCompany']['id'];
    $_POST['branch_ref_id'] = $_SESSION['defaultCompany']['default_branch_ref_id'];
    $_POST['is_default_company'] = $_SESSION['defaultCompany']['is_default'];
  }//End if condition

  $_POST = setMultiFieldDataBySinglePostArray($_POST);
  //print_rp($_POST);die();
  #Insert of Update itinerary with days
  $res = dbQuery('post',$_POST[0],$itinerary_table);
  $res = insert_update_SQL_multiple_row($_POST[1],$itinerary_days_table,array(),array('it_ref_id' => $res['id']));
  $res['it_number'] = getNewITNumber();
  
  echo json_encode($res);
?>