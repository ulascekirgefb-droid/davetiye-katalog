document.addEventListener('DOMContentLoaded', () => {
  const shutter = document.getElementById('shutterGrid');
  const openBtn = document.getElementById('openShutterBtn');
  const toast = document.getElementById('toast');

  openBtn.addEventListener('click', () => {
    shutter.classList.add('opened');
  });

  // Countdown (24 Oct 2027 18:30 UTC+3)
  InviteUtils.startCountdown('2027-10-24T18:30:00+03:00', {
    days: document.getElementById('cdDays'),
    hours: document.getElementById('cdHours'),
    minutes: document.getElementById('cdMins'),
    seconds: document.getElementById('cdSecs')
  });

  // Blueprint Module Tabs
  const tabs = document.querySelectorAll('.m-tab');
  const panes = document.querySelectorAll('.module-pane');
  tabs.forEach((t) => {
    t.addEventListener('click', () => {
      tabs.forEach((x) => x.classList.remove('active'));
      t.classList.add('active');
      panes.forEach((p) => p.classList.add('hidden'));
      document.getElementById(`mod-${t.dataset.mod}`).classList.remove('hidden');
    });
  });

  document.getElementById('calBtn').addEventListener('click', () => {
    InviteUtils.downloadICS({
      title: 'Ekin & Kuzey — İstanbul Modern',
      description: 'Ekin & Kuzey düğün daveti — İstanbul Modern, Karaköy.',
      location: 'İstanbul Modern Sanat Müzesi, Tophane İskele Cd. No:1/1, Beyoğlu / İstanbul',
      startDate: '20271024T153000Z',
      endDate: '20271024T220000Z',
      filename: 'ekin-kuzey-istanbul-modern.ics'
    });
    InviteUtils.showToast(toast, 'Takvim indirildi');
  });

  document.getElementById('copyBtn').addEventListener('click', async () => {
    const ok = await InviteUtils.copyText('İstanbul Modern Sanat Müzesi, Tophane İskele Cd. No:1/1, Beyoğlu / İstanbul');
    InviteUtils.showToast(toast, ok ? 'Adres kopyalandı' : 'Kopyalanamadı');
  });

  // Seating Zone selector & Form
  let zone = 'Sahne Önü';
  const zones = document.querySelectorAll('.zone-btn');
  zones.forEach((z) => {
    z.addEventListener('click', () => {
      zones.forEach((x) => x.classList.remove('active'));
      z.classList.add('active');
      zone = z.dataset.zone;
    });
  });

  const form = document.getElementById('bentoForm');
  const confirmEl = document.getElementById('bConfirm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('bName').value.trim();
    if (!name) return;
    localStorage.setItem('ek_bento_rsvp', JSON.stringify({ name, zone }));
    confirmEl.textContent = `✓ Kaydedildi: ${name} • Masa: ${zone}`;
    confirmEl.classList.remove('hidden');
    InviteUtils.showToast(toast, 'LCV kaydedildi');
  });
});
