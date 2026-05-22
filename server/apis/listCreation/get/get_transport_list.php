<?php
  if(@$_GET['list_dropdown']){
    $data = array('status' => true);
    $data['data'] = dbQuery("SELECT transport_name AS label, id AS value FROM $list_transport_table",array('reverse' => true))['data'];
  }else{
    $data = dbQuery("SELECT * FROM $list_transport_table",array('reverse' => true));
  }//End function
  echo json_encode($data);
?>