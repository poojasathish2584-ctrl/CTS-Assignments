const eventList = [
    {name:"Music Fest", seats:20},
    {name:"Sports Day", seats:0},
    {name:"Food Fair", seats:10}
];

eventList.forEach(event => {

    if(event.seats > 0){

        let li = document.createElement("li");
        li.innerHTML = event.name;

        document
        .getElementById("events")
        .appendChild(li);
    }

});

try{

    let seats = 10;

    if(seats <= 0){
        throw "No Seats Available";
    }

    console.log("Registration Successful");

}
catch(error){

    console.log(error);

}