document.addEventListener('DOMContentLoaded', () => {
  const cover = document.getElementById('editionCover');
  const openBtn = document.getElementById('openEditionBtn');
  const toast = document.getElementById('toast');

  // Unfold front page
  openBtn.addEventListener('click', () => {
    cover.classList.add('opened');
  });

  // Live Countdown (19 Jun 2027 19:00 UTC+3)
  InviteUtils.startCountdown('2027-06-19T19:00:00+03:00', {
    days: document.getElementById('cdDays'),
    hours: document.getElementById('cdHours'),
    minutes: document.getElementById('cdMins'),
    seconds: document.getElementById('cdSecs')
  });

  // Add to Calendar
  document.getElementById('addCalBtn').addEventListener('click', () => {
    InviteUtils.downloadICS({
      title: 'Defne & Kerem Düğün Töreni',
      description: 'Defne Arslan & Kerem Yılmaz düğün akşamı — Sait Halim Paşa Yalısı.',
      location: 'Sait Halim Paşa Yalısı, Köybaşı Cd. No:83, Yeniköy, İstanbul',
      startDate: '20270619T160000Z',
      endDate: '20270619T210000Z',
      filename: 'defne-kerem-dugun.ics'
    });
    InviteUtils.showToast(toast, 'Takvim dosyası indirildi');
  });

  // Copy Address
  document.getElementById('copyAddrBtn').addEventListener('click', async () => {
    const ok = await InviteUtils.copyText('Sait Halim Paşa Yalısı, Köybaşı Cd. No:83, Yeniköy, Sarıyer / İstanbul');
    InviteUtils.showToast(toast, ok ? 'Adres kopyalandı' : 'Kopyalanamadı');
  });

  // RSVP Coupon Logic
  let rsvpStatus = 'Katılıyorum';
  const toggleBtns = document.querySelectorAll('.toggle-opt');
  toggleBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      toggleBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      rsvpStatus = btn.dataset.status;
    });
  });

  const rsvpForm = document.getElementById('rsvpForm');
  const rsvpConfirm = document.getElementById('rsvpConfirm');

  rsvpForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('guestName').value.trim();
    const count = document.getElementById('guestCount').value;
    if (!name) return;

    const entry = { name, status: rsvpStatus, count, at: new Date().toISOString() };
    localStorage.setItem('dk_gazete_rsvp', JSON.stringify(entry));

    rsvpConfirm.textContent = `✓ Kaydedildi: ${name} — ${rsvpStatus} (${count} kişi)`;
    rsvpConfirm.classList.remove('hidden');
    InviteUtils.showToast(toast, 'Katılım bilginiz alındı');
  });
});
