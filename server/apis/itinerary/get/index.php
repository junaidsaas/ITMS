<?php
  $res = array('status' => true);
  $res['data']['it_number'] = getNewITNumber();
  $res['data']['country'] = dbQuery("SELECT id AS value, country_name AS label FROM $list_country_table")['data'];
  if(sizeof($res['data']['country']) === 1){
    $res['data']['region'] =  getRegionByCountry($res['data']['country'][0]['value'])['data'];
  }//End if condition

  if(@$value){
    $data = dbQuery("SELECT id,it_number,it_name,it_desc,day_range,country_ref_id,region_ref_id,feature_image,other_images FROM $itinerary_table WHERE id = '$value'")['data'][0];
    $days = dbQuery("SELECT id,city_ref_id,attraction FROM $itinerary_days_table WHERE it_ref_id = '".$data['id']."'")['data'];
    // print_rp($days);
    $arr = array();
    foreach($days as $key => $value){
      unset($value['key']);
      foreach($value as $k => $v){$arr[$k.'%'.$key] = $v;}//End foreach
    }//End foreach
    $data = array_merge($data,$arr);
    unset($data['key']);
    #Get Region and City list
    $res['data']['region'] = getRegionByCountry($data['country_ref_id'])['data'];
    $res['data']['city'] = getCityByRegion($data['region_ref_id'])['data'];
    $res['data']['form_data'] = $data;
  }//End if condition

  echo json_encode($res);
?>