document.addEventListener('DOMContentLoaded', () => {
  const stage = document.getElementById('bookStage');
  // Sheets ordered 0 (cover) -> 3 (final page)
  const sheets = [0, 1, 2, 3].map((i) => stage.querySelector(`[data-sheet="${i}"]`));
  const indicator = document.getElementById('pageIndicator');
  const prevBtn = document.getElementById('prevPageBtn');
  const nextBtn = document.getElementById('nextPageBtn');
  const toast = document.getElementById('toast');

  const labels = ['KAPAK • 1 / 4', 'BÖLÜM I • 2 / 4', 'BÖLÜM II • 3 / 4', 'LCV • 4 / 4'];
  let current = 0;

  function syncUI() {
    sheets.forEach((sh, i) => {
      sh.classList.toggle('flipped', i < current);
      sh.style.transform = '';
      sh.style.zIndex = i < current ? i + 1 : sheets.length - i + 4;
    });
    indicator.textContent = labels[current];
    prevBtn.disabled = current === 0;
    nextBtn.disabled = current === sheets.length - 1;
  }

  function nextPage() {
    if (current < sheets.length - 1) {
      current++;
      syncUI();
    }
  }

  function prevPage() {
    if (current > 0) {
      current--;
      syncUI();
    }
  }

  nextBtn.addEventListener('click', nextPage);
  prevBtn.addEventListener('click', prevPage);
  document.getElementById('restartBookBtn').addEventListener('click', () => {
    current = 0;
    syncUI();
  });

  document.querySelectorAll('.curl-corner').forEach((corner) => {
    corner.addEventListener('click', (e) => {
      e.stopPropagation();
      nextPage();
    });
  });

  // Real drag-to-curl pointer gesture
  let dragging = false;
  let startX = 0;
  let activeSheet = null;
  let dragDirection = 0; // -1 = flipping forward, 1 = flipping back

  stage.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button, a, input')) return;
    startX = e.clientX;
    dragging = true;
    dragDirection = 0;
    activeSheet = null;
  });

  stage.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    const width = stage.clientWidth || 360;

    if (dx < -8 && current < sheets.length - 1) {
      dragDirection = -1;
      activeSheet = sheets[current];
      activeSheet.classList.add('dragging');
      const ratio = Math.min(1, Math.abs(dx) / (width * 0.72));
      activeSheet.style.transform = `rotateY(${-ratio * 172}deg)`;
    } else if (dx > 8 && current > 0) {
      dragDirection = 1;
      activeSheet = sheets[current - 1];
      activeSheet.classList.add('dragging');
      activeSheet.style.zIndex = 20;
      const ratio = Math.min(1, dx / (width * 0.72));
      activeSheet.style.transform = `rotateY(${-172 + ratio * 172}deg)`;
    }
  });

  function endDrag(e) {
    if (!dragging) return;
    dragging = false;
    const dx = e.clientX - startX;
    const threshold = (stage.clientWidth || 360) * 0.22;

    if (activeSheet) {
      activeSheet.classList.remove('dragging');
      activeSheet.style.transform = '';
    }

    if (dragDirection === -1 && dx < -threshold) {
      nextPage();
    } else if (dragDirection === 1 && dx > threshold) {
      prevPage();
    } else {
      syncUI();
    }
    activeSheet = null;
  }

  stage.addEventListener('pointerup', endDrag);
  stage.addEventListener('pointercancel', endDrag);

  syncUI();

  // Countdown (16 Oct 2027 18:30 UTC+3)
  InviteUtils.startCountdown('2027-10-16T18:30:00+03:00', {
    days: document.getElementById('cdDays'),
    hours: document.getElementById('cdHours'),
    minutes: document.getElementById('cdMins'),
    seconds: document.getElementById('cdSecs')
  });

  document.getElementById('calBtn').addEventListener('click', () => {
    InviteUtils.downloadICS({
      title: 'İpek & Tuna — Beykoz Kundura',
      description: 'İpek & Tuna düğün akşamı — Beykoz Kundura.',
      location: 'Beykoz Kundura, Yalıköy Mah. Süreyya İlmen Cd. No:1, Beykoz / İstanbul',
      startDate: '20271016T153000Z',
      endDate: '20271016T223000Z',
      filename: 'ipek-tuna-dugun.ics'
    });
    InviteUtils.showToast(toast, 'Takvim dosyası indirildi');
  });

  let statusVal = 'Geliyorum!';
  const opts = document.querySelectorAll('.bk-opt');
  opts.forEach((o) => o.addEventListener('click', () => {
    opts.forEach((x) => x.classList.remove('active'));
    o.classList.add('active');
    statusVal = o.dataset.v;
  }));

  const form = document.getElementById('bookForm');
  const confirmEl = document.getElementById('bkConfirm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('bkName').value.trim();
    if (!name) return;
    localStorage.setItem('it_book_rsvp', JSON.stringify({ name, statusVal }));
    confirmEl.textContent = `✓ Harika ${name}, "${statusVal}" notunu kaydettik.`;
    confirmEl.classList.remove('hidden');
    InviteUtils.showToast(toast, 'Sayfa imzalandı');
  });
});
