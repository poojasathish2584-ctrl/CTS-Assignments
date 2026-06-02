let events = [
    "Music Event",
    "Sports Event"
];

events.push("Workshop on Baking");

console.log("All Events:");
console.log(events);

let musicEvents =
events.filter(event =>
event.includes("Music"));

console.log("Music Events:");
console.log(musicEvents);

let cards =
events.map(event =>
"Event Card: " + event);

console.log(cards);