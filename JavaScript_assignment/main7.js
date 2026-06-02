const container =
document.querySelector("#eventContainer");

let card =
document.createElement("div");

card.innerHTML =
"<h3>Music Fest</h3>";

container.appendChild(card);

function register(){

card.innerHTML =
"<h3>Registered Successfully</h3>";

}