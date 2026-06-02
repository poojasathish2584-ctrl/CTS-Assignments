const eventName = "Music Fest";
const eventDate = "10-06-2026";

let seats = 50;

seats--;

document.getElementById("output").innerHTML =
`${eventName} on ${eventDate}<br>Available Seats: ${seats}`;