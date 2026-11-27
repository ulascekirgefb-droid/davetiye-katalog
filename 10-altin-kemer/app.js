document.addEventListener('DOMContentLoaded', () => {
  const cover = document.getElementById('pocketCover');
  const pullBtn = document.getElementById('pullCardBtn');
  const cards = Array.from(document.querySelectorAll('.suite-card'));
  const tabs = Array.from(document.querySelectorAll('.suite-tab'));
  const stepEl = document.getElementById('suiteStep');
  const toast = document.getElementById('toast');

  const numerals = ['I', 'II', 'III'];

  pullBtn.addEventListener('click', () => {
    cover.classList.add('pulling');
    setTimeout(() => cover.classList.add('pulled'), 340);
  });

  function showCard(idx) {
    cards.forEach((c, i) => c.classList.toggle('active', i === idx));
    tabs.forEach((t, i) => t.classList.toggle('active', i === idx));
    stepEl.textContent = `${numerals[idx]} / III`;
  }

  tabs.forEach((t) => t.addEventListener('click', () => showCard(Number(t.dataset.idx))));

  // Countdown (28 Aug 2027 19:30 UTC+3)
  InviteUtils.startCountdown('2027-08-28T19:30:00+03:00', {
    days: document.getElementById('cdDays'),
    hours: document.getElementById('cdHours'),
    minutes: document.getElementById('cdMins'),
    seconds: document.getElementById('cdSecs')
  });

  document.getElementById('calBtn').addEventListener('click', () => {
    InviteUtils.downloadICS({
      title: 'Duru & Kaan — Four Seasons Bosphorus',
      description: 'Duru Yıldırım & Kaan Şahin düğün töreni.',
      location: 'Four Seasons Hotel Istanbul at the Bosphorus, Beşiktaş / İstanbul',
      startDate: '20270828T163000Z',
      endDate: '20270828T223000Z',
      filename: 'duru-kaan-davetiye.ics'
    });
    InviteUtils.showToast(toast, 'Takvim dosyası indirildi');
  });

  const form = document.getElementById('suiteForm');
  const confirmEl = document.getElementById('pConfirm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('pName').value.trim();
    const guests = document.getElementById('pGuests').value;
    if (!name) return;
    localStorage.setItem('dk_suite_rsvp', JSON.stringify({ name, guests }));
    confirmEl.textContent = `✓ Teşekkürler ${name} — ${guests}`;
    confirmEl.classList.remove('hidden');
    InviteUtils.showToast(toast, 'LCV kartınız iletildi');
  });
});
