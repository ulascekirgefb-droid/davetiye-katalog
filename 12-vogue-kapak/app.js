document.addEventListener('DOMContentLoaded', () => {
  const cover = document.getElementById('vogueCover');
  const openBtn = document.getElementById('openIssueBtn');
  const greeting = document.getElementById('guestGreeting');
  const toast = document.getElementById('toast');
  const bgMusic = document.getElementById('bgMusic');
  const musicFab = document.getElementById('musicFab');

  function startMusic() {
    if (!bgMusic) return;
    bgMusic.volume = 0.7;
    bgMusic.play().then(() => {
      if (musicFab) musicFab.classList.add('playing');
    }).catch(() => {});
  }

  function toggleMusic() {
    if (!bgMusic) return;
    if (bgMusic.paused) {
      startMusic();
      InviteUtils.showToast(toast, 'Müzik çalıyor ♪');
    } else {
      bgMusic.pause();
      if (musicFab) musicFab.classList.remove('playing');
      InviteUtils.showToast(toast, 'Müzik duraklatıldı');
    }
  }

  if (musicFab) {
    musicFab.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMusic();
    });
  }

  // Optional personalized guest name via URL (?misafir=Ahmet)
  const params = new URLSearchParams(window.location.search);
  const guest = params.get('misafir');
  if (guest) {
    greeting.textContent = `Sevgili ${guest}, bu akşam sensiz olmaz.`;
  }

  openBtn.addEventListener('click', () => {
    cover.classList.add('opened');
    startMusic();
  });

  // Countdown (13 Dec 2026 19:00 UTC+3)
  InviteUtils.startCountdown('2026-12-13T19:00:00+03:00', {
    days: document.getElementById('cdDays'),
    hours: document.getElementById('cdHours'),
    minutes: document.getElementById('cdMins'),
    seconds: document.getElementById('cdSecs')
  });

  document.getElementById('calBtn').addEventListener('click', () => {
    InviteUtils.downloadICS({
      title: 'Eda & Ahmet — Düğün',
      description: 'Eda & Ahmet düğün akşamı — İssos Otel Arsuz. 19:00 Kokteyl & Yemek, 20:00 Nikâh, 21:00 Eğlence & Müzik.',
      location: 'İssos Otel, Arsuz yolu üzeri 12. km, 31100 İskenderun/Hatay',
      startDate: '20261213T160000Z',
      endDate: '20261213T220000Z',
      filename: 'eda-ahmet-dugun.ics'
    });
    InviteUtils.showToast(toast, 'Takvim dosyası indirildi');
  });

  document.getElementById('copyBtn').addEventListener('click', async () => {
    const ok = await InviteUtils.copyText('İssos Otel, Arsuz yolu üzeri 12. km, 31100 İskenderun/Hatay');
    InviteUtils.showToast(toast, ok ? 'Adres kopyalandı' : 'Kopyalanamadı');
  });

  let status = 'Evet';
  let guestCount = 2;
  const choices = document.querySelectorAll('.choice-btn');
  const guestCountWrap = document.getElementById('guestCountWrap');
  const guestCountVal = document.getElementById('guestCountVal');
  const decGuestBtn = document.getElementById('decGuestBtn');
  const incGuestBtn = document.getElementById('incGuestBtn');

  if (decGuestBtn && incGuestBtn && guestCountVal) {
    decGuestBtn.addEventListener('click', () => {
      if (guestCount > 1) {
        guestCount--;
        guestCountVal.textContent = String(guestCount);
      }
    });
    incGuestBtn.addEventListener('click', () => {
      if (guestCount < 10) {
        guestCount++;
        guestCountVal.textContent = String(guestCount);
      }
    });
  }

  choices.forEach((c) => {
    c.addEventListener('click', () => {
      choices.forEach((x) => x.classList.remove('active'));
      c.classList.add('active');
      status = c.dataset.val;
      if (guestCountWrap) {
        guestCountWrap.classList.toggle('hidden', status !== 'Evet');
      }
    });
  });

  const form = document.getElementById('vogueForm');
  const confirmEl = document.getElementById('vConfirm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('vName').value.trim();
    const note = document.getElementById('vNote').value.trim();
    const guests = status === 'Evet' ? String(guestCount) : '0';
    if (!name) return;
    localStorage.setItem('ea_vogue_rsvp', JSON.stringify({ name, status, guests, note }));
    confirmEl.textContent = status === 'Evet'
      ? `✓ Teşekkürler ${name}! Katılımınız (${guests} kişi) kaydedildi.`
      : `✓ Teşekkürler ${name}! Yanıtınızı aldık.`;
    confirmEl.classList.remove('hidden');
    InviteUtils.showToast(toast, 'Yanıtın bize ulaştı');
  });
});
