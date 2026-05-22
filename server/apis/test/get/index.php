<?php
  
  include "../apis/usersManagement/post/email_templates/addNewUserTemplate.php";//$newUserEmailContent
  $receiver = array('name' =>  'Kashif Fazal', 'email' => 'kashiffazalfullstack@gmail.com');
  $res = emailPHPMailer($emailSenderArr,array($receiver),$newUserEmailContent,$SMTPCred,false,array(),$emailBCCArr);
  print_rp($res);

?>