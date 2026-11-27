document.addEventListener('DOMContentLoaded', () => {
  const stage = document.getElementById('vellumStage');
  const sheet = document.getElementById('vellumSheet');
  const slider = document.getElementById('vellumSlider');
  const tapBtn = document.getElementById('vellumTapBtn');
  const toast = document.getElementById('toast');

  function revealInvitation() {
    sheet.classList.add('sliding-out');
    setTimeout(() => {
      stage.classList.add('revealed');
    }, 420);
  }

  slider.addEventListener('input', () => {
    const val = Number(slider.value);
    sheet.style.transform = `translateX(${val * 0.85}%)`;
    if (val >= 72) {
      revealInvitation();
    }
  });

  tapBtn.addEventListener('click', revealInvitation);

  // Live Countdown (21 Aug 2027 18:00 UTC+3)
  InviteUtils.startCountdown('2027-08-21T18:00:00+03:00', {
    days: document.getElementById('cdDays'),
    hours: document.getElementById('cdHours'),
    minutes: document.getElementById('cdMins'),
    seconds: document.getElementById('cdSecs')
  });

  // Calendar Export
  document.getElementById('calBtn').addEventListener('click', () => {
    InviteUtils.downloadICS({
      title: 'Mina & Deniz — Urla Kır Düğünü',
      description: 'Mina Kaya & Deniz Demir düğün akşamı — Od Urla Bağ Evi.',
      location: 'Od Urla, Rüstem Mah. Süt Pınarı Mevkii, Urla / İzmir',
      startDate: '20270821T150000Z',
      endDate: '20270821T210000Z',
      filename: 'mina-deniz-urla.ics'
    });
    InviteUtils.showToast(toast, 'Takvim dosyası indirildi');
  });

  // Copy Address
  document.getElementById('copyBtn').addEventListener('click', async () => {
    const ok = await InviteUtils.copyText('Od Urla Bağ Evi, Rüstem Mah. Süt Pınarı Mevkii, Urla / İzmir');
    InviteUtils.showToast(toast, ok ? 'Adres kopyalandı' : 'Kopyalanamadı');
  });

  // Gentle Web Audio Harmonic Ambient Pad (zero external audio files)
  let audioCtx = null;
  let padNodes = null;
  const ambientBtn = document.getElementById('ambientBtn');

  function startPad() {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const master = audioCtx.createGain();
    master.gain.setValueAtTime(0.001, audioCtx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.06, audioCtx.currentTime + 1.4);
    master.connect(audioCtx.destination);

    // Warm Dmaj7 chord frequencies
    const freqs = [293.66, 369.99, 440.0, 554.37];
    const oscs = freqs.map((f) => {
      const osc = audioCtx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = f;
      osc.connect(master);
      osc.start();
      return osc;
    });
    padNodes = { master, oscs };
  }

  function stopPad() {
    if (!padNodes || !audioCtx) return;
    padNodes.master.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.5);
    const ctxRef = audioCtx;
    setTimeout(() => {
      padNodes.oscs.forEach((o) => { try { o.stop(); } catch (_) {} });
      ctxRef.close();
      padNodes = null;
      audioCtx = null;
    }, 550);
  }

  ambientBtn.addEventListener('click', () => {
    if (!padNodes) {
      startPad();
      ambientBtn.classList.add('active');
      ambientBtn.textContent = 'Ses: Açık';
    } else {
      stopPad();
      ambientBtn.classList.remove('active');
      ambientBtn.textContent = 'Ses: Kapalı';
    }
  });

  // Wish Wall (seeded with 2 elegant sample notes + localStorage)
  const defaultWishes = [
    { author: 'Ece & Kaan', text: 'Zeytin ağaçları gibi köklü, hep güneşli bir ömür dileriz.' },
    { author: 'Selin', text: 'Urla’da o akşam yanınızda olmak için gün sayıyorum.' }
  ];

  const wishWall = document.getElementById('wishWall');
  const saved = JSON.parse(localStorage.getItem('md_botanik_wishes') || 'null') || defaultWishes;

  function renderWishes(items) {
    wishWall.innerHTML = '';
    items.forEach((item) => {
      const card = document.createElement('div');
      card.className = 'wish-card';
      const p = document.createElement('p');
      p.textContent = `“${item.text}”`;
      const small = document.createElement('small');
      small.textContent = `— ${item.author}`;
      card.append(p, small);
      wishWall.appendChild(card);
    });
  }

  renderWishes(saved);

  document.getElementById('wishForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const author = document.getElementById('wishAuthor').value.trim();
    const text = document.getElementById('wishText').value.trim();
    if (!author || !text) return;

    saved.unshift({ author, text });
    localStorage.setItem('md_botanik_wishes', JSON.stringify(saved));
    renderWishes(saved);
    e.target.reset();
    InviteUtils.showToast(toast, 'Dileğiniz panoya eklendi');
  });
});
