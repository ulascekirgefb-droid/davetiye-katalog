document.addEventListener('DOMContentLoaded', () => {
  const cover = document.getElementById('ribbonCover');
  const untieBtn = document.getElementById('untieBtn');
  const toast = document.getElementById('toast');

  untieBtn.addEventListener('click', () => {
    cover.classList.add('untied');
  });

  // Countdown (12 Jun 2027 19:30 UTC+3)
  InviteUtils.startCountdown('2027-06-12T19:30:00+03:00', {
    days: document.getElementById('cdDays'),
    hours: document.getElementById('cdHours'),
    minutes: document.getElementById('cdMins'),
    seconds: document.getElementById('cdSecs')
  });

  document.getElementById('calBtn').addEventListener('click', () => {
    InviteUtils.downloadICS({
      title: 'Nehir & Yaman — Adile Sultan Sarayı',
      description: 'Nehir Öztürk & Yaman Aydın düğün töreni.',
      location: 'Adile Sultan Sarayı, Vaniköy Cd. No:12, Kandilli, Üsküdar / İstanbul',
      startDate: '20270612T163000Z',
      endDate: '20270612T220000Z',
      filename: 'nehir-yaman-davetiye.ics'
    });
    InviteUtils.showToast(toast, 'Takvim dosyası indirildi');
  });

  const form = document.getElementById('silkForm');
  const confirmEl = document.getElementById('sConfirm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('sName').value.trim();
    const status = document.getElementById('sStatus').value;
    if (!name) return;
    localStorage.setItem('ny_silk_rsvp', JSON.stringify({ name, status }));
    confirmEl.textContent = `✓ Teşekkür ederiz ${name} — ${status}`;
    confirmEl.classList.remove('hidden');
    InviteUtils.showToast(toast, 'Yanıtınız iletildi');
  });
});
