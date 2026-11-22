$(document).ready(function() {
  const busDataStr = sessionStorage.getItem('selectedBus');
  if (!busDataStr) {
    window.location.href = 'buses.html';
    return;
  }

  const busData = JSON.parse(busDataStr);
  $('#summaryOperator').text(busData.operator);
  $('#summaryRoute').text(`${busData.from} to ${busData.to}`);
  $('#summaryDate').text(busData.date);

  const pricePerSeat = busData.price;
  let selectedSeats = [];

  const seatsGrid = $('#seatsGrid');
  seatsGrid.empty();

  for (let i = 1; i <= 32; i++) {
    let seatType = "available";
    if (i >= 25) {
      seatType = "booked";
    } else if (i >= 21) {
      seatType = "ladies";
    }

    let seatClass = "";
    if (seatType === "booked") {
      seatClass = "booked";
    } else if (seatType === "ladies") {
      seatClass = "ladies";
    }

    const seatHtml = `<div class="seat-element ${seatClass}" data-seat="${i}">${i}</div>`;
    seatsGrid.append(seatHtml);
  }

  $(document).on('click', '.seat-element:not(.booked)', function() {
    const seatNum = $(this).data('seat');
    const isSelected = $(this).hasClass('selected');

    if (isSelected) {
      $(this).removeClass('selected');
      selectedSeats = selectedSeats.filter(s => s !== seatNum);
    } else {
      $(this).addClass('selected');
      selectedSeats.push(seatNum);
    }

    updateSummary();
  });

  function updateSummary() {
    if (selectedSeats.length === 0) {
      $('#selectedSeatsList').text("None");
      $('#baseFareDisplay').text("Rs 0");
      $('#convenienceDisplay').text("Rs 0");
      $('#gstDisplay').text("Rs 0");
      $('#totalFareDisplay').text("Rs 0");
      $('#proceedToDetailsBtn').prop('disabled', true);
      return;
    }

    selectedSeats.sort((a, b) => a - b);
    $('#selectedSeatsList').text(selectedSeats.join(', '));

    const baseFare = selectedSeats.length * pricePerSeat;
    const convenience = 30;
    const gst = Math.round(baseFare * 0.05);
    const total = baseFare + convenience + gst;

    $('#baseFareDisplay').text(`Rs ${baseFare}`);
    $('#convenienceDisplay').text(`Rs ${convenience}`);
    $('#gstDisplay').text(`Rs ${gst}`);
    $('#totalFareDisplay').text(`Rs ${total}`);
    $('#proceedToDetailsBtn').prop('disabled', false);
  }

  $('#proceedToDetailsBtn').on('click', function() {
    if (selectedSeats.length === 0) return;

    const baseFare = selectedSeats.length * pricePerSeat;
    const convenience = 30;
    const gst = Math.round(baseFare * 0.05);
    const total = baseFare + convenience + gst;

    const fareDetails = {
      selectedSeats: selectedSeats,
      baseFare: baseFare,
      convenience: convenience,
      gst: gst,
      total: total
    };

    sessionStorage.setItem('bookingFareDetails', JSON.stringify(fareDetails));
    window.location.href = 'passenger-details.html';
  });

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
