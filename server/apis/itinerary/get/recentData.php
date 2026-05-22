<?php
    $data = dbQuery("
      SELECT 
      itt.it_number,itt.it_name, itt.day_range,
      reg.region_name AS region
      FROM $itinerary_table AS itt
      INNER JOIN $list_region_table AS reg ON itt.region_ref_id = reg.id
      ORDER BY itt.id DESC LIMIT 10
    ");
  echo json_encode($data);
?>