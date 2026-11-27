document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('scratchCanvas');
  const box = document.getElementById('scratchBox');
  const revealAllBtn = document.getElementById('revealAllBtn');
  const toast = document.getElementById('toast');
  const ctx = canvas.getContext('2d', { willReadFrequently: true });

  let isDrawing = false;
  let cleared = false;

  function initFoil() {
    const rect = box.getBoundingClientRect();
    canvas.width = Math.max(300, Math.round(rect.width));
    canvas.height = Math.max(180, Math.round(rect.height));

    // Metallic champagne-gold gradient foil
    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, '#DFC48E');
    grad.addColorStop(0.35, '#C39C5E');
    grad.addColorStop(0.65, '#E9D4A6');
    grad.addColorStop(1, '#B3894A');
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle shimmer grain lines
    ctx.strokeStyle = 'rgba(255,255,255,0.16)';
    ctx.lineWidth = 1;
    for (let i = -canvas.height; i < canvas.width; i += 14) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + canvas.height, canvas.height);
      ctx.stroke();
    }

    // Center prompt on foil
    ctx.fillStyle = '#3B2C17';
    ctx.font = '600 13px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('✦  PARMAĞINLA KAZI  ✦', canvas.width / 2, canvas.height / 2 + 4);
  }

  initFoil();

  function scratchAt(clientX, clientY) {
    if (cleared) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 26, 0, Math.PI * 2);
    ctx.fill();
  }

  function checkProgress() {
    if (cleared) return;
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let transparent = 0;
    const step = 16;
    let total = 0;
    for (let i = 3; i < data.length; i += 4 * step) {
      total++;
      if (data[i] === 0) transparent++;
    }
    if (transparent / total > 0.42) {
      clearFoil();
    }
  }

  function clearFoil() {
    if (cleared) return;
    cleared = true;
    canvas.classList.add('cleared');
    revealAllBtn.textContent = '30 Ekim 2027’de görüşürüz! ✦';
    InviteUtils.showToast(toast, 'Tarih ortaya çıktı! ✦');
  }

  canvas.addEventListener('pointerdown', (e) => {
    isDrawing = true;
    canvas.setPointerCapture(e.pointerId);
    scratchAt(e.clientX, e.clientY);
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!isDrawing) return;
    scratchAt(e.clientX, e.clientY);
  });

  canvas.addEventListener('pointerup', () => {
    if (!isDrawing) return;
    isDrawing = false;
    checkProgress();
  });

  revealAllBtn.addEventListener('click', clearFoil);

  // Countdown (30 Oct 2027 19:00 UTC+3)
  InviteUtils.startCountdown('2027-10-30T19:00:00+03:00', {
    days: document.getElementById('cdDays'),
    hours: document.getElementById('cdHours'),
    minutes: document.getElementById('cdMins'),
    seconds: document.getElementById('cdSecs')
  });

  document.getElementById('calBtn').addEventListener('click', () => {
    InviteUtils.downloadICS({
      title: 'Naz & Kerem — Bosphorus Palace',
      description: 'Naz & Kerem düğün akşamı — Bosphorus Palace Hotel.',
      location: 'Bosphorus Palace Hotel, Beylerbeyi, Üsküdar / İstanbul',
      startDate: '20271030T160000Z',
      endDate: '20271030T223000Z',
      filename: 'naz-kerem-dugun.ics'
    });
    InviteUtils.showToast(toast, 'Takvim indirildi');
  });

  let status = 'Geliyorum!';
  const opts = document.querySelectorAll('.sc-opt');
  opts.forEach((o) => o.addEventListener('click', () => {
    opts.forEach((x) => x.classList.remove('active'));
    o.classList.add('active');
    status = o.dataset.v;
  }));

  const form = document.getElementById('scratchForm');
  const confirmEl = document.getElementById('scConfirm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('scName').value.trim();
    if (!name) return;
    localStorage.setItem('nk_scratch_rsvp', JSON.stringify({ name, status }));
    confirmEl.textContent = `✓ Süper ${name}, "${status}" yanıtını aldık.`;
    confirmEl.classList.remove('hidden');
    InviteUtils.showToast(toast, 'Yanıtın kaydedildi');
  });
});
