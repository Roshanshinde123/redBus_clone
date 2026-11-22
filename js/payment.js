$(document).ready(function() {
  const busDataStr = sessionStorage.getItem('selectedBus');
  const fareDataStr = sessionStorage.getItem('bookingFareDetails');
  const passengerDataStr = localStorage.getItem('passengerDetails');

  if (!busDataStr || !fareDataStr || !passengerDataStr) {
    window.location.href = 'buses.html';
    return;
  }

  const busData = JSON.parse(busDataStr);
  const fareData = JSON.parse(fareDataStr);
  const passengerData = JSON.parse(passengerDataStr);

  $('#selectedSeatsList').text(fareData.selectedSeats.join(', '));
  $('#baseFareDisplay').text(`Rs ${fareData.baseFare}`);
  $('#convenienceDisplay').text(`Rs ${fareData.convenience}`);
  $('#gstDisplay').text(`Rs ${fareData.gst}`);
  $('#totalFareDisplay').text(`Rs ${fareData.total}`);

  $('.needs-validation').on('submit', function(e) {
    e.preventDefault();
    const form = this;

    if (form.checkValidity() === false) {
      e.stopPropagation();
      $(form).addClass('was-validated');
      return;
    }

    processPayment();
  });

  function processPayment() {
    $('#animationOverlay').css('display', 'flex');
    $('#paymentSpinner').show();
    $('#successBox').hide();

    setTimeout(function() {
      $('#paymentSpinner').hide();
      $('#successBox').fadeIn();

      const newBooking = {
        id: "TXN" + Date.now(),
        operator: busData.operator,
        route: `${busData.from} to ${busData.to}`,
        date: busData.date,
        passengerName: passengerData.name,
        passengerPhone: passengerData.mobile,
        seats: fareData.selectedSeats,
        fare: fareData.total,
        paymentStatus: "Paid",
        bookingStatus: "Confirmed"
      };

      let currentBookings = localStorage.getItem('bookings');
      if (currentBookings) {
        currentBookings = JSON.parse(currentBookings);
      } else {
        currentBookings = [];
      }

      currentBookings.push(newBooking);
      localStorage.setItem('bookings', JSON.stringify(currentBookings));

      sessionStorage.removeItem('selectedBus');
      sessionStorage.removeItem('bookingFareDetails');

      setTimeout(function() {
        window.location.href = 'bookings.html';
      }, 1500);

    }, 2000);
  }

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
