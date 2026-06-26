// Contact Form Validation

const form = document.getElementById("contactForm");

if(form){

form.addEventListener("submit",function(event){

event.preventDefault();

let name=document.getElementById("name").value.trim();

let email=document.getElementById("email").value.trim();

let phone=document.getElementById("phone").value.trim();

let message=document.getElementById("message").value.trim();

if(name==""||email==""||phone==""||message==""){

alert("Please fill in all fields.");

return;

}

alert("Thank you! Your message has been sent.");

form.reset();

});

}
// Login Page

const loginForm = document.getElementById("loginForm");

if(loginForm){

const showPassword = document.getElementById("showPassword");

const password = document.getElementById("password");

showPassword.addEventListener("click",function(){

if(password.type==="password"){

password.type="text";
showPassword.innerText="Hide Password";

}else{

password.type="password";
showPassword.innerText="Show Password";

}

});

loginForm.addEventListener("submit",function(e){

e.preventDefault();

const username=document.getElementById("username").value.trim();
const pass=password.value.trim();

if(username===""||pass===""){

alert("Please enter username and password.");
return;

}

alert("Login Successful!");

});

}
// Shopping Cart

function calculateCart(){

let qty1=parseInt(document.getElementById("qty1").value);

let qty2=parseInt(document.getElementById("qty2").value);

let total1=qty1*450;

let total2=qty2*550;

document.getElementById("total1").innerHTML=total1;

document.getElementById("total2").innerHTML=total2;

document.getElementById("grandTotal").innerHTML="Grand Total : Rs."+(total1+total2);

}
// Dark Mode

const darkBtn = document.getElementById("darkModeBtn");

if(darkBtn){

darkBtn.addEventListener("click",function(){

document.body.classList.toggle("dark-mode");

});

}