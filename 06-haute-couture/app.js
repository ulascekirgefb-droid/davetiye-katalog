document.addEventListener('DOMContentLoaded', () => {
  const cover = document.getElementById('curtainCover');
  const openBtn = document.getElementById('openCoutureBtn');
  const track = document.getElementById('spreadsTrack');
  const romanPage = document.getElementById('romanPage');
  const dots = Array.from(document.querySelectorAll('.r-dot'));
  const toast = document.getElementById('toast');

  const numerals = ['I', 'II', 'III', 'IV'];
  let idx = 0;

  openBtn.addEventListener('click', () => {
    cover.classList.add('opened');
  });

  function setSpread(n) {
    if (n < 0) n = numerals.length - 1;
    if (n >= numerals.length) n = 0;
    idx = n;
    track.style.transform = `translateX(-${idx * 100}%)`;
    romanPage.textContent = `${numerals[idx]} / IV`;
    dots.forEach((d, i) => d.classList.toggle('active', i === idx));
  }

  document.getElementById('prevSpread').addEventListener('click', () => setSpread(idx - 1));
  document.getElementById('nextSpread').addEventListener('click', () => setSpread(idx + 1));
  dots.forEach((d) => d.addEventListener('click', () => setSpread(Number(d.dataset.i))));

  // Countdown (14 Nov 2027 19:30 UTC+3)
  InviteUtils.startCountdown('2027-11-14T19:30:00+03:00', {
    days: document.getElementById('cdDays'),
    hours: document.getElementById('cdHours'),
    minutes: document.getElementById('cdMins'),
    seconds: document.getElementById('cdSecs')
  });

  // Tabs inside Spread III
  const tabs = document.querySelectorAll('.c-tab');
  const panels = document.querySelectorAll('.tab-panel');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      panels.forEach((p) => p.classList.add('hidden'));
      document.getElementById(`tab-${tab.dataset.tab}`).classList.remove('hidden');
    });
  });

  document.getElementById('calBtn').addEventListener('click', () => {
    InviteUtils.downloadICS({
      title: 'Ceylin & Emir — Çırağan Palace',
      description: 'Ceylin Soykan & Emir Aksoy düğün töreni — Mabeyn Balo Salonu.',
      location: 'Çırağan Palace Kempinski, Çırağan Cd. No:32, Beşiktaş / İstanbul',
      startDate: '20271114T163000Z',
      endDate: '20271114T223000Z',
      filename: 'ceylin-emir-ciragan.ics'
    });
    InviteUtils.showToast(toast, 'Takvim dosyası indirildi');
  });

  document.getElementById('copyBtn').addEventListener('click', async () => {
    const ok = await InviteUtils.copyText('Çırağan Palace Kempinski, Çırağan Cd. No:32, Beşiktaş / İstanbul');
    InviteUtils.showToast(toast, ok ? 'Adres kopyalandı' : 'Kopyalanamadı');
  });

  const form = document.getElementById('coutureForm');
  const sealedCard = document.getElementById('sealedCard');
  const sealedText = document.getElementById('sealedText');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('cName').value.trim();
    const guests = document.getElementById('cGuests').value;
    if (!name) return;
    localStorage.setItem('ce_couture_rsvp', JSON.stringify({ name, guests }));
    sealedText.textContent = `${name} — ${guests}`;
    sealedCard.classList.remove('hidden');
    InviteUtils.showToast(toast, 'Katılımınız mühürlendi');
  });
});
