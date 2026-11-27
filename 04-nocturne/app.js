document.addEventListener('DOMContentLoaded', () => {
  const cover = document.getElementById('nocturneCover');
  const spotlight = document.getElementById('spotlightLayer');
  const openBtn = document.getElementById('openLightBtn');
  const toast = document.getElementById('toast');

  // Interactive pointer spotlight on dark cover
  cover.addEventListener('pointermove', (e) => {
    const rect = cover.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    spotlight.style.setProperty('--mx', `${x}%`);
    spotlight.style.setProperty('--my', `${y}%`);
  });

  openBtn.addEventListener('click', () => {
    cover.classList.add('lit');
  });

  // Live Countdown (18 Sep 2027 20:00 UTC+3)
  InviteUtils.startCountdown('2027-09-18T20:00:00+03:00', {
    days: document.getElementById('cdDays'),
    hours: document.getElementById('cdHours'),
    minutes: document.getElementById('cdMins'),
    seconds: document.getElementById('cdSecs')
  });

  // Calendar Export
  document.getElementById('calBtn').addEventListener('click', () => {
    InviteUtils.downloadICS({
      title: 'Selin & Arda — Nocturne Düğün',
      description: 'Sakıp Sabancı Müzesi, Emirgan — Black Tie.',
      location: 'Sakıp Sabancı Müzesi, Sakıp Sabancı Cd. No:42, Emirgan, İstanbul',
      startDate: '20270918T170000Z',
      endDate: '20270918T230000Z',
      filename: 'selin-arda-nocturne.ics'
    });
    InviteUtils.showToast(toast, 'Takvim dosyası indirildi');
  });

  // Copy Address
  document.getElementById('copyBtn').addEventListener('click', async () => {
    const ok = await InviteUtils.copyText('Sakıp Sabancı Müzesi, Sakıp Sabancı Cd. No:42, Emirgan, Sarıyer / İstanbul');
    InviteUtils.showToast(toast, ok ? 'Adres kopyalandı' : 'Kopyalanamadı');
  });

  // Dress Code Swatches
  const swatches = document.querySelectorAll('.swatch');
  const swatchCaption = document.getElementById('swatchCaption');
  swatches.forEach((sw) => {
    sw.addEventListener('click', () => {
      swatches.forEach((s) => s.classList.remove('active'));
      sw.classList.add('active');
      swatchCaption.textContent = sw.dataset.note;
    });
  });

  // RSVP & Song Request
  const form = document.getElementById('nocturneForm');
  const confirmEl = document.getElementById('gConfirm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('gName').value.trim();
    const song = document.getElementById('gSong').value.trim();
    if (!name) return;

    localStorage.setItem('sa_nocturne_rsvp', JSON.stringify({ name, song, at: new Date().toISOString() }));
    confirmEl.textContent = `✓ Onaylandı: ${name}${song ? ` • İstek: ${song}` : ''}`;
    confirmEl.classList.remove('hidden');
    e.target.reset();
    InviteUtils.showToast(toast, 'Katılımınız kaydedildi');
  });
});
