<?php
  $data = dbQuery("SELECT id AS value,company_name AS label FROM $companies_table",array('reverse' => true));
  echo json_encode($data);
?>