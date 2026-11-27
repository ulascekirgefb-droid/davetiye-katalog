document.addEventListener('DOMContentLoaded', () => {
  const cover = document.getElementById('boardingCover');
  const tearBtn = document.getElementById('tearTicketBtn');
  const toast = document.getElementById('toast');

  // Tear ticket stub & stamp boarding pass
  tearBtn.addEventListener('click', () => {
    cover.classList.add('tearing');
    setTimeout(() => {
      cover.classList.add('boarded');
    }, 360);
  });

  // Live Split-Flap Countdown (10 Jul 2027 18:30 UTC+3)
  InviteUtils.startCountdown('2027-07-10T18:30:00+03:00', {
    days: document.getElementById('cdDays'),
    hours: document.getElementById('cdHours'),
    minutes: document.getElementById('cdMins'),
    seconds: document.getElementById('cdSecs')
  });

  // Calendar Export
  document.getElementById('calBtn').addEventListener('click', () => {
    InviteUtils.downloadICS({
      title: 'Lara & Emre — Alaçatı Düğün',
      description: 'Destinasyon düğünü — Alavya, Alaçatı.',
      location: 'Alavya, Yeni Mecidiye Mah. 3005 Sok. No:6, Alaçatı, İzmir',
      startDate: '20270710T153000Z',
      endDate: '20270710T220000Z',
      filename: 'lara-emre-alacati.ics'
    });
    InviteUtils.showToast(toast, 'Takvim dosyası indirildi');
  });

  // Copy Location
  document.getElementById('copyLocBtn').addEventListener('click', async () => {
    const ok = await InviteUtils.copyText('Alavya, Yeni Mecidiye Mah. 3005 Sok. No:6, Çeşme / İzmir');
    InviteUtils.showToast(toast, ok ? 'Adres kopyalandı' : 'Kopyalanamadı');
  });

  // Guest count pills
  let guestCount = '1';
  const seatOpts = document.querySelectorAll('.seat-opt');
  seatOpts.forEach((btn) => {
    btn.addEventListener('click', () => {
      seatOpts.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      guestCount = btn.dataset.guests;
    });
  });

  // Online Check-In Form
  const form = document.getElementById('checkinForm');
  const pass = document.getElementById('checkinPass');
  const passGuestName = document.getElementById('passGuestName');
  const passMeta = document.getElementById('passMeta');
  const passRef = document.getElementById('passRef');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('paxName').value.trim();
    const note = document.getElementById('paxNote').value.trim();
    if (!name) return;

    const code = '#LE' + Math.floor(100 + Math.random() * 900);
    passRef.textContent = code;
    passGuestName.textContent = name;
    passMeta.textContent = `${guestCount} Yolcu • 10 TEM 2027 • ALA${note ? ' • ' + note : ''}`;
    pass.classList.remove('hidden');

    localStorage.setItem('le_alacati_checkin', JSON.stringify({ name, guestCount, note, code }));
    InviteUtils.showToast(toast, 'Online Check-In tamamlandı');
  });
});
