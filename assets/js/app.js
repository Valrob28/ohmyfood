(function () {
  const yearSpan = document.getElementById('year');
  if (yearSpan) yearSpan.textContent = String(new Date().getFullYear());

  // Préremplir le restaurant depuis la query string
  const params = new URLSearchParams(window.location.search);
  const prefillRestaurant = params.get('restaurant');
  if (prefillRestaurant) {
    const select = document.getElementById('restaurant');
    if (select) {
      const options = Array.from(select.options);
      const match = options.find(o => o.textContent === prefillRestaurant);
      if (match) select.value = match.value;
    }
  }

  // Recherche côté client (liste restaurants)
  const searchInput = document.getElementById('search');
  const list = document.querySelector('[data-js="restaurant-list"]');
  if (searchInput && list) {
    searchInput.addEventListener('input', () => {
      const q = searchInput.value.trim().toLowerCase();
      const cards = list.querySelectorAll('.resto');
      cards.forEach(card => {
        const name = card.getAttribute('data-name') || '';
        const cuisine = card.getAttribute('data-cuisine') || '';
        const location = card.getAttribute('data-location') || '';
        const hay = `${name} ${cuisine} ${location}`.toLowerCase();
        card.style.display = hay.includes(q) ? '' : 'none';
      });
    });
  }

  // Validation formulaire de réservation
  const form = document.getElementById('reservation-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const fields = ['restaurant','name','email','phone','date','time','guests'];
      let valid = true;

      const setError = (id, message) => {
        const p = document.querySelector(`[data-error-for="${id}"]`);
        if (p) p.textContent = message || '';
      };

      fields.forEach(id => setError(id, ''));

      const get = (id) => document.getElementById(id);
      const restaurant = get('restaurant');
      const name = get('name');
      const email = get('email');
      const phone = get('phone');
      const date = get('date');
      const time = get('time');
      const guests = get('guests');

      if (!restaurant || restaurant.value === '') { valid = false; setError('restaurant', 'Choisissez un restaurant.'); }
      if (!name || name.value.trim().length < 2) { valid = false; setError('name', 'Entrez un nom valide.'); }
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) { valid = false; setError('email', 'Entrez un email valide.'); }
      if (!phone || phone.value.trim().length < 6) { valid = false; setError('phone', 'Entrez un téléphone valide.'); }
      if (!date || date.value === '') { valid = false; setError('date', 'Sélectionnez une date.'); }
      if (!time || time.value === '') { valid = false; setError('time', 'Sélectionnez une heure.'); }
      if (!guests || Number(guests.value) < 1) { valid = false; setError('guests', 'Au moins 1 couvert.'); }

      if (!valid) return;

      const success = document.getElementById('reservation-success');
      if (success) success.hidden = false;

      form.reset();
      if (restaurant) restaurant.value = prefillRestaurant || '';
    });
  }
})();


