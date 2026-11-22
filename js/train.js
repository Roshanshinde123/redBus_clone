$(document).ready(function() {
  const today = new Date().toISOString().split('T')[0];
  $('#trainDate').val(today);
  $('#trainDate').attr('min', today);

  $('#swapStations').on('click', function() {
    const fromVal = $('#trainFrom').val();
    const toVal = $('#trainTo').val();
    $('#trainFrom').val(toVal);
    $('#trainTo').val(fromVal);
  });

  $('#trainSearchForm').on('submit', function(e) {
    e.preventDefault();
    const from = $('#trainFrom').val();
    const to = $('#trainTo').val();
    const date = $('#trainDate').val();
    const freeCancellation = $('#freeCancellation').is(':checked');
    alert(`Searching trains from ${from} to ${to} for date ${date}. Free Cancellation: ${freeCancellation ? 'Yes' : 'No'}.`);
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
