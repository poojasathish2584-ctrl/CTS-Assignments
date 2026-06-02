fetch("https://jsonplaceholder.typicode.com/posts/1")

.then(response => response.json())

.then(data => {

document.getElementById("loading")
.innerHTML = data.title;

})

.catch(error => {

console.log(error);

});

async function loadData(){

try{

let response =
await fetch(
"https://jsonplaceholder.typicode.com/posts/2"
);

let data =
await response.json();

console.log(data);

}

catch(error){

console.log(error);

}

}

loadData();