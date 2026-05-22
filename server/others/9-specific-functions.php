<?php

function getTotalTransactions(){
  global $session_user_id;
  global $users_table;
  global $users_role_table;
  global $companies_table;
  global $list_item_table;
  global $list_variety_table;
  global $list_origin_table;
  global $list_packing_table;
  global $list_seller_table;
  global $list_buyer_table;
  global $list_broker_table;
  global $list_transporter_table;
  global $list_loader_table;
  global $list_godown_table;
  global $coa_table;
  global $coa_group_table;
  global $report_ac_group_table;
  global $gj_table;
  global $po_table;
  global $por_table;
  global $so_table;
  global $sor_table;
  global $py_table;
  global $re_table;
  

  $tableArr = array($users_table,$users_role_table,$list_item_table,$list_variety_table,$list_origin_table,$list_packing_table,$list_transporter_table,$list_loader_table,$list_godown_table,$companies_table,$coa_table,$coa_group_table,$report_ac_group_table,$gj_table,$po_table,$por_table,$so_table,$sor_table,$py_table);


  $totalTransaction = 0;
  foreach($tableArr as $tr){
    $dt = dbQuery("SELECT count(inserted_by) AS dtc FROM $tr WHERE inserted_by = '$session_user_id'");
    $totalTransaction = $totalTransaction+$dt['data'][0]['dtc'];
  }//End foreach

  return $totalTransaction;
}//End function

function serialIncrement($serial,$serialIndex = 1,$increment = 1){
  $serial = explode('-',$serial);
  $newVal = $serial[$serialIndex] + $increment;
  #Set increment according to date if available
  if(isset($serial[2])){
    if($serial[2] !== date('Y')){
      $newVal = str_pad(1, 4, 0, STR_PAD_LEFT);
      $serial[2] = date('Y');
    }//End if condition
  }//End if condition
  $serial[$serialIndex] = str_pad($newVal, 4, 0, STR_PAD_LEFT);
  return implode('-',$serial);
}//End if condition

function getNewVoucherNumber(){
  global $gj_table;
  $res = dbQuery("SELECT voucher_no FROM $gj_table ORDER BY id DESC LIMIT 1");
  $vrNumber = @$res['data'][0]['voucher_no'] ? $res['data'][0]['voucher_no'] : 'JV-'.str_pad(0, 4, 0, STR_PAD_LEFT);
  return serialIncrement($vrNumber);
}//End if condition

function getNewGJNumber(){
  global $gj_table;
  $year = '%-'.date('Y');//Get journal number always from current year (in case if last number was edited with previous year)
  $res = dbQuery("SELECT gj_ref_no FROM $gj_table WHERE gj_ref_no != '' AND type = 'GJ' AND gj_ref_no LIKE '$year' ORDER BY id DESC LIMIT 1");    
  $gjNumber = @$res['data'][0]['gj_ref_no'] ? $res['data'][0]['gj_ref_no'] : 'GJ-'.str_pad(0, 4, 0, STR_PAD_LEFT).'-'.date('Y');  
  // return array('gj_ref_no' => serialIncrement($gjNumber), 'years' => editRefYears(),'prefix' => 'GJ');  
  return serialIncrement($gjNumber);  
}//End function

function getNewITNumber(){
  global $itinerary_table;
  $year = '%-'.date('Y');//Get SO number always from current year (in case if last number was edited with previous year)
  $res = dbQuery("SELECT it_number FROM $itinerary_table WHERE it_number != '' AND it_number LIKE '$year' ORDER BY id DESC LIMIT 1");
  $itNumber = @$res['data'][0]['it_number'] ? $res['data'][0]['it_number'] : 'IT-'.str_pad(0, 4, 0, STR_PAD_LEFT).'-'.date('Y');
  // return array('it_number' => serialIncrement($itNumber), 'years' => editRefYears(),'prefix' => 'IT');
  return serialIncrement($itNumber);
}//End function

  #Add years for edit ref number
  function editRefYears(){
    $years = range(date('Y'), date('Y')-2);// => [2010, 2009, 2008, ... ]
    foreach($years as $key => $value){$years[$key] = array("value" => $value);}//End if condition
    return $years;
  }//End function

// function getCountryList($col = 'id,country_name'){
//   global $list_country_table;
//   $res = dbQuery("SELECT $col FROM $list_country_table ORDER BY id DESC");
//   if($res['status']){return $res['data'];}else{return array();}    
// }//End function

function getCityList($country_id){
  global $list_city_table;
  if($country_id === 'all'){
    $query = "SELECT id,city_title FROM $list_city_table";
  }else{
    $query = "SELECT id,city_title FROM $list_city_table WHERE country_ref_id = '$country_id'";
  }//End if condition
  $res = dbQuery($query." ORDER BY id DESC");
  if($res['status']){return $res['data'];}else{return array();}
}//End function

function getGeneralBankList(){
  global $list_general_bank_table;
  $res = dbQuery("SELECT id,bank_title FROM $list_general_bank_table ORDER BY id DESC");
  if($res['status']){return $res['data'];}else{return array();}    
}//End function

function checkExistsDataInDB($tableName,$conditionArray,$infoMsg = 'Data already exists',$infoTitle = 'Info',$skipId = false){
  #$conditionArray is multidymential array each array has column and value
  $where = array();
  // foreach($conditionArray as $value){$where[] = $value[0]." LIKE '%".$value[1]."%'";}//End foreach
  foreach($conditionArray as $value){$where[] = $value[0]." = '".$value[1]."'";}//End foreach
  $query = "SELECT id, COUNT(id) AS Records from $tableName WHERE (".implode(' AND ',$where).")";
  if($skipId){$query .= " AND id != '$skipId'";}//Skip id for update record
  //echo $query;
  $res = dbQuery($query,array('noRecordMsg' => true));
  $response = array();
  if($res['status'] AND $res['data'][0]['Records'] !== '0'){
    #Set '{count}' variable
    $infoMsg    = str_replace('{count}',$res['data'][0]['Records'],$infoMsg);
    $infoTitle  = str_replace('{count}',$res['data'][0]['Records'],$infoTitle);
    $response['status'] = true;
    $response['infoTitle'] = $infoTitle;
    $response['infoMsg'] = $infoMsg;
    $response['duplicateData'] = true;
    $response['id'] = $res['data'][0]['id'];
    $response['count'] = $res['data'][0]['Records'];
  }else{
    $response['status'] = false;
  }//End if condition
  #If duplicate found just stop executaion and send Error
  if($response['status']){echo json_encode($response);die();};
}//End function

function makeGJEntries($gjArr){
  //print_r($gjArr);
  global $gj_table;
  global $gj_entries_table;
  #Getting Total of Debit and Credit
  $totalDebit = 0;
  foreach ($gjArr['debit'] as $item) {$totalDebit += $item[1];}
  $totalCredit = 0;
  foreach ($gjArr['credit'] as $item) {$totalCredit += $item[1];}
  if((int) $totalDebit !== (int) $totalCredit){return array('status' => false, 'errorMsg' => 'Debit Credit are not equal');}//End if condition
  #Separating debit and credit array
  $debitArr = $gjArr['debit'];
  $creditArr = $gjArr['credit'];
  unset($gjArr['debit']);
  unset($gjArr['credit']);
  #Set essential values
  
  $gjArr['amount'] = $totalDebit;

  if($gjArr['id']){
      $onAcIds = dbQuery("SELECT id,debit,credit FROM $gj_entries_table WHERE gj_ref_id = '".$gjArr['id']."'");
      $where = array();
      foreach($onAcIds['data'] as $vl){$where[] = "id = '".$vl['id']."'";}//End foreach
      dbQuery("DELETE FROM $gj_entries_table WHERE ".implode(' OR ',$where));
  }else{
    $gjArr['voucher_no'] = getNewVoucherNumber();
  }//End if condition
  //print_r($updateIds);

  #Make entry in GJ table
  $res = dbQuery('post', $gjArr, $gj_table);
  $gj_ref_id = $res['id'];
  #Skip cols for dbQuery function
  $skipCol = 'inserted_date,inserted_time,inserted_by,updated_date,updated_time,updated_by';
  $debitCreditRes = array();
  #Inserting Debit rows
  foreach($debitArr as $k => $vl){
     if($vl[1]){
        $res = dbQuery('post', 
          array(
            'gj_ref_id' => $gj_ref_id,'account_ref_id' => $vl[0],'debit' => $vl[1],'description' => $vl[2],
            'gj_date' => @$gjArr['gj_date'],
            'gj_ref_no' => @$gjArr['gj_ref_no'],
            'gj_cross_ref_no' => @$gjArr['gj_cross_ref_no'],
            'po_ref_id' => @$gjArr['po_ref_id'],
            'por_ref_id' => @$gjArr['por_ref_id'],
            'so_ref_no' => @$gjArr['so_ref_no'],
            'so_ref_id' => @$gjArr['so_ref_id'],
            'sor_ref_id' => @$gjArr['sor_ref_id'],
            'py_ref_id' => @$gjArr['py_ref_id'],
            're_ref_id' => @$gjArr['re_ref_id'],
            'ch_ref_id' => @$gjArr['ch_ref_id'],
            'company_ref_id' => @$gjArr['company_ref_id'],
            'branch_ref_id' => @$gjArr['branch_ref_id'],
            'is_default_company' => @$gjArr['is_default_company']
          ),
         $gj_entries_table,$skipCol);
        $debitCreditRes['debit_ids'][] = $res['id'];
     }//End if condition
  }//End foreach
  #Inserting Credit rows
  $creditRes = array();
  foreach($creditArr as $k => $vl){
     if($vl[1]){
        $res = dbQuery('post', 
        array(
          'gj_ref_id' => $gj_ref_id,'account_ref_id' => $vl[0],'credit' => $vl[1],'description' => $vl[2],
          'gj_date' => @$gjArr['gj_date'],
          'gj_ref_no' => @$gjArr['gj_ref_no'],
          'gj_cross_ref_no' => @$gjArr['gj_cross_ref_no'],
          'po_ref_id' => @$gjArr['po_ref_id'],
          'por_ref_id' => @$gjArr['por_ref_id'],
          'so_ref_no' => @$gjArr['so_ref_no'],
          'so_ref_id' => @$gjArr['so_ref_id'],
          'sor_ref_id' => @$gjArr['sor_ref_id'],
          'py_ref_id' => @$gjArr['py_ref_id'],
          're_ref_id' => @$gjArr['re_ref_id'],
          'ch_ref_id' => @$gjArr['ch_ref_id'],
          'company_ref_id' => @$gjArr['company_ref_id'],
          'branch_ref_id' => @$gjArr['branch_ref_id'],
          'is_default_company' => @$gjArr['is_default_company']
        ), $gj_entries_table,$skipCol);
        $debitCreditRes['credit_ids'][] = $res['id'];
     }//End if condition
  }//End foreach
  return array('status' => true, 'id' => $gj_ref_id, 'ids' => $debitCreditRes);
}//End function

function saveFile($filename,$filecontent,$folderPath){
  if(strlen($filename)>0){
    if(!file_exists($folderPath)) {mkdir($folderPath);}
      $file = @fopen($folderPath . DIRECTORY_SEPARATOR . $filename,"w");
      if($file != false){
        fwrite($file,$filecontent);
        fclose($file);
        return array('status' => true, 'fileName' => $filename);
      }//End if condition
      return array('status' => false, 'errorMsg' => 'File could not created');
  }//End if condition
  return array('status' => false, 'errorMsg' => 'Please provide file name');
}//End function

function years_current(){
  $date = date('Y');
  $till = '2020';
  $arr = array();
  $i = 1;
  while($till <= $date){
    $year = (string) $date;
    $arr[] = array('value' => $year, 'label' => $year, 'key' => $i);            
    $date--;
    $i++;
  }//End while loop
  return $arr;
}//End function

function makeGJNarration($variableArray,$setNarration,$count = false){
  // print_r($variableArray);
  // print_r($setNarration);
  // die();
  $keys = array();
  $values = array();
  if($count){
    $countableValuesK = array('broker_name','broker_type','broker_rate');
    $countableValuesV = array('broker_name_'.$count,'broker_type_'.$count,'broker_rate_'.$count);
    $setNarration = str_replace($countableValuesK,$countableValuesV,$setNarration);
  }//End if condition
  preg_match_all('#\%\[(.*?)\]\%#', $setNarration, $matches);
  $matches = $matches[1];
  foreach($variableArray as $k => $v){
    // if($k == 'no_of_bags' AND !$v){$v = '0';}
    //Check condition that variable is available or not
    //Variable in Narration must set like this %[Term {{term_days}}-Days || tern not found]%
    foreach($matches as $vl){
      if (strpos($vl, '{{'.$k.'}}') !== false) {
        $e = explode('||',$vl);
        $e = $v ? @$e[0] : @$e[1];
        $setNarration = str_replace(array($vl,'%[',']%'),array($e,'',''),$setNarration);
      }//End if condition
    }//End foreach
    #Remove variables from narration if values does not exists
    if(!$v){$setNarration = str_replace(array(',{{'.$k.'}}', ', {{'.$k.'}}'), array('', ''), $setNarration);}//End if condition   
    $keys[] = '{{'.$k.'}}';
    $values[] = $v;
  }//End foreach
  $setNarration = str_replace($keys,$values,$setNarration);//Convert all variables into values
  $setNarration = str_replace(array(', ,',',,'), array(', ',','), $setNarration);//Remove extra space with comma, if this available
  $setNarration = trim(preg_replace('/\s\s+/', ' ', str_replace("\n", " ", $setNarration)));//Remove all extra spaces
  return $setNarration;
}//End function

function addDefaultDecimal($value,$comma = false){
  $floatDt = $_SESSION['dst']['general']['floatDigit'];
  if($floatDt['floatDecimalFixed']){
      if(!$value){$value = 0;}
    $value =  @number_format($value, $floatDt['floatDecimalPoint'],'.',$comma ? ',' : '');
  }else{
    if (strpos($value, '.') !== false) {
      $value =  number_format($value,$floatDt['floatDecimalPoint'],'.',$comma ? ',' : '');
    }else{
      if($comma){$value = @number_format($value,0,'.',',');}
    }//End if condition
  }//End if condition
  
  return $value;
}//End function

function getCompanyWithBranches($companyId = false,$col = 'id AS value,company_name AS label,branches_ref_ids'){
  global  $companies_table, $branches_table;
  $query = "SELECT $col FROM $companies_table";
  if($companyId){$query .= " WHERE id = '$companyId'";}
  $dt = dbQuery($query);
  $branchesIdsArr = array();
  foreach($dt['data'] as $k => $v){
    if($v['branches_ref_ids']){
      $v['branches_ref_ids'] = explode(',',$v['branches_ref_ids']);
      $branchesIdsArr = array_merge($branchesIdsArr,$v['branches_ref_ids']);
    }//End if condition
    $dt['data'][$k] = $v;
  }//End foreach
  $branches = dbQuery("SELECT id AS value, branch AS label FROM $branches_table WHERE id IN(".implode(',',$branchesIdsArr).")",array('indexAsId' => 'value'));
  foreach($dt['data'] as $k => $v){
    if($v['branches_ref_ids']){
      $branchesData = array();
      foreach($v['branches_ref_ids'] as $vl){$branchesData[] = $branches['data'][$vl];}//foreach
      $v['branches'] = $branchesData;
      $dt['data'][$k] = $v;
    }//End if condition
  }//End foreach
  return $dt;
}//End function

function getUserCompanyWithBranches($companyIds,$branchesIds){
  global  $companies_table, $branches_table;
  $comList = dbQuery("SELECT id,company_name,branches_ref_ids FROM $companies_table WHERE id IN(".$companyIds.")")['data'];
  $brnList = @dbQuery("SELECT id,branch FROM $branches_table WHERE id IN(".$branchesIds.")")['data'];
  $i = 0;
  $companyList = array();
  foreach($comList as $key => $vl){
    if($vl['branches_ref_ids']){
      foreach($brnList as $v){
        if(array_search($v['id'],explode(',',$vl['branches_ref_ids'])) !== FALSE){
          $companyList[$i]['company_name'] = $vl['company_name'].' - ('.$v['branch'].')';
          $companyList[$i]['id'] = $vl['id'].'=>'.$v['id'];
          $i++;
        }//End if condition
      }//End foreach
    }else{
      $companyList[$i]['company_name'] = $vl['company_name'];
      $companyList[$i]['id'] = $vl['id'];
      $i++;
    }//End if condition
  }//End foreach
  return $companyList;
}//End function

function recentUser($dashboard = false , $limit = 5){
  global $users_table,$users_role_table,$users_status_table,$session_user_id,$domainPath,$companies_table,$branches_table;
  $query ="
    SELECT 
    $users_table.*,
    $users_role_table.id AS role_id, $users_role_table.role AS role_name, $users_status_table.status AS status_name
    FROM $users_table   
    INNER JOIN $users_role_table  
    ON $users_table.role = $users_role_table.id
    INNER JOIN $users_status_table  
    ON $users_table.status = $users_status_table.id
    WHERE $users_table.id != '$session_user_id'
    ORDER BY $users_table.id DESC
    LIMIT $limit
  ";
  $pdo_res = executePDO($query);
  $arr = array();
  $companyIds = array();
  $branchIds = array();
  $i = 1;
  while($row = $pdo_res['data']->fetch()){
    $row['profileImage'] = $row['profileImage'] ? $domainPath.'/uploads/user_profiles/'.$row['profileImage'].'?k='.rand() : '';
    $row['name_slug'] = name_slug($row['first_name'].' '.@$row['last_name']);
    $row['dateTime'] = dateFormat($row['inserted_date'],$row['inserted_time']);
    $row['key'] = $i;
    $arr[] = $row;
    if($row['company_ref_ids']){$companyIds[] = $row['company_ref_ids'];}
    if($row['branch_ref_ids']){$branchIds[] = $row['branch_ref_ids'];}
    $i++;
  }//End while loop
  $arr = array_reverse($arr);

  //Get Companies and Branches name
  $companyData = @dbQuery("SELECT id,company_name FROM $companies_table WHERE id IN(".implode(',',$companyIds).")",array('indexAsId' => true))['data'];
  $branchData = @dbQuery("SELECT id,branch FROM $branches_table WHERE id IN(".implode(',',$branchIds).")",array('indexAsId' => true))['data'];
  foreach ($arr as $k => $value) {
    if($value['company_ref_ids']){
      $value['company_ref_ids'] = explode(',',$value['company_ref_ids']);
      $c = array();
      foreach($value['company_ref_ids'] as $v){$c[] = $companyData[$v]['company_name'];}//End Foreach
      $value['company_ref_ids'] = $c;
      $arr[$k] = $value;
    }//End if condition
    if($value['branch_ref_ids']){
      $value['branch_ref_ids'] = explode(',',$value['branch_ref_ids']);
      $b = array();
      foreach($value['branch_ref_ids'] as $v){$b[] = $branchData[$v]['branch'];}//End Foreach
      $value['branch_ref_ids'] = $b;
      $arr[$k] = $value;
    }//End if condition
  }//End foreach

  if($dashboard){
    return array_reverse($arr);
  }else{
    return json_encode(array('status' => true, 'data' => $arr));
  }//End if condition
}//End function

function getRegionByCountry($countryId){
  global $list_region_table;
  return dbQuery("SELECT id AS value, region_name AS label FROM $list_region_table WHERE country_ref_id = '$countryId'");
}//End function

function getCityByRegion($regionId){
  global $list_city_table;
  return dbQuery("SELECT id AS value, city_name AS label, attraction_summer, attraction_winter FROM $list_city_table WHERE region_ref_id = '$regionId'");
}//End function

function setMultiFieldDataBySinglePostArray($data){
  $multiDataArr = array();
  foreach($data as $k => $v){
    if(strpos($k,'%')){
      $kx = explode('%',$k);
      $multiDataArr[$kx[1]][$kx[0]] = $v;
      unset($data[$k]);
    }//End if condition
  }//End foreach
  return array($data,$multiDataArr);
}//End function

function getItineraryList($status){
  global $itinerary_table, $list_country_table, $list_region_table;
  $data = dbQuery("
    SELECT 
    itt.id,itt.it_number, itt.it_name,itt.it_desc, itt.day_range,itt.status,
    con.country_name AS country, reg.region_name AS region
    FROM $itinerary_table AS itt
    INNER JOIN $list_country_table AS con ON itt.country_ref_id = con.id
    INNER JOIN $list_region_table AS reg ON itt.region_ref_id = reg.id
    WHERE itt.status = '$status' ORDER by itt.id
  ");
  $data['data'] = array_reverse($data['data']);
  return $data;
}//End function


?>