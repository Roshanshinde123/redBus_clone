const buses = [

{
id:1,
name:"Shivneri Travels",
type:"AC Sleeper",
departure:"08:00 PM",
arrival:"06:00 AM",
duration:"10h",
seats:12,
rating:"4.5",
price:899
},

{
id:2,
name:"VRL Travels",
type:"Volvo Multi Axle",
departure:"09:30 PM",
arrival:"07:00 AM",
duration:"9h 30m",
seats:18,
rating:"4.3",
price:1099
},

{
id:3,
name:"SRS Travels",
type:"AC Seater",
departure:"10:00 PM",
arrival:"08:00 AM",
duration:"10h",
seats:8,
rating:"4.1",
price:799
}

];

const container =
document.getElementById(
"busContainer"
);

buses.forEach(bus=>{

container.innerHTML += `

<div class="bus-card">

<div class="bus-header">

<div>

<div class="bus-name">
${bus.name}
</div>

<div>
${bus.type}
</div>

</div>

<div class="rating">
⭐ ${bus.rating}
</div>

</div>

<div class="bus-details">

<div class="time">

<h4>${bus.departure}</h4>

<p>Departure</p>

</div>

<div class="time">

<h4>${bus.duration}</h4>

<p>Duration</p>

</div>

<div class="time">

<h4>${bus.arrival}</h4>

<p>Arrival</p>

</div>

<div>

<p>
${bus.seats}
 Seats Available
</p>

</div>

<div class="price">

₹${bus.price}

</div>

</div>

<div class="action-box">

<button
class="seat-btn"
onclick="viewSeats(${bus.id})">

View Seats

</button>

<button
class="book-btn"
onclick="bookBus(${bus.id})">

Book Now

</button>

</div>

</div>

`;

});

function viewSeats(id){

localStorage.setItem(
"selectedBus",
id
);

window.location.href =
"seat-selection.html";

}

function bookBus(id){

const bus =
buses.find(
b=>b.id===id
);

let bookings =
JSON.parse(
localStorage.getItem(
"bookings"
)
) || [];

bookings.push({

type:"Bus",

from:
localStorage.getItem(
"fromCity"
),

to:
localStorage.getItem(
"toCity"
),

date:
localStorage.getItem(
"journeyDate"
),

operator:
bus.name,

departure:
bus.departure,

arrival:
bus.arrival,

price:
bus.price,

status:
"Confirmed"

});

localStorage.setItem(
"bookings",
JSON.stringify(bookings)
);

alert(
"Bus Booked Successfully"
);

}