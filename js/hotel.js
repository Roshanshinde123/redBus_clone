$(document).ready(function() {
  const today = new Date().toISOString().split('T')[0];
  $('#checkInDate').val(today);
  $('#checkInDate').attr('min', today);

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowStr = tomorrow.toISOString().split('T')[0];
  $('#checkOutDate').val(tomorrowStr);
  $('#checkOutDate').attr('min', tomorrowStr);

  $('#checkInDate').on('change', function() {
    const inDate = new Date($(this).val());
    inDate.setDate(inDate.getDate() + 1);
    const minOutDate = inDate.toISOString().split('T')[0];
    $('#checkOutDate').attr('min', minOutDate);
    if ($('#checkOutDate').val() < minOutDate) {
      $('#checkOutDate').val(minOutDate);
    }
  });

  $('#guestsSelectorTrigger').on('click', function(e) {
    e.stopPropagation();
    $('#guestSelectorPopup').toggle();
  });

  $('#guestSelectorPopup').on('click', function(e) {
    e.stopPropagation();
  });

  $(document).on('click', function() {
    $('#guestSelectorPopup').hide();
  });

  $('.inc-btn').on('click', function() {
    const type = $(this).data('type');
    const span = $(`#${type}Count`);
    let count = parseInt(span.text());
    if (type === 'rooms' && count < 5) count++;
    if (type === 'adults' && count < 10) count++;
    if (type === 'children' && count < 5) count++;
    span.text(count);
    updateGuestsSummary();
  });

  $('.dec-btn').on('click', function() {
    const type = $(this).data('type');
    const span = $(`#${type}Count`);
    let count = parseInt(span.text());
    if (type === 'rooms' && count > 1) count--;
    if (type === 'adults' && count > 1) count--;
    if (type === 'children' && count > 0) count--;
    span.text(count);
    updateGuestsSummary();
  });

  function updateGuestsSummary() {
    const rooms = $('#roomsCount').text();
    const adults = parseInt($('#adultsCount').text());
    const children = parseInt($('#childrenCount').text());
    const totalGuests = adults + children;
    const summaryText = `${rooms} Room${rooms > 1 ? 's' : ''}, ${totalGuests} Guest${totalGuests > 1 ? 's' : ''}`;
    $('#guestsSummary').val(summaryText);
  }

  $('#applyGuests').on('click', function() {
    $('#guestSelectorPopup').hide();
  });

  updateGuestsSummary();

  $('.wishlist-btn').on('click', function() {
    $(this).toggleClass('active');
    const icon = $(this).find('i');
    if (icon.hasClass('bi-heart')) {
      icon.removeClass('bi-heart').addClass('bi-heart-fill');
    } else {
      icon.removeClass('bi-heart-fill').addClass('bi-heart');
    }
  });

  let seconds = 3 * 60 * 60 - 1;
  function updateTimer() {
    let h = Math.floor(seconds / 3600);
    let m = Math.floor((seconds % 3600) / 60);
    let s = seconds % 60;
    h = h < 10 ? '0' + h : h;
    m = m < 10 ? '0' + m : m;
    s = s < 10 ? '0' + s : s;
    $('#countdownTimer').text(`${h}:${m}:${s}`);
    if (seconds > 0) {
      seconds--;
    } else {
      seconds = 3 * 60 * 60 - 1;
    }
  }
  setInterval(updateTimer, 1000);

  $('#hotelSearchForm').on('submit', function(e) {
    e.preventDefault();
    const city = $('#hotelCity').val();
    const checkin = $('#checkInDate').val();
    const checkout = $('#checkOutDate').val();
    const guests = $('#guestsSummary').val();
    alert(`Searching hotels in ${city} from ${checkin} to ${checkout} for ${guests}.`);
  });

  $('.copy-coupon').on('click', function(e) {
    e.preventDefault();
    const code = $(this).data('code');
    const btn = $(this);
    navigator.clipboard.writeText(code).then(function() {
      btn.text('Copied!').removeClass('btn-outline-danger').addClass('btn-success text-white');
      setTimeout(function() {
        btn.text('Copy').removeClass('btn-success text-white').addClass('btn-outline-danger');
      }, 2000);
    });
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
