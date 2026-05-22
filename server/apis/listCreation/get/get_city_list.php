<?php
  $data = dbQuery("
    SELECT 
      $list_city_table.*, 
      $list_country_table.id AS country_id, 
      $list_country_table.country_name AS country,
      $list_region_table.id AS region_id, 
      $list_region_table.region_name AS region
    FROM $list_city_table   
    INNER JOIN $list_country_table  
    ON $list_city_table.country_ref_id = $list_country_table.id
    INNER JOIN $list_region_table  
    ON $list_city_table.region_ref_id = $list_region_table.id
  ",array('reverse' => true));
  echo json_encode($data);
?>