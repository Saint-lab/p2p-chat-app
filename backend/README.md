AppMax API Endpoints and Parameters
##############################

Register User | POST Request to http://localhost/appmax/api/register
	Parameter{name, email, password, confirmed}

User Login | POST Request to http://localhost/appmax/api/login
	Parameter{email, password}

Forgot Password | POST Request to http://localhost/appmax/api/reset	
	Parameter{email}

get Password reset token | GET Request to http://localhost/appmax/api/password/reset/{token}

Reset Password | POST Request to http://localhost/appmax/api/password/reset

User Profile | GET Request to http://localhost/appmax/api/profile
Update Profile | POST Request to http://localhost/appmax/api/profile
	Parameter{name, email}

change-password | POST Request to http://localhost/appmax/api/change-password
	Parameter{current_password, password, confirmed}

profile-image | GET Request to http://localhost/appmax/api/profile-image
change profile image | POST Request to http://localhost/appmax/api/profile-image	
	Parameter{user_image} 

#Product
Product | Get Request to http://localhost/appmax/api/products
Add Product | POST to  	http://localhost/appmax/api/products
	Parameter {name,price,des,product_image}
Edit product | Get to http://localhost/appmax/api/products/{id}	
update Product | Post to http://localhost/appmax/api/products/{id}
	parameter{name,price,des,product_image}
search product | Get to http://localhost/appmax/api/products/search/{name}
Delete Product | Delete to http://localhost/appmax/api/products/{id}

#SMS
Get Twilio Setting | Get to http://localhost/appmax/api/get-twilio
Save Twilio Setting | Post to http://localhost/appmax/api/twilio-setting
  parameter{twilio_number,twilio_sid,twilio_token}
Get Sms Number | Get to http://localhost/appmax/api/get-numbers
Add Numbers | Post to  http://localhost/appmax/api/save-numbers
	parameter{phone_number}
SEND SMS | Post to http://localhost/appmax/api/send-sms
	parameter{numbers[], body}

#Payment
Get Stripe Keys | Get to http://localhost/appmax/api/get-stripeKey
Add Stripe Keys | Post to http://localhost/appmax/api/save-stripeKey
	parameter{public_key, secret_key}
Pay with Srtipe | Post to http://localhost/appmax/api/paywithstripe
	parameter{amount, stripeToken,description,product_name,currency}
Get Paypal Email | Get to http://localhost/appmax/api/get-paypay
Add Paypal Email | Post to http://localhost/appmax/api/post-paypalEmail
	parameter{paypal_email}
Pay with Paypal | Post to http://localhost/appmax/api/paywithpaypal
 parameter{amount,description,product_name,currency}	

 #AutoResponder
 Integrate with auto | GET to http://localhost/appmax/api/settings/optin/{account}
 Add Getrespond | Post to http://localhost/appmax/api/settings/optin/getresponse
 	parameter{api_key}
 Get Autoespoonder List | Get to http://localhost/appmax/api/optin/list/{account}
 Delete AutoResponder Account | Get to http://localhost/appmax/api/optin/delete/{account}

 #OrderHistory
 Get History | GET to http://localhost/appmax/api/order-history
 delete History | Delete to http://localhost/appmax/api/delete-order-history/{id}

 #AI
 Generate Image | POST to http://localhost/appmax/api/post-ai-image
	parameter{title,style,lightning,artist,medium,mood,resolution,max_results}
Generate Content | POST to http://localhost/appmax/api/post-ai-content
	parameter{search_key_word}


	






