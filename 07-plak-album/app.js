document.addEventListener('DOMContentLoaded', () => {
  const cover = document.getElementById('sleeveCover');
  const pullBtn = document.getElementById('pullVinylBtn');
  const miniDisc = document.getElementById('miniDisc');
  const audioBtn = document.getElementById('audioToggleBtn');
  const toast = document.getElementById('toast');

  let audioCtx = null;
  let synth = null;

  function toggleAudio(forceOn = false) {
    if (!synth) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const gain = audioCtx.createGain();
      gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.045, audioCtx.currentTime + 1.0);
      gain.connect(audioCtx.destination);

      // Warm Fmaj9 lo-fi chord
      const oscs = [174.61, 220.0, 261.63, 329.63].map((f) => {
        const o = audioCtx.createOscillator();
        o.type = 'triangle';
        o.frequency.value = f;
        o.connect(gain);
        o.start();
        return o;
      });
      synth = { gain, oscs };
      miniDisc.classList.add('spinning');
      audioBtn.classList.add('playing');
      audioBtn.textContent = '❚❚ Durdur';
    } else if (!forceOn) {
      synth.gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.4);
      const ref = audioCtx;
      const old = synth;
      synth = null;
      audioCtx = null;
      setTimeout(() => {
        old.oscs.forEach((o) => { try { o.stop(); } catch (_) {} });
        ref.close();
      }, 450);
      miniDisc.classList.remove('spinning');
      audioBtn.classList.remove('playing');
      audioBtn.textContent = '▶ Çal';
    }
  }

  pullBtn.addEventListener('click', () => {
    cover.classList.add('pulling');
    setTimeout(() => {
      cover.classList.add('opened');
      miniDisc.classList.add('spinning');
    }, 340);
  });

  audioBtn.addEventListener('click', () => toggleAudio(false));

  // Countdown (02 Oct 2027 19:00 UTC+3)
  InviteUtils.startCountdown('2027-10-02T19:00:00+03:00', {
    days: document.getElementById('cdDays'),
    hours: document.getElementById('cdHours'),
    minutes: document.getElementById('cdMins'),
    seconds: document.getElementById('cdSecs')
  });

  // Side A / B Switcher
  const sideBtns = document.querySelectorAll('.side-btn');
  const sideA = document.getElementById('sideA');
  const sideB = document.getElementById('sideB');
  sideBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      sideBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const isA = btn.dataset.side === 'A';
      sideA.classList.toggle('hidden', !isA);
      sideB.classList.toggle('hidden', isA);
    });
  });

  // Tracklist detail switcher
  const tracks = document.querySelectorAll('.track');
  const detailBox = document.getElementById('trackDetail');
  tracks.forEach((tr) => {
    tr.addEventListener('click', () => {
      tracks.forEach((t) => t.classList.remove('active'));
      tr.classList.add('active');
      detailBox.textContent = tr.dataset.detail;
    });
  });

  document.getElementById('calBtn').addEventListener('click', () => {
    InviteUtils.downloadICS({
      title: 'Melis & Can — Esma Sultan Yalısı',
      description: 'Melis & Can düğün akşamı — 33 RPM Özel Davet.',
      location: 'Esma Sultan Yalısı, Muallim Naci Cd. No:20, Ortaköy, İstanbul',
      startDate: '20271002T160000Z',
      endDate: '20271002T220000Z',
      filename: 'melis-can-esma-sultan.ics'
    });
    InviteUtils.showToast(toast, 'Takvim dosyası indirildi');
  });

  document.getElementById('copyBtn').addEventListener('click', async () => {
    const ok = await InviteUtils.copyText('Esma Sultan Yalısı, Muallim Naci Cd. No:20, Ortaköy, Beşiktaş / İstanbul');
    InviteUtils.showToast(toast, ok ? 'Adres kopyalandı' : 'Kopyalanamadı');
  });

  // Live B-Side Song Request & RSVP
  const reqList = document.getElementById('requestList');
  const defaults = [
    { name: 'Barış', song: 'Frank Sinatra — Fly Me to the Moon' },
    { name: 'Duru', song: 'MFÖ — Ele Güne Karşı' }
  ];
  const items = JSON.parse(localStorage.getItem('mc_vinyl_reqs') || 'null') || defaults;

  function renderReqs() {
    reqList.innerHTML = '';
    items.forEach((it, i) => {
      const li = document.createElement('li');
      const left = document.createElement('div');
      left.textContent = `B${i + 1}. ${it.song}`;
      const right = document.createElement('span');
      right.textContent = it.name;
      li.append(left, right);
      reqList.appendChild(li);
    });
  }
  renderReqs();

  document.getElementById('vinylForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('vName').value.trim();
    const song = document.getElementById('vSong').value.trim();
    if (!name || !song) return;
    items.unshift({ name, song });
    localStorage.setItem('mc_vinyl_reqs', JSON.stringify(items));
    renderReqs();
    e.target.reset();
    InviteUtils.showToast(toast, 'B-Side listesine eklendi');
  });
});
