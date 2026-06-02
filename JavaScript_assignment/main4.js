function addEvent(name){

    console.log("Event Added: " + name);

}

function registerUser(user){

    console.log(user + " Registered");

}

function filterEventsByCategory(events, callback){

    return events.filter(callback);

}

function registrationTracker(){

    let count = 0;

    return function(){

        count++;

        console.log(
        "Total Registrations: " + count
        );

    }

}

let tracker = registrationTracker();

tracker();
tracker();

addEvent("Music Fest");

registerUser("Pooja");

const events = [

{category:"Music"},
{category:"Sports"}

];

let result = filterEventsByCategory(

events,

e => e.category === "Music"

);

console.log(result);