const eventDetails = {

name:"Music Fest",
date:"10 June",
location:"Chennai"

};

const {
name,
date,
location
} = eventDetails;

console.log(name);
console.log(date);
console.log(location);

function displayEvent(
eventName = "Default Event"
){

console.log(eventName);

}

displayEvent();

let events = [

"Music",
"Sports"

];

let copiedEvents = [

...events

];

console.log(copiedEvents);