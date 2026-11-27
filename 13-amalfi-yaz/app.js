document.addEventListener('DOMContentLoaded', () => {
  const inner = document.getElementById('postcardInner');
  const flipFrontBtn = document.getElementById('flipFrontBtn');
  const flipBackBtn = document.getElementById('flipBackBtn');
  const toast = document.getElementById('toast');

  flipFrontBtn.addEventListener('click', () => inner.classList.add('flipped'));
  flipBackBtn.addEventListener('click', () => inner.classList.remove('flipped'));

  // Countdown (03 Jul 2027 18:30 UTC+3)
  InviteUtils.startCountdown('2027-07-03T18:30:00+03:00', {
    days: document.getElementById('cdDays'),
    hours: document.getElementById('cdHours'),
    minutes: document.getElementById('cdMins'),
    seconds: document.getElementById('cdSecs')
  });

  document.getElementById('calBtn').addEventListener('click', () => {
    InviteUtils.downloadICS({
      title: 'Zeynep & Emre — Alaçatı Düğün',
      description: 'The Stay Warehouse, Alaçatı.',
      location: 'The Stay Warehouse, Alaçatı, Çeşme / İzmir',
      startDate: '20270703T153000Z',
      endDate: '20270703T223000Z',
      filename: 'zeynep-emre-alacati.ics'
    });
    InviteUtils.showToast(toast, 'Takvim indirildi');
  });

  let val = 'Tabii ki oradayım!';
  const choices = document.querySelectorAll('.a-choice');
  choices.forEach((b) => b.addEventListener('click', () => {
    choices.forEach((x) => x.classList.remove('active'));
    b.classList.add('active');
    val = b.dataset.v;
  }));

  const form = document.getElementById('amalfiForm');
  const confirmEl = document.getElementById('aConfirm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('aName').value.trim();
    if (!name) return;
    localStorage.setItem('ze_amalfi_rsvp', JSON.stringify({ name, val }));
    confirmEl.textContent = `✓ Süper ${name}! "${val}" notunu aldık.`;
    confirmEl.classList.remove('hidden');
    InviteUtils.showToast(toast, 'Yanıtın kaydedildi');
  });
});
