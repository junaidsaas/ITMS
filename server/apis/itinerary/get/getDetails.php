<?php
  #Get Itinerary Data
  $data = dbQuery("
    SELECT itt.*, con.country_name AS country, reg.region_name AS region
    FROM $itinerary_table AS itt
    INNER JOIN $list_country_table AS con ON itt.country_ref_id = con.id
    INNER JOIN $list_region_table AS reg ON itt.region_ref_id = reg.id
    WHERE itt.id = '$value'
  ");
  $data['data'] = $data['data'][0];

  #Get Itinerary Days Data
  $daysData = dbQuery("
    SELECT itd.attraction,
    city.city_name AS city, city.attraction_summer, city.attraction_winter
    FROM $itinerary_days_table AS itd
    INNER JOIN $list_city_table AS city ON itd.city_ref_id = city.id
    WHERE itd.it_ref_id = '".$data['data']['id']."'
  ");
  $data['data']['days_data'] = $daysData['data'];

  echo json_encode($data);
?>