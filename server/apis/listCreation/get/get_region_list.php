<?php
  if(@$_GET['country_id']){
    $country_id = $_GET['country_id'];
    $data = array('status' => true);
    $data['data'] = dbQuery("SELECT region_name AS label, id AS value FROM $list_region_table WHERE country_ref_id = '$country_id'",array('reverse' => true))['data'];
  }else{
    $data = dbQuery("
      SELECT $list_region_table.*, $list_country_table.id AS country_id, $list_country_table.country_name AS country
      FROM $list_region_table   
      INNER JOIN $list_country_table  
      ON $list_region_table.country_ref_id = $list_country_table.id
    ",array('reverse' => true));
  }//End if condition
  echo json_encode($data);
?>