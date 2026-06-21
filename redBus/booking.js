const bookings =
JSON.parse(
localStorage.getItem("bookings")
) || [];
const bookingList =
document.getElementById("bookingList");

if(bookings.length === 0){

    bookingList.innerHTML = `

    <div class="no-bookings">

        <h3>No Bookings Yet</h3>

        <p>
            Your bus, train and hotel bookings
            will appear here.
        </p>

    </div>

    `;

}else{

    bookings.forEach((booking,index)=>{

        const card =
        document.createElement("div");

        card.className =
        "booking-card";

        let details = "";

        if(booking.type === "Bus"){

            details = `

            <div class="booking-details">

                <div>
                    <p class="booking-label">
                        From
                    </p>

                    <p class="booking-value">
                        ${booking.from}
                    </p>
                </div>

                <div>
                    <p class="booking-label">
                        To
                    </p>

                    <p class="booking-value">
                        ${booking.to}
                    </p>
                </div>

                <div>
                    <p class="booking-label">
                        Journey Date
                    </p>

                    <p class="booking-value">
                        ${booking.date}
                    </p>
                </div>

            </div>

            `;
        }

        else if(booking.type === "Train"){

            details = `

            <div class="booking-details">

                <div>
                    <p class="booking-label">
                        From
                    </p>

                    <p class="booking-value">
                        ${booking.from}
                    </p>
                </div>

                <div>
                    <p class="booking-label">
                        To
                    </p>

                    <p class="booking-value">
                        ${booking.to}
                    </p>
                </div>

                <div>
                    <p class="booking-label">
                        Journey Date
                    </p>

                    <p class="booking-value">
                        ${booking.date}
                    </p>
                </div>

            </div>

            `;
        }

        else if(booking.type === "Hotel"){

            details = `

            <div class="booking-details">

                <div>
                    <p class="booking-label">
                        City
                    </p>

                    <p class="booking-value">
                        ${booking.city}
                    </p>
                </div>

                <div>
                    <p class="booking-label">
                        Check In
                    </p>

                    <p class="booking-value">
                        ${booking.checkin}
                    </p>
                </div>

                <div>
                    <p class="booking-label">
                        Check Out
                    </p>

                    <p class="booking-value">
                        ${booking.checkout}
                    </p>
                </div>

            </div>

            `;
        }

        card.innerHTML = `

        <div class="booking-type">

            ${booking.type}

        </div>

        ${details}

        <button
        class="cancel-btn"
        onclick="deleteBooking(${index})">

            Cancel Booking

        </button>

        `;

        bookingList.appendChild(card);

    });

}

function deleteBooking(index){

    let bookings =
    JSON.parse(
    localStorage.getItem("bookings")
    ) || [];

    bookings.splice(index,1);

    localStorage.setItem(
        "bookings",
        JSON.stringify(bookings)
    );

    location.reload();

}