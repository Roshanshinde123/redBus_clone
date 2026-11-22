$(document).ready(function() {
  const today = new Date().toISOString().split('T')[0];
  $('#journeyDate').val(today);
  $('#journeyDate').attr('min', today);

  $('#todayBtn').addClass('active');

  $('#todayBtn').on('click', function() {
    $('#journeyDate').val(today);
    $('.date-shortcut').removeClass('active');
    $(this).addClass('active');
  });

  $('#tomorrowBtn').on('click', function() {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowStr = tomorrow.toISOString().split('T')[0];
    $('#journeyDate').val(tomorrowStr);
    $('.date-shortcut').removeClass('active');
    $(this).addClass('active');
  });

  $('#journeyDate').on('change', function() {
    $('.date-shortcut').removeClass('active');
    if ($(this).val() === today) {
      $('#todayBtn').addClass('active');
    } else {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const tomorrowStr = tomorrow.toISOString().split('T')[0];
      if ($(this).val() === tomorrowStr) {
        $('#tomorrowBtn').addClass('active');
      }
    }
  });

  $('#swapCities').on('click', function() {
    const fromVal = $('#fromCity').val();
    const toVal = $('#toCity').val();
    $('#fromCity').val(toVal);
    $('#toCity').val(fromVal);
  });

  $('.copy-coupon').on('click', function(e) {
    e.preventDefault();
    const code = $(this).data('code');
    const btn = $(this);
    navigator.clipboard.writeText(code).then(function() {
      btn.text('Copied!').removeClass('btn-light').addClass('btn-success text-white');
      setTimeout(function() {
        btn.text('Copy').removeClass('btn-success text-white').addClass('btn-light');
      }, 2000);
    });
  });

  $('.route-card').on('click', function() {
    const from = $(this).data('from');
    const to = $(this).data('to');
    $('#fromCity').val(from);
    $('#toCity').val(to);
    $('html, body').animate({
      scrollTop: $(".search-container").offset().top - 100
    }, 500);
  });

  const carousel = document.getElementById('offersCarousel');
  let scrollAmount = 0;
  function autoScrollOffers() {
    if (carousel) {
      scrollAmount += 1;
      if (scrollAmount >= carousel.scrollWidth - carousel.clientWidth) {
        scrollAmount = 0;
      }
      carousel.scrollLeft = scrollAmount;
    }
  }
  let scrollInterval = setInterval(autoScrollOffers, 30);

  $(carousel).on('mouseenter', function() {
    clearInterval(scrollInterval);
  }).on('mouseleave', function() {
    scrollInterval = setInterval(autoScrollOffers, 30);
  });

  let profile = localStorage.getItem('userProfile');
  if (!profile) {
    profile = JSON.stringify({
      name: 'Roshan Sharma',
      email: 'roshan.sharma@example.com',
      phone: '+91 98765 43210'
    });
    localStorage.setItem('userProfile', profile);
  }

  const profileData = JSON.parse(profile);
  $('#profileName').text(profileData.name);
  $('#profileEmail').text(profileData.email);
  $('#profilePhone').text(profileData.phone);

  $('#logoutBtn').on('click', function(e) {
    e.preventDefault();
    localStorage.removeItem('userProfile');
    localStorage.removeItem('bookings');
    alert('Logged out successfully. Reloading page.');
    window.location.reload();
  });
});
