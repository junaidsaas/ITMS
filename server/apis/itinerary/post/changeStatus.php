<?php
  $id = $_GET['id'];
  $cStatus = $_GET['currentStatus'];
  $status = ($cStatus === 'active') ? 'inactive' : 'active';

  $post = array('status' => $status, 'id' => $id);
  $res = dbQuery('post',$post,$itinerary_table);

  $res['successNotify'] = true;
  $res['successNotifyType'] = 'notify';
  $res['successMsg'] = "Status has been changed.";
  $res['currentStatus'] = $status;

  echo json_encode($res);
?>