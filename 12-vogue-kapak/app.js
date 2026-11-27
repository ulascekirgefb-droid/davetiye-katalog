document.addEventListener('DOMContentLoaded', () => {
  const cover = document.getElementById('vogueCover');
  const openBtn = document.getElementById('openIssueBtn');
  const greeting = document.getElementById('guestGreeting');
  const toast = document.getElementById('toast');

  // Optional personalized guest name via URL (?misafir=Ulaş)
  const params = new URLSearchParams(window.location.search);
  const guest = params.get('misafir');
  if (guest) {
    greeting.textContent = `Sevgili ${guest}, bu akşam sensiz olmaz.`;
  }

  openBtn.addEventListener('click', () => {
    cover.classList.add('opened');
  });

  // Countdown (25 Sep 2027 19:00 UTC+3)
  InviteUtils.startCountdown('2027-09-25T19:00:00+03:00', {
    days: document.getElementById('cdDays'),
    hours: document.getElementById('cdHours'),
    minutes: document.getElementById('cdMins'),
    seconds: document.getElementById('cdSecs')
  });

  document.getElementById('calBtn').addEventListener('click', () => {
    InviteUtils.downloadICS({
      title: 'Maya & Emir — Düğün',
      description: 'Maya & Emir düğün akşamı — Soho House İstanbul.',
      location: 'Soho House, Meşrutiyet Cd. No:56, Beyoğlu / İstanbul',
      startDate: '20270925T160000Z',
      endDate: '20270925T230000Z',
      filename: 'maya-emir-dugun.ics'
    });
    InviteUtils.showToast(toast, 'Takvim dosyası indirildi');
  });

  document.getElementById('copyBtn').addEventListener('click', async () => {
    const ok = await InviteUtils.copyText('Soho House, Evliya Çelebi, Meşrutiyet Cd. No:56, Beyoğlu / İstanbul');
    InviteUtils.showToast(toast, ok ? 'Adres kopyalandı' : 'Kopyalanamadı');
  });

  let status = 'Geliyorum!';
  const choices = document.querySelectorAll('.choice-btn');
  choices.forEach((c) => {
    c.addEventListener('click', () => {
      choices.forEach((x) => x.classList.remove('active'));
      c.classList.add('active');
      status = c.dataset.val;
    });
  });

  const form = document.getElementById('vogueForm');
  const confirmEl = document.getElementById('vConfirm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('vName').value.trim();
    const note = document.getElementById('vNote').value.trim();
    if (!name) return;
    localStorage.setItem('me_vogue_rsvp', JSON.stringify({ name, status, note }));
    confirmEl.textContent = `✓ Harika ${name}! "${status}" yanıtını aldık.`;
    confirmEl.classList.remove('hidden');
    InviteUtils.showToast(toast, 'Yanıtın bize ulaştı');
  });
});
