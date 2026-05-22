<?php
 
  $newUserEmailContent = array(
    'subject' => 'Your Login Credentials for '.$productName.' account.',
    'body' => '
      <div style="border:1px solid #b3b3b3;border-radius:5px;">

        <div style="
          text-align:center;
          background-color: #ffdec6a6;
          background-position: 100% center;
          background-size: cover;
          background-image: url('.$emailImagePath.'/home-bg.png);
        ">
          <div style="background:#ffffffde;padding: 20px;">
            <img src="'.$emailImagePath.'/img/product-logopsd-h.png" width="120px">
            <h3>New User</h3>
          </div>
        </div>

        <div style="padding:20px;">
          <p>Dear '.$fullName.'</p>
          <p>Our Team has created your account in '.$productName.' on '.date('d/m/Y',strtotime($server_date)).'</p>
          <p>Kindly use the following details to access your account</p>
          <p>Username: '.$_POST['username'].'<br/>Password: '.$_POST['password'].'</p>
          <p>Visit <a href="'.$mainDomain.'">'.$mainDomain.'</a> for login to your account</p>
          <p>Best of luck for your work!</p>
          <p>Thank You</p>
        </div>
        
      </div>
    ',
    'plaintext' => 'Dear '.$fullName.'
      Our Team has created your account in '.$productName.' on '.date('d/m/YYY',strtotime($server_date)).'
      Kindly use the following details to access your account
      Username: '.$_POST['username'].'Password: '.$_POST['password'].'
      Visit '.$mainDomain.' for login to your account
      Best of luck for your work!
      Thank You'
  );

?>