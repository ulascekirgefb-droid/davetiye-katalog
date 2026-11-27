document.addEventListener('DOMContentLoaded', () => {
  const coverWrap = document.getElementById('bookCoverWrap');
  const openBtn = document.getElementById('openBookBtn');
  const track = document.getElementById('pagesTrack');
  const pageLbl = document.getElementById('bkPage');
  const dots = Array.from(document.querySelectorAll('.b-dot'));
  const toast = document.getElementById('toast');

  const numerals = ['I', 'II', 'III'];
  let idx = 0;

  openBtn.addEventListener('click', () => {
    coverWrap.classList.add('opened');
  });

  function setPage(n) {
    if (n < 0) n = numerals.length - 1;
    if (n >= numerals.length) n = 0;
    idx = n;
    track.style.transform = `translateX(-${idx * 100}%)`;
    pageLbl.textContent = `${numerals[idx]} / III`;
    dots.forEach((d, i) => d.classList.toggle('active', i === idx));
  }

  document.getElementById('prevPage').addEventListener('click', () => setPage(idx - 1));
  document.getElementById('nextPage').addEventListener('click', () => setPage(idx + 1));
  dots.forEach((d) => d.addEventListener('click', () => setPage(Number(d.dataset.i))));

  // Countdown (17 Jul 2027 19:00 UTC+3)
  InviteUtils.startCountdown('2027-07-17T19:00:00+03:00', {
    days: document.getElementById('cdDays'),
    hours: document.getElementById('cdHours'),
    minutes: document.getElementById('cdMins'),
    seconds: document.getElementById('cdSecs')
  });

  document.getElementById('calBtn').addEventListener('click', () => {
    InviteUtils.downloadICS({
      title: 'Ela & Burak — Kocataş Mansions',
      description: 'Ela Karahan & Burak Tuncer düğün töreni.',
      location: 'Six Senses Kocataş Mansions, Sarıyer / İstanbul',
      startDate: '20270717T160000Z',
      endDate: '20270717T220000Z',
      filename: 'ela-burak-davetiye.ics'
    });
    InviteUtils.showToast(toast, 'Takvim dosyası indirildi');
  });

  document.getElementById('copyBtn').addEventListener('click', async () => {
    const ok = await InviteUtils.copyText('Six Senses Kocataş Mansions, Merkez Mah. Meserburnu Cd. No:5, Sarıyer / İstanbul');
    InviteUtils.showToast(toast, ok ? 'Adres kopyalandı' : 'Kopyalanamadı');
  });

  const form = document.getElementById('porcelainForm');
  const confirmEl = document.getElementById('pbConfirm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('pbName').value.trim();
    const guests = document.getElementById('pbGuests').value;
    if (!name) return;
    localStorage.setItem('eb_porcelain_rsvp', JSON.stringify({ name, guests }));
    confirmEl.textContent = `✓ Teşekkür ederiz ${name} — ${guests}`;
    confirmEl.classList.remove('hidden');
    InviteUtils.showToast(toast, 'Teşrif bilginiz alındı');
  });
});
