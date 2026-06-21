const seatLayout =
document.getElementById(
"seatLayout"
);

const selectedSeatsText =
document.getElementById(
"selectedSeats"
);

const totalFareText =
document.getElementById(
"totalFare"
);

const selectedSeats = [];

const farePerSeat = 899;

for(let i=1;i<=32;i++){

    const seat =
    document.createElement(
    "button"
    );

    seat.className =
    "seat";

    seat.innerText = i;

    if(
    i===3 ||
    i===7 ||
    i===14 ||
    i===20
    ){

        seat.classList.add(
        "booked"
        );

    }

    seat.addEventListener(
    "click",
    ()=>{

        seat.classList.toggle(
        "selected"
        );

        const number =
        seat.innerText;

        if(
        selectedSeats.includes(
        number
        )
        ){

            selectedSeats.splice(
            selectedSeats.indexOf(
            number
            ),
            1
            );

        }else{

            selectedSeats.push(
            number
            );

        }

        updateSummary();

    });

    seatLayout.appendChild(
    seat
    );

}

function updateSummary(){

    selectedSeatsText.innerText =

    selectedSeats.length ?

    selectedSeats.join(", ")

    :

    "None";

    totalFareText.innerText =

    "₹" +

    (
    selectedSeats.length
    *

    farePerSeat
    );

}
document
.getElementById(
"confirmBooking"
)
.addEventListener(
"click",
()=>{

if(
selectedSeats.length===0
){

alert(
"Please select seat"
);

return;

}

let bookings =

JSON.parse(
localStorage.getItem(
"bookings"
)
)

|| [];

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
"Shivneri Travels",

seats:
selectedSeats,

fare:
selectedSeats.length
*
farePerSeat,

status:
"Confirmed"

});

localStorage.setItem(

"bookings",

JSON.stringify(
bookings
)

);

window.location.href =
"payment.html";

});