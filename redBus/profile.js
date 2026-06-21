const bookings =
JSON.parse(localStorage.getItem("bookings")) || [];

const sections = document.querySelectorAll(".content-section");

function showSection(sectionId){

    sections.forEach(section => {
        section.classList.add("d-none");
    });

    document
    .getElementById(sectionId)
    .classList.remove("d-none");
}

document.getElementById("tripBtn")
?.addEventListener("click", function(e){
    e.preventDefault();
    showSection("tripsSection");
});

document.getElementById("cardBtn")
?.addEventListener("click", function(e){
    e.preventDefault();
    showSection("cardsSection");
});

document.getElementById("profileBtn")
?.addEventListener("click", function(e){
    e.preventDefault();
    showSection("profileSection");
});

document.getElementById("walletBtn")
?.addEventListener("click", function(e){
    e.preventDefault();
    showSection("walletSection");
});

/* Save Profile */

const saveBtn =
document.getElementById("saveProfile");

if(saveBtn){

    saveBtn.addEventListener("click", function(){

        localStorage.setItem(
            "userName",
            document.getElementById("name").value
        );

        localStorage.setItem(
            "userEmail",
            document.getElementById("email").value
        );

        alert("Profile Updated Successfully");

    });

}

const nameInput =
document.getElementById("name");

const emailInput =
document.getElementById("email");

if(nameInput){
    nameInput.value =
    localStorage.getItem("userName") || "";
}

if(emailInput){
    emailInput.value =
    localStorage.getItem("userEmail") || "";
}

/* Trips Section */

let tripHTML = "";

if(bookings.length > 0){

    bookings.forEach(booking => {

        tripHTML += `

        <div class="booking-card">

            <h4>${booking.operator || "Bus Booking"}</h4>

            <p><strong>Route:</strong>
            ${booking.from || "N/A"} → ${booking.to || "N/A"}</p>

            <p><strong>Date:</strong>
            ${booking.date || "N/A"}</p>

            <p><strong>Departure:</strong>
            ${booking.departure || "N/A"}</p>

            <p><strong>Arrival:</strong>
            ${booking.arrival || "N/A"}</p>

            <p><strong>Price:</strong>
            ₹${booking.price || 0}</p>

            <p><strong>Status:</strong>
            ${booking.status || "Confirmed"}</p>

        </div>

        `;

    });

}else{

    tripHTML = `

    <div class="trip-card">

        <i class="bi bi-bus-front fs-1 text-danger"></i>

        <h4>No Trips Yet</h4>

        <p>
            Your upcoming bus, train and hotel bookings will appear here.
        </p>

        <a href="index.html"
        class="btn btn-danger">
            Book Now
        </a>

    </div>

    `;
}

const tripList =
document.getElementById("tripList");

if(tripList){
    tripList.innerHTML = tripHTML;
}