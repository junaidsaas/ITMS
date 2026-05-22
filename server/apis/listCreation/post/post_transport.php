<?php
if (!isset($_POST)) {die();}
checkExistsDataInDB($list_transport_table, array(array('transport_name', trim($_POST['transport_name']))), 'Transport already exists.', 'Info', $_POST['id']);
$res = dbQuery('post', $_POST, $list_transport_table);
$res['successNotify'] = true;
$res['successNotifyType'] = 'notify';
if (@$_POST['id']) {
    $res['successMsg'] = "Transport has been updated successfully";
} else {
    $res['successMsg'] = "Transport has been added successfully";
} //End if condition

echo json_encode($res);
