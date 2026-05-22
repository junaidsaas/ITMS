<?php
  
  $data = dbQuery("
    SELECT coa.id,coa.ac_name,coa.ac_abbr,coa.description,
    ct.id AS company_ref_id, IFNULL(ct.company_name,'-') AS company_name
    FROM $coa_table AS coa   
    LEFT JOIN $companies_table ct  
    ON coa.company_ref_id = ct.id
    WHERE coa.ac_category_ref_id = '5'
  ",array('reverse' => true));

  $data['singleCompany'] = true;
  #Check if there are more then one company
  foreach($data['data'] as $vl){
    if($vl['company_ref_id'] !== '1'){
      $data['singleCompany'] = false;
      break;
    }//End if condition
  }//End foreach
  echo json_encode($data);
?>