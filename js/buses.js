$(document).ready(function() {
  const urlParams = new URLSearchParams(window.location.search);
  const fromCity = urlParams.get('from') || 'Mumbai';
  const toCity = urlParams.get('to') || 'Pune';
  const journeyDate = urlParams.get('date') || new Date().toISOString().split('T')[0];

  $('#routeTitle').html(`${fromCity} <i class="bi bi-arrow-right mx-2"></i> ${toCity}`);
  $('#journeyDateDisplay').text(journeyDate);

  const mockBuses = [
    {
      id: 1,
      operator: "Neeta Tours & Travels",
      type: "AC Sleeper",
      isAC: true,
      isSleeper: true,
      departure: "06:30",
      arrival: "10:00",
      duration: "3h 30m",
      rating: 4.5,
      seats: 12,
      price: 750
    },
    {
      id: 2,
      operator: "MSRTC Shivneri",
      type: "AC Seater",
      isAC: true,
      isSleeper: false,
      departure: "08:00",
      arrival: "11:30",
      duration: "3h 30m",
      rating: 4.6,
      seats: 19,
      price: 550
    },
    {
      id: 3,
      operator: "Prasanna Purple Travels",
      type: "AC Sleeper",
      isAC: true,
      isSleeper: true,
      departure: "20:00",
      arrival: "23:45",
      duration: "3h 45m",
      rating: 4.2,
      seats: 8,
      price: 800
    },
    {
      id: 4,
      operator: "National Travels",
      type: "Non-AC Seater",
      isAC: false,
      isSleeper: false,
      departure: "11:00",
      arrival: "15:00",
      duration: "4h 00m",
      rating: 3.5,
      seats: 24,
      price: 350
    },
    {
      id: 5,
      operator: "MSRTC Shivshahi",
      type: "AC Seater",
      isAC: true,
      isSleeper: false,
      departure: "17:30",
      arrival: "21:00",
      duration: "3h 30m",
      rating: 4.1,
      seats: 15,
      price: 480
    },
    {
      id: 6,
      operator: "VRL Travels",
      type: "AC Sleeper",
      isAC: true,
      isSleeper: true,
      departure: "22:15",
      arrival: "01:45",
      duration: "3h 30m",
      rating: 4.4,
      seats: 6,
      price: 900
    },
    {
      id: 7,
      operator: "Gujarat Travels",
      type: "Non-AC Sleeper",
      isAC: false,
      isSleeper: true,
      departure: "15:30",
      arrival: "19:30",
      duration: "4h 00m",
      rating: 3.9,
      seats: 11,
      price: 420
    },
    {
      id: 8,
      operator: "KSRTC Swift",
      type: "AC Sleeper",
      isAC: true,
      isSleeper: true,
      departure: "05:45",
      arrival: "09:30",
      duration: "3h 45m",
      rating: 4.3,
      seats: 14,
      price: 680
    }
  ];

  function parseTime(timeStr) {
    const parts = timeStr.split(":");
    return parseInt(parts[0]) * 60 + parseInt(parts[1]);
  }

  function renderBuses(buses) {
    const container = $('#busListContainer');
    container.empty();

    if (buses.length === 0) {
      container.html(`
        <div class="text-center py-5 bg-white rounded-3 shadow-sm">
          <i class="bi bi-exclamation-circle text-danger display-3 mb-3"></i>
          <h4 class="fw-bold">No Buses Found</h4>
          <p class="text-secondary">Try adjusting your filters to view available options.</p>
        </div>
      `);
      $('#busCountDisplay').text("0 Buses Found");
      return;
    }

    $('#busCountDisplay').text(`${buses.length} Bus${buses.length > 1 ? 'es' : ''} Found`);

    buses.forEach(function(bus) {
      const isAC = bus.isAC ? "AC" : "Non-AC";
      const styleClass = bus.rating >= 4.0 ? "" : "rating-orange";
      const cardHtml = `
        <div class="bus-card">
          <div class="row align-items-center g-3">
            <div class="col-md-3">
              <h5 class="fw-bold text-dark mb-1">${bus.operator}</h5>
              <span class="badge bg-light text-secondary border">${bus.type}</span>
            </div>
            <div class="col-md-3">
              <div class="d-flex align-items-center gap-3">
                <div>
                  <div class="bus-time">${bus.departure}</div>
                  <div class="bus-location">${fromCity}</div>
                </div>
                <div class="duration-line">
                  <span>${bus.duration}</span>
                </div>
                <div>
                  <div class="bus-time">${bus.arrival}</div>
                  <div class="bus-location">${toCity}</div>
                </div>
              </div>
            </div>
            <div class="col-md-2 text-center">
              <span class="rating-badge ${styleClass}">
                ${bus.rating} <i class="bi bi-star-fill small"></i>
              </span>
            </div>
            <div class="col-md-2 text-md-end text-center">
              <div class="text-secondary small mb-1">${bus.seats} seats left</div>
              <div class="price-text">Rs ${bus.price}</div>
            </div>
            <div class="col-md-2 text-end">
              <button class="btn btn-primary-red w-100 view-seats-btn" data-id="${bus.id}">View Seats</button>
            </div>
          </div>
        </div>
      `;
      container.append(cardHtml);
    });
  }

  function applyFilters() {
    const acFiltered = $('#filterAC').is(':checked');
    const nonAcFiltered = $('#filterNonAC').is(':checked');
    const sleeperFiltered = $('#filterSleeper').is(':checked');
    const seaterFiltered = $('#filterSeater').is(':checked');
    const morningFiltered = $('#filterMorning').is(':checked');
    const eveningFiltered = $('#filterEvening').is(':checked');
    const rating4Filtered = $('#filterRating4').is(':checked');

    let filtered = mockBuses;

    if (acFiltered || nonAcFiltered) {
      filtered = filtered.filter(function(bus) {
        if (acFiltered && bus.isAC) return true;
        if (nonAcFiltered && !bus.isAC) return true;
        return false;
      });
    }

    if (sleeperFiltered || seaterFiltered) {
      filtered = filtered.filter(function(bus) {
        if (sleeperFiltered && bus.isSleeper) return true;
        if (seaterFiltered && !bus.isSleeper) return true;
        return false;
      });
    }

    if (morningFiltered || eveningFiltered) {
      filtered = filtered.filter(function(bus) {
        const mins = parseTime(bus.departure);
        const morningMatch = morningFiltered && mins < 720;
        const eveningMatch = eveningFiltered && mins >= 1080;
        if (morningFiltered && eveningFiltered) return morningMatch || eveningMatch;
        if (morningFiltered) return morningMatch;
        if (eveningFiltered) return eveningMatch;
        return true;
      });
    }

    if (rating4Filtered) {
      filtered = filtered.filter(function(bus) {
        return bus.rating >= 4.0;
      });
    }

    renderBuses(filtered);
  }

  $(document).on('change', '.filter-checkbox', function() {
    applyFilters();
  });

  $('#clearFilters').on('click', function() {
    $('.filter-checkbox').prop('checked', false);
    renderBuses(mockBuses);
  });

  $(document).on('click', '.view-seats-btn', function() {
    const busId = $(this).data('id');
    const selectedBus = mockBuses.find(b => b.id === busId);
    selectedBus.from = fromCity;
    selectedBus.to = toCity;
    selectedBus.date = journeyDate;
    sessionStorage.setItem('selectedBus', JSON.stringify(selectedBus));
    window.location.href = 'seat-selection.html';
  });

  renderBuses(mockBuses);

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
