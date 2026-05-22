<?php
  
  if(!isset($_POST) OR !(sizeof($_POST) > 0)){die();}

  $res = login_with_session($_POST,"first_name,last_name,email,company_ref_ids,branch_ref_ids,contact_number,profileImage,approve_status,role AS kc");
  if($res['status'] AND !$res['unverified'] AND $res['approve']){
    $data = $res['data'];
    $role_id = $data['kc'];
    $resPer = dbQuery("SELECT role,permission_ref_ids AS pc FROM $users_role_table WHERE id = '$role_id'");
    $res['data'] = array_merge($data,$resPer['data'][0]);

    #Get User Company List with Branches
    $userCompany = getUserCompanyWithBranches($res['data']['company_ref_ids'],$res['data']['branch_ref_ids']);
    $res['data']['userCompanyList'] = $userCompany;
    $_SESSION['userCompanyList'] = $userCompany;
    #Get default company
    $defaultCompany = dbQuery("SELECT * FROM $companies_table WHERE is_default = 'true'");
    $defaultCompany = $defaultCompany['data'][0];
    $defaultCompany['company_logo'] = $domainPath.'/uploads/companies_logo/'.$defaultCompany['company_logo'];
    $res['data']['defaultCompany'] = $defaultCompany;
    $_SESSION['defaultCompany'] = $defaultCompany;
  }//End if condition
  // print_r($res['data']);
  echo json_encode($res);
?>
