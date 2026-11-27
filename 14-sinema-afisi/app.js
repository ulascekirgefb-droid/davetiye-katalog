document.addEventListener('DOMContentLoaded', () => {
  const cover = document.getElementById('posterCover');
  const enterBtn = document.getElementById('enterPremiereBtn');
  const toast = document.getElementById('toast');

  enterBtn.addEventListener('click', () => {
    cover.classList.add('entered');
  });

  // Countdown (11 Sep 2027 19:30 UTC+3)
  InviteUtils.startCountdown('2027-09-11T19:30:00+03:00', {
    days: document.getElementById('cdDays'),
    hours: document.getElementById('cdHours'),
    minutes: document.getElementById('cdMins'),
    seconds: document.getElementById('cdSecs')
  });

  document.getElementById('calBtn').addEventListener('click', () => {
    InviteUtils.downloadICS({
      title: 'Derin & Bora — Gala Düğün',
      description: 'Derin & Bora düğün akşamı — Vakko Hotel Summa, Çengelköy.',
      location: 'Vakko Hotel Summa, Kuleli Cd. No:43, Çengelköy, İstanbul',
      startDate: '20270911T163000Z',
      endDate: '20270911T230000Z',
      filename: 'derin-bora-gala.ics'
    });
    InviteUtils.showToast(toast, 'Takvim indirildi');
  });

  document.getElementById('copyBtn').addEventListener('click', async () => {
    const ok = await InviteUtils.copyText('Vakko Hotel Summa, Kuleli Cd. No:43, Çengelköy, Üsküdar / İstanbul');
    InviteUtils.showToast(toast, ok ? 'Adres kopyalandı' : 'Kopyalanamadı');
  });

  let seatChoice = '1 Koltuk';
  const seats = document.querySelectorAll('.seat-choice');
  seats.forEach((s) => s.addEventListener('click', () => {
    seats.forEach((x) => x.classList.remove('active'));
    s.classList.add('active');
    seatChoice = s.dataset.s;
  }));

  const form = document.getElementById('cinemaForm');
  const stub = document.getElementById('ticketStub');
  const stubGuest = document.getElementById('stubGuest');
  const stubInfo = document.getElementById('stubInfo');
  const stubSeat = document.getElementById('stubSeat');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('cName').value.trim();
    if (!name) return;
    const seatNo = 'SIRA B • NO ' + Math.floor(10 + Math.random() * 40);
    stubSeat.textContent = seatNo;
    stubGuest.textContent = name;
    stubInfo.textContent = `${seatChoice} • 11 EYLÜL 2027 • 19:30`;
    stub.classList.remove('hidden');
    localStorage.setItem('db_cinema_rsvp', JSON.stringify({ name, seatChoice, seatNo }));
    InviteUtils.showToast(toast, 'Biletin hazır!');
  });
});
