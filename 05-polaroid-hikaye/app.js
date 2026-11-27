document.addEventListener('DOMContentLoaded', () => {
  const cover = document.getElementById('shutterCover');
  const shutterBtn = document.getElementById('shutterBtn');
  const flash = document.getElementById('flashLayer');
  const cards = Array.from(document.querySelectorAll('.polaroid'));
  const dots = Array.from(document.querySelectorAll('.f-dot'));
  const counter = document.getElementById('frameCounter');
  const toast = document.getElementById('toast');

  let current = 0;

  // Shutter flash opening
  shutterBtn.addEventListener('click', () => {
    flash.classList.add('flash');
    setTimeout(() => {
      cover.classList.add('snapped');
      flash.classList.remove('flash');
    }, 180);
  });

  function goToCard(idx) {
    if (idx < 0) idx = cards.length - 1;
    if (idx >= cards.length) idx = 0;

    cards.forEach((c, i) => {
      c.classList.remove('active', 'exit-left');
      if (i === idx) c.classList.add('active');
    });
    dots.forEach((d, i) => d.classList.toggle('active', i === idx));
    current = idx;
    counter.textContent = `KARE 0${idx + 1} / 0${cards.length}`;
  }

  document.getElementById('prevCardBtn').addEventListener('click', () => goToCard(current - 1));
  document.getElementById('nextCardBtn').addEventListener('click', () => goToCard(current + 1));
  dots.forEach((d) => d.addEventListener('click', () => goToCard(Number(d.dataset.idx))));

  // Countdown (04 Sep 2027 18:30 UTC+3)
  InviteUtils.startCountdown('2027-09-04T18:30:00+03:00', {
    days: document.getElementById('cdDays'),
    hours: document.getElementById('cdHours'),
    minutes: document.getElementById('cdMins'),
    seconds: document.getElementById('cdSecs')
  });

  document.getElementById('calBtn').addEventListener('click', () => {
    InviteUtils.downloadICS({
      title: 'Ada & Mert — Bodrum Düğün',
      description: 'Maçakızı, Türkbükü — Gün batımı nikâhı.',
      location: 'Maçakızı, Narçiçeği Sk. No:11, Göltürkbükü, Bodrum / Muğla',
      startDate: '20270904T153000Z',
      endDate: '20270904T220000Z',
      filename: 'ada-mert-bodrum.ics'
    });
    InviteUtils.showToast(toast, 'Takvim indirildi');
  });

  document.getElementById('copyBtn').addEventListener('click', async () => {
    const ok = await InviteUtils.copyText('Maçakızı, Narçiçeği Sk. No:11, Göltürkbükü, Bodrum / Muğla');
    InviteUtils.showToast(toast, ok ? 'Adres kopyalandı' : 'Kopyalanamadı');
  });

  // RSVP
  let statusVal = 'Geliyorum';
  const pills = document.querySelectorAll('.pill-opt');
  pills.forEach((p) => p.addEventListener('click', () => {
    pills.forEach((x) => x.classList.remove('active'));
    p.classList.add('active');
    statusVal = p.dataset.val;
  }));

  const form = document.getElementById('rsvpForm');
  const signedMsg = document.getElementById('signedMsg');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('guestName').value.trim();
    if (!name) return;
    localStorage.setItem('am_polaroid_rsvp', JSON.stringify({ name, status: statusVal }));
    signedMsg.textContent = `✓ İmzalandı: ${name} (${statusVal})`;
    signedMsg.classList.remove('hidden');
    InviteUtils.showToast(toast, 'Yanıtınız kaydedildi');
  });
});
