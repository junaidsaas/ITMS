<?php

	if ($_SERVER['HTTP_HOST'] == 'localhost') {
			#Local Host
			$live_server = false;
			$host = 'localhost';
			$user = 'root';
			$password = '';
			$dbname = 'itms';
			$domainName = 'localhost/myProjects/react/ITMS/ITMS';
			$mainDomain = "http://$domainName";
			$redirectPath = 'http://localhost:3000/#';//for login email verification 
			$DIRECT_ACCESS_PAGE = (@$DIRECT_ACCESS_PAGE ? $DIRECT_ACCESS_PAGE : 'true');
	} else {
			$dbHost = 'innomxhs_';
			// $dbHost = 'horiejzl_';
			$live_server = true;
			$host = 'localhost';
			$user = $dbHost.'paktrip_itms_user';
			$password = 'YR+g3Sn5tv!Z';
			$dbname = $dbHost.'paktrip_itms';
			$domainName = 'paktrips.innotechcloud.online';
			$mainDomain = "https://$domainName";
			$redirectPath = $mainDomain.'/#';//for login email verification
			$DIRECT_ACCESS_PAGE = (@$DIRECT_ACCESS_PAGE ? $DIRECT_ACCESS_PAGE : 'false');
	} //End if condition
	
	$public = $live_server ? '' : '/public';
	$domainPath = $mainDomain.'/server';
	$clientDomainForLink = $mainDomain.$public.'/w';
	$emailImagePath = "https://$domainName";


	if(!isset($_SERVER['HTTP_REFERER']) AND $DIRECT_ACCESS_PAGE != 'true'){
		header($_SERVER['SERVER_PROTOCOL'] . ' 404 Not Found');
		exit;
	}//End if condition  
	
	//Set DSN and PDO instance
	$dsn = "mysql:host=$host;dbname=$dbname;charset=utf8mb4";
	$pdo = new PDO($dsn,$user,$password);
	$pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
	$pdo->setAttribute( PDO::ATTR_ERRMODE, PDO::ERRMODE_SILENT);
	
	//Tables name
	$app_table = "bi_app_config";

	//Tables name
	$users_table = "bi_users";

	// -- User Management Tables
	$users_role_table = 'bi_users_role';
	$users_permission_table = 'bi_users_permission';
	$users_status_table = 'bi_users_status';

	// -- List Tables
	$list_country_table = 'bi_list_country';
	$list_region_table = 'bi_list_region';
	$list_city_table = 'bi_list_city';
	$list_transport_table = 'bi_list_transport';
	$list_transport_model_table = 'bi_list_transport_model';
	$list_transport_fuel_table = 'bi_list_transport_fuel';
	$list_general_bank_table = 'bi_list_general_bank';

	$itinerary_table = 'bi_itinerary';
	$itinerary_days_table = 'bi_itinerary_days_field';

	// -- Others
	$companies_table = 'bi_companies';
	$branches_table = 'bi_companies_branches';

	// -- Chart of Accounts
	$coa_table = 'bi_coa';
	$coa_account_category_table = 'bi_coa_account_category';
	$coa_account_type_table = 'bi_coa_account_type';
	$coa_group_table = 'bi_coa_group';
	$coa_sub_group_table = 'bi_coa_sub_group';

	// -- General Journal
	$gj_table = 'bi_gj';
	$gj_entries_table = 'bi_gj_entries';

	//--Reporting
	$report_column_preset_title_table = 'bi_report_column_preset_title';
	$report_column_preset_data_table = 'bi_report_column_preset_data';

	//--Setting
	// $setting_table = "bi_settings";

	#App Default COA ref id(s) [Ids from "bi_coa" table]
	$cash_ref_id = '1';
	$retain_earning_ref_id = '2';
?>