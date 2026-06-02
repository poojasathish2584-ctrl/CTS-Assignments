function sendData(){

document
.getElementById("result")
.innerHTML =
"Sending...";

setTimeout(() => {

fetch(
"https://jsonplaceholder.typicode.com/posts",

{
method:"POST",

headers:{
"Content-Type":
"application/json"
},

body:JSON.stringify({

name:"Pooja",
event:"Music Fest"

})

})

.then(response =>
response.json())

.then(data => {

document
.getElementById("result")
.innerHTML =
"Registration Successful";

})

.catch(error => {

document
.getElementById("result")
.innerHTML =
"Registration Failed";

});

},2000);

}