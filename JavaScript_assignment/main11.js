document
.getElementById("regForm")

.addEventListener("submit",

function(event){

event.preventDefault();

let name =
this.elements["name"].value;

let email =
this.elements["email"].value;

let valid = true;

if(name === ""){

document
.getElementById("nameError")
.innerHTML =
"Name Required";

valid = false;

}

if(email === ""){

document
.getElementById("emailError")
.innerHTML =
"Email Required";

valid = false;

}

if(valid){

alert(
"Registration Successful"
);

}

});