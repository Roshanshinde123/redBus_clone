$(document).ready(function() {
  let bookings = localStorage.getItem('bookings');
  if (bookings) {
    bookings = JSON.parse(bookings);
  } else {
    bookings = [];
  }

  function renderBookings() {
    const container = $('#bookingsListContainer');
    container.empty();

    if (bookings.length === 0) {
      container.html(`
        <div class="text-center py-5 bg-white rounded-3 shadow-sm card-custom">
          <i class="bi bi-calendar-x text-secondary display-3 mb-3"></i>
          <h4 class="fw-bold">No Bookings Found</h4>
          <p class="text-secondary">You haven't booked any bus tickets yet.</p>
          <a href="index.html" class="btn btn-primary-red mt-3">Book Bus Ticket Now</a>
        </div>
      `);
      return;
    }

    bookings.forEach(function(booking, index) {
      const isCancelled = booking.bookingStatus === "Cancelled";
      const cardClass = isCancelled ? "cancelled" : "";
      const badgeClass = isCancelled ? "bg-danger" : "bg-success";
      const cancelBtnHtml = isCancelled 
        ? `<button class="btn btn-outline-danger btn-sm" disabled>Cancelled</button>`
        : `<button class="btn btn-outline-danger btn-sm cancel-booking-btn" data-index="${index}">Cancel Booking</button>`;

      const cardHtml = `
        <div class="booking-card ${cardClass}">
          <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
            <div>
              <span class="text-secondary small">Ticket ID:</span>
              <strong class="text-dark">${booking.id}</strong>
            </div>
            <span class="badge ${badgeClass}">${booking.bookingStatus}</span>
          </div>

          <div class="row g-3">
            <div class="col-md-4">
              <h5 class="fw-bold text-danger mb-1">${booking.operator}</h5>
              <p class="text-dark fw-bold mb-0">${booking.route}</p>
              <p class="text-secondary small mb-0">Journey Date: ${booking.date}</p>
            </div>
            <div class="col-md-4">
              <span class="text-secondary small d-block">Passenger Details:</span>
              <strong class="text-dark">${booking.passengerName}</strong>
              <p class="text-secondary small mb-0">Mobile: ${booking.passengerPhone}</p>
            </div>
            <div class="col-md-2">
              <span class="text-secondary small d-block">Seats Booked:</span>
              <strong class="text-dark">${booking.seats.join(', ')}</strong>
            </div>
            <div class="col-md-2 text-md-end">
              <span class="text-secondary small d-block">Total Paid:</span>
              <h5 class="fw-bold text-dark mb-0">Rs ${booking.fare}</h5>
              <span class="badge bg-light text-success border mt-1">${booking.paymentStatus}</span>
            </div>
          </div>

          <hr class="my-3">

          <div class="d-flex justify-content-end gap-2">
            <button class="btn btn-outline-secondary btn-sm download-ticket-btn" data-index="${index}">Download Ticket</button>
            ${cancelBtnHtml}
          </div>
        </div>
      `;
      container.append(cardHtml);
    });
  }

  $(document).on('click', '.cancel-booking-btn', function() {
    const index = $(this).data('index');
    if (confirm("Are you sure you want to cancel this booking?")) {
      bookings[index].bookingStatus = "Cancelled";
      bookings[index].paymentStatus = "Refunded";
      localStorage.setItem('bookings', JSON.stringify(bookings));
      renderBookings();
    }
  });

  $(document).on('click', '.download-ticket-btn', function() {
    const index = $(this).data('index');
    const booking = bookings[index];

    $('#ticketOperator').text(booking.operator);
    $('#ticketStatus').text(booking.bookingStatus);
    $('#ticketId').text(booking.id);
    $('#ticketDate').text(booking.date);
    $('#ticketRoute').text(booking.route);
    $('#ticketPassenger').text(booking.passengerName);
    $('#ticketSeats').text(booking.seats.join(', '));
    $('#ticketFare').text(`Rs ${booking.fare}`);

    const modal = new bootstrap.Modal(document.getElementById('ticketModal'));
    modal.show();
  });

  $('#printTicketBtn').on('click', function() {
    window.print();
  });

  renderBookings();

  const profile = localStorage.getItem('userProfile');
  if (profile) {
    const profileData = JSON.parse(profile);
    $('#profileName').text(profileData.name);
    $('#profileEmail').text(profileData.email);
    $('#profilePhone').text(profileData.phone);
  }

  $('#logoutBtn').on('click', function(e) {
    e.preventDefault();
    localStorage.removeItem('userProfile');
    localStorage.removeItem('bookings');
    alert('Logged out successfully. Reloading page.');
    window.location.reload();
  });
});
