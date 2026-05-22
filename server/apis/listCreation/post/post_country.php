<?php
if (!isset($_POST)) {die();}
checkExistsDataInDB($list_country_table, array(array('country_name', trim($_POST['country_name']))), 'Country already exists.', 'Info', $_POST['id']);
$res = dbQuery('post', $_POST, $list_country_table);
$res['successNotify'] = true;
$res['successNotifyType'] = 'notify';
if (@$_POST['id']) {
    $res['successMsg'] = "Country has been updated successfully";
} else {
    $res['successMsg'] = "Country has been added successfully";
} //End if condition

echo json_encode($res);
