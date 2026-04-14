<?php
	$addres = "robert@robertrodden.com"; /*Your Email*/
	$subject = $_REQUEST['Subject'];
	$date = date ("l, F jS, Y"); 
	$time = date ("h:i A"); 	
	$Email=$_REQUEST['Email'];

	$msg="
	Name: $_REQUEST[Name]
	Email: $_REQUEST[Email]

	Message sent from robertrodden.com on  $date at $time.\n

	Message:
	$_REQUEST[Message]";

	if ($Email=="") {
		echo "<div class='alert alert-danger'>Please enter your email</div>";
	}
	else{
		mail($addres, $subject, $msg, "From: $_REQUEST[Email]");
		echo "<div class='alert alert-success'>Thank you for your message!</div>";	
	}
	
?>
