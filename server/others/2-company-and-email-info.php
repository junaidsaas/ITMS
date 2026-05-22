<?php

  $companyName = "Innotech Cloud";
  $companyAddress = "";
	$companyWebSiteName = "";
	$companyWebSiteName = "innotechcloud.com";
  $companyWebSiteLink = "https://$companyWebSiteName/";
  
	$productName = "ITMS";
	$productLink = "https://$companyWebSiteName/itms/";
	#Email sender
	$emailSenderArr = array('email' => 'inquiry@innotechcloud.com','name' => $productName);
	$emailBCCArr = array('email' => 'kashiffazal99@gmail.com','name' => $productName);
	$SMTPCred = array(
		'host' => 'paktrips.pk',
		'username' => 'admin@paktrips.pk',
		'password' => 'hFiWq9M3H7i4',
		// 'port' => '465',
		// 'SMTPSecure' => 'ssl'
		'port' => 587,
    'SMTPSecure' => 'tls'
	);

?>