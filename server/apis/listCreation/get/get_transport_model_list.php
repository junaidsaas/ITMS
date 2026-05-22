<?php
  $data = dbQuery("
    SELECT $list_transport_model_table.*, $list_transport_table.id AS transport_id, $list_transport_table.transport_name AS transport
    FROM $list_transport_model_table   
    INNER JOIN $list_transport_table  
    ON $list_transport_model_table.transport_ref_id = $list_transport_table.id
  ",array('reverse' => true));
  echo json_encode($data);
?>