const dateInput =
document.getElementById("journeyDate");

if(dateInput){

    const today = new Date();

    dateInput.valueAsDate = today;

}

document.getElementById("todayBtn")
?.addEventListener("click", () => {

    dateInput.valueAsDate = new Date();

});

document.getElementById("tomorrowBtn")
?.addEventListener("click", () => {

    let tomorrow = new Date();

    tomorrow.setDate(
        tomorrow.getDate()+1
    );

    dateInput.valueAsDate = tomorrow;

});

document.getElementById("searchBus")
.addEventListener("click", () => {

    let from =
    document.getElementById("from").value;

    let to =
    document.getElementById("to").value;

    let date =
    document.getElementById("journeyDate").value;

    if(
        from==="" ||
        to==="" ||
        date===""
    ){
        alert(
          "Please fill all fields"
        );
        return;
    }

  localStorage.setItem(
    "fromCity",
    from
);

localStorage.setItem(
    "toCity",
    to
);

localStorage.setItem(
    "journeyDate",
    date
);

window.location.href =
"buses.html";

});
document.getElementById("searchTrain")
?.addEventListener("click", function(){

    let from =
    document.getElementById("fromStation").value;

    let to =
    document.getElementById("toStation").value;

    let date =
    document.getElementById("trainDate").value;

    if(from==="" || to==="" || date===""){
        alert("Please fill all fields");
        return;
    }

    const booking = {
    type: "Train",
    from: from,
    to: to,
    date: date
};

let bookings =
JSON.parse(localStorage.getItem("bookings"))
|| [];

bookings.push(booking);

localStorage.setItem(
    "bookings",
    JSON.stringify(bookings)
);

alert("Train Booked Successfully!");
});