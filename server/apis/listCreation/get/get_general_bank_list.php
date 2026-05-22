<?php
  
  $data = dbQuery("SELECT * FROM $list_general_bank_table",array('reverse' => true));
  echo json_encode($data);
?>