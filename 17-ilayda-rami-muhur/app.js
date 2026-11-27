/**
 * App Logic: İlayda & Rami Wedding Invitation
 * Features: Wax Seal Opening, 9:16 Scroll Snapping, Real-time Countdown,
 * Universal Calendar (.ics/GCal), Universal Map, RSVP storage, Guestbook wishes, Heart bursts, Music Controls.
 */

document.addEventListener('DOMContentLoaded', () => {
  // DOM Elements
  const envelopeOverlay = document.getElementById('envelopeOverlay');
  const openSealBtn = document.getElementById('openSealBtn');
  const storyScroll = document.getElementById('storyScroll');
  const storySlides = document.querySelectorAll('.story-slide');
  const storyProgress = document.getElementById('storyProgress');
  const slideCounter = document.getElementById('slideCounter');
  const prevSlideBtn = document.getElementById('prevSlideBtn');
  const nextSlideBtn = document.getElementById('nextSlideBtn');
  const bgAudio = document.getElementById('bgAudio');
  const vinylPlayerBtn = document.getElementById('vinylPlayerBtn');
  const shareInviteBtn = document.getElementById('shareInviteBtn');
  const whatsappShareBtn = document.getElementById('whatsappShareBtn');
  const copyAddressBtn = document.getElementById('copyAddressBtn');
  const universalCalendarBtn = document.getElementById('universalCalendarBtn');
  const toastNotification = document.getElementById('toastNotification');
  const toastMessage = document.getElementById('toastMessage');
  const heartsBurstContainer = document.getElementById('heartsBurstContainer');
  const heartBlastBtn = document.getElementById('heartBlastBtn');
  const heartCounter = document.getElementById('heartCounter');

  let currentSlideIndex = 0;
  const totalSlides = storySlides.length;

  // ==========================================
  // 1. STORY PROGRESS BARS INITIALIZATION
  // ==========================================
  storyProgress.innerHTML = '';
  storySlides.forEach((_, idx) => {
    const segment = document.createElement('div');
    segment.className = `progress-segment ${idx === 0 ? 'active' : ''}`;
    const fill = document.createElement('div');
    fill.className = 'progress-segment-fill';
    segment.appendChild(fill);
    storyProgress.appendChild(segment);
  });

  const progressSegments = document.querySelectorAll('.progress-segment');

  function updateActiveSlide(index) {
    currentSlideIndex = index;
    slideCounter.textContent = `${index + 1} / ${totalSlides}`;

    progressSegments.forEach((seg, i) => {
      if (i <= index) {
        seg.classList.add('active');
      } else {
        seg.classList.remove('active');
      }
    });
  }

  // Detect slide scroll position
  storyScroll.addEventListener('scroll', () => {
    const scrollPos = storyScroll.scrollTop;
    const slideHeight = storyScroll.clientHeight;
    const index = Math.round(scrollPos / slideHeight);
    if (index !== currentSlideIndex && index >= 0 && index < totalSlides) {
      updateActiveSlide(index);
    }
  });

  // Prev / Next Buttons
  prevSlideBtn.addEventListener('click', () => {
    if (currentSlideIndex > 0) {
      scrollToSlide(currentSlideIndex - 1);
    }
  });

  nextSlideBtn.addEventListener('click', () => {
    if (currentSlideIndex < totalSlides - 1) {
      scrollToSlide(currentSlideIndex + 1);
    }
  });

  function scrollToSlide(index) {
    const targetSlide = storySlides[index];
    if (targetSlide) {
      targetSlide.scrollIntoView({ behavior: 'smooth' });
    }
  }

  const heroScrollIndicator = document.getElementById('heroScrollIndicator');
  if (heroScrollIndicator) {
    heroScrollIndicator.addEventListener('click', () => {
      scrollToSlide(1);
    });
  }

  // ==========================================
  // 2. AUDIO & SPINNING VINYL RECORD CONTROLS
  // ==========================================
  function playMusic() {
    if (bgAudio) {
      bgAudio.play().then(() => {
        if (vinylPlayerBtn) vinylPlayerBtn.classList.add('playing');
      }).catch(() => {
        // Autoplay policy fallback
      });
    }
  }

  function pauseMusic() {
    if (bgAudio) {
      bgAudio.pause();
      if (vinylPlayerBtn) vinylPlayerBtn.classList.remove('playing');
    }
  }

  function toggleMusic() {
    if (!bgAudio) return;
    if (bgAudio.paused) {
      playMusic();
      showToast('Telunts — Elegy çalıyor ♪');
    } else {
      pauseMusic();
      showToast('Müzik duraklatıldı');
    }
  }

  if (vinylPlayerBtn) {
    vinylPlayerBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMusic();
    });
  }

  // ==========================================
  // 3. ENVELOPE / WAX SEAL OPENING
  // ==========================================
  function openEnvelope() {
    envelopeOverlay.classList.add('opened');
    playMusic();
    triggerHeartBlast(8);
  }

  openSealBtn.addEventListener('click', openEnvelope);
  openSealBtn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openEnvelope();
    }
  });

  // ==========================================
  // 4. COUNTDOWN TIMER (11.09.2026 19:30:00 +03:00)
  // ==========================================
  const targetWeddingDate = new Date('2026-09-11T19:30:00+03:00').getTime();

  function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetWeddingDate - now;

    if (distance < 0) {
      document.getElementById('cd-days').textContent = '00';
      document.getElementById('cd-hours').textContent = '00';
      document.getElementById('cd-minutes').textContent = '00';
      document.getElementById('cd-seconds').textContent = '00';
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById('cd-days').textContent = String(days).padStart(2, '0');
    document.getElementById('cd-hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('cd-minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('cd-seconds').textContent = String(seconds).padStart(2, '0');
  }

  setInterval(updateCountdown, 1000);
  updateCountdown();

  // ==========================================
  // 5. UNIVERSAL ADD TO CALENDAR
  // ==========================================
  const eventDetails = {
    title: 'İlayda & Rami Düğün Töreni',
    description: 'İlayda Küçük ve Rami Çekiç Düğün Merasimi. Fer Diamond İskenderun.',
    location: 'Fer Diamond, Pirinçlik, Deniz 1 Sokak No 11/5, 31200 İskenderun/Hatay',
    startDate: '20260911T163000Z', // 19:30 UTC+3 -> 16:30 UTC
    endDate: '20260911T210000Z'
  };

  universalCalendarBtn.addEventListener('click', () => {
    // Generate universal .ics format (Works natively across iPhone, Android, Mac & Windows)
    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Ilayda & Rami Wedding Invitation//TR
CALSCALE:GREGORIAN
BEGIN:VEVENT
SUMMARY:${eventDetails.title}
DESCRIPTION:${eventDetails.description}
LOCATION:${eventDetails.location}
DTSTART:${eventDetails.startDate}
DTEND:${eventDetails.endDate}
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', 'ilayda-rami-dugun.ics');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Etkinlik takviminize eklendi 📅');
  });

  // ==========================================
  // 6. ADDRESS COPY
  // ==========================================
  copyAddressBtn.addEventListener('click', () => {
    const address = 'Pirinçlik, Deniz 1 Sokak No 11/5, 31200 İskenderun/Hatay';
    navigator.clipboard.writeText(address).then(() => {
      showToast('Adres kopyalandı ✓');
      const label = document.getElementById('copyBtnLabel');
      label.textContent = 'Kopyalandı!';
      setTimeout(() => {
        label.textContent = 'Adresi Kopyala';
      }, 2500);
    }).catch(() => {
      showToast('Pirinçlik, Deniz 1 Sokak No 11/5, İskenderun');
    });
  });

  // ==========================================
  // 7. DIGITAL GUESTBOOK & WISHES STREAM (FIRESTORE REALTIME)
  // ==========================================
  const wishesStream = document.getElementById('wishesStream');
  const gbAuthor = document.getElementById('gbAuthor');
  const gbNote = document.getElementById('gbNote');
  const sendGbNoteBtn = document.getElementById('sendGbNoteBtn');

  const initialWishes = [
    { author: 'Selin & Can', text: 'Bir ömür boyu yüzünüzden gülücükler eksik olmasın, çok mutlu olun! 💍✨', time: '1 saat önce' },
    { author: 'Murat & Melis', text: 'En güzel gününüzde yanınızda olacağımız için çok heyecanlıyız!', time: 'Dün' },
    { author: 'Kübra Teyze', text: 'Canım yavrularım, bir ömür mutluluklar dilerim. Nazarlardan korusun.', time: '2 gün önce' }
  ];

  function formatRelativeTime(date) {
    if (!date) return 'Az önce';
    const now = new Date();
    const diffSec = Math.floor((now - date) / 1000);
    if (diffSec < 60) return 'Az önce';
    if (diffSec < 3600) return `${Math.floor(diffSec / 60)} dakika önce`;
    if (diffSec < 86400) return `${Math.floor(diffSec / 3600)} saat önce`;
    return `${Math.floor(diffSec / 86400)} gün önce`;
  }

  function renderLocalWishes() {
    let storedWishes = initialWishes;
    try {
      const raw = localStorage.getItem('ilayda_rami_wishes');
      if (raw) storedWishes = JSON.parse(raw);
    } catch (e) {}

    wishesStream.innerHTML = '';
    storedWishes.forEach(wish => {
      const bubble = document.createElement('div');
      bubble.className = 'wish-bubble';
      bubble.innerHTML = `
        <div class="wish-header">
          <span class="wish-author">${escapeHtml(wish.author || 'Misafirimiz')}</span>
          <span class="wish-time">${escapeHtml(wish.time || 'Az önce')}</span>
        </div>
        <p class="wish-body">${escapeHtml(wish.text || wish.note || '')}</p>
      `;
      wishesStream.appendChild(bubble);
    });
  }

  function addWishToLocalStream(author, text, time = 'Az önce') {
    let storedWishes = initialWishes;
    try {
      const raw = localStorage.getItem('ilayda_rami_wishes');
      if (raw) storedWishes = JSON.parse(raw);
    } catch (e) {}
    storedWishes.unshift({ author, text, time });
    localStorage.setItem('ilayda_rami_wishes', JSON.stringify(storedWishes));
    renderLocalWishes();
  }

  // Real-time Firestore Listener
  if (window.db) {
    try {
      window.db.collection('wishes')
        .orderBy('createdAt', 'desc')
        .limit(35)
        .onSnapshot((snapshot) => {
          if (snapshot && !snapshot.empty) {
            wishesStream.innerHTML = '';
            snapshot.forEach(doc => {
              const wish = doc.data();
              if (wish.visible !== false) {
                let timeStr = 'Az önce';
                if (wish.createdAt && wish.createdAt.toDate) {
                  timeStr = formatRelativeTime(wish.createdAt.toDate());
                }
                const bubble = document.createElement('div');
                bubble.className = 'wish-bubble';
                bubble.innerHTML = `
                  <div class="wish-header">
                    <span class="wish-author">${escapeHtml(wish.author || 'Misafirimiz')}</span>
                    <span class="wish-time">${escapeHtml(timeStr)}</span>
                  </div>
                  <p class="wish-body">${escapeHtml(wish.text || wish.note || '')}</p>
                `;
                wishesStream.appendChild(bubble);
              }
            });
          } else {
            renderLocalWishes();
          }
        }, (err) => {
          console.warn('Firestore wishes fallback to local:', err);
          renderLocalWishes();
        });
    } catch (e) {
      renderLocalWishes();
    }
  } else {
    renderLocalWishes();
  }

  sendGbNoteBtn.addEventListener('click', () => {
    const author = gbAuthor.value.trim() || 'Misafirimiz';
    const note = gbNote.value.trim();

    if (!note) {
      showToast('Lütfen bir tebrik mesajı yazın ✍️');
      return;
    }

    if (window.db) {
      window.db.collection('wishes').add({
        author: author,
        text: note,
        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
        visible: true
      }).catch(err => {
        console.warn('Firestore error, falling back to local:', err);
        addWishToLocalStream(author, note, 'Şimdi');
      });
    } else {
      addWishToLocalStream(author, note, 'Şimdi');
    }

    gbNote.value = '';
    showToast('Tebrik mesajınız paylaşıldı 💌');
    triggerHeartBlast(8);
  });

  // ==========================================
  // 9. HEARTS COUNTER & BURST (FIRESTORE REALTIME)
  // ==========================================
  let heartsCount = parseInt(localStorage.getItem('ilayda_rami_heart_count') || '142', 10);
  heartCounter.textContent = heartsCount;

  if (window.db) {
    try {
      window.db.collection('reactions').doc('hearts')
        .onSnapshot((doc) => {
          if (doc && doc.exists && typeof doc.data().count === 'number') {
            heartsCount = doc.data().count;
            heartCounter.textContent = heartsCount;
          }
        }, () => {});
    } catch (e) {}
  }

  heartBlastBtn.addEventListener('click', () => {
    triggerHeartBlast(5);

    if (window.db) {
      window.db.collection('reactions').doc('hearts').set({
        count: firebase.firestore.FieldValue.increment(1)
      }, { merge: true }).catch(() => {
        heartsCount += 1;
        heartCounter.textContent = heartsCount;
      });
    } else {
      heartsCount += 1;
      heartCounter.textContent = heartsCount;
      localStorage.setItem('ilayda_rami_heart_count', heartsCount.toString());
    }
  });

  function triggerHeartBlast(count = 6) {
    const emojis = ['💖', '✨', '💍', '🥂', '🤍', '🌸'];
    for (let i = 0; i < count; i++) {
      const heart = document.createElement('div');
      heart.className = 'floating-heart-particle';
      heart.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      
      const leftPos = Math.random() * 80 + 10;
      const bottomPos = Math.random() * 20 + 20;
      const duration = (Math.random() * 1.2 + 1.6).toFixed(2);
      const delay = (Math.random() * 0.3).toFixed(2);

      heart.style.left = `${leftPos}%`;
      heart.style.bottom = `${bottomPos}%`;
      heart.style.animationDuration = `${duration}s`;
      heart.style.animationDelay = `${delay}s`;

      heartsBurstContainer.appendChild(heart);

      setTimeout(() => {
        heart.remove();
      }, (parseFloat(duration) + parseFloat(delay)) * 1000);
    }
  }

  // ==========================================
  // 10. SONG REQUEST / DJ WISHLIST (FIRESTORE REALTIME)
  // ==========================================
  const songInput = document.getElementById('songInput');
  const suggestSongBtn = document.getElementById('suggestSongBtn');
  const songAddedFeedback = document.getElementById('songAddedFeedback');

  suggestSongBtn.addEventListener('click', () => {
    const song = songInput.value.trim();
    if (!song) {
      showToast('Lütfen bir şarkı adı yazın 🎵');
      return;
    }

    if (window.db) {
      window.db.collection('song_suggestions').add({
        song: song,
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
      }).catch(err => console.warn('Firestore song error:', err));
    }

    try {
      const storedSongs = JSON.parse(localStorage.getItem('ilayda_rami_songs') || '[]');
      storedSongs.push({ song, timestamp: new Date().toISOString() });
      localStorage.setItem('ilayda_rami_songs', JSON.stringify(storedSongs));
    } catch (e) {}

    songInput.value = '';
    songAddedFeedback.classList.remove('hidden');
    showToast('Şarkı öneriniz DJ listesine iletildi 🎶');
    setTimeout(() => {
      songAddedFeedback.classList.add('hidden');
    }, 4000);
  });

  // ==========================================
  // 11. SHARING (WHATSAPP & WEB SHARE API)
  // ==========================================
  const shareText = `💍 Evleniyoruz — İlayda & Rami\n🗓 11 Eylül 2026 Cuma • 19:30\n📍 Fer Diamond, İskenderun\nSizleri de bu özel gecemizde aramızda görmekten mutluluk duyarız! ✨\n👉 Davetiyeyi görüntüleyin: `;

  function shareInvitation() {
    const shareUrl = window.location.href;
    if (navigator.share) {
      navigator.share({
        title: 'Evleniyoruz — İlayda & Rami',
        text: shareText,
        url: shareUrl
      }).catch(() => {});
    } else {
      const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText + shareUrl)}`;
      window.open(whatsappUrl, '_blank');
    }
  }

  if (shareInviteBtn) {
    shareInviteBtn.addEventListener('click', shareInvitation);
  }
  if (whatsappShareBtn) {
    whatsappShareBtn.addEventListener('click', shareInvitation);
  }

  // ==========================================
  // 12. TOAST NOTIFICATION HELPER
  // ==========================================
  let toastTimer = null;
  function showToast(msg) {
    clearTimeout(toastTimer);
    toastMessage.textContent = msg;
    toastNotification.classList.add('show');
    toastTimer = setTimeout(() => {
      toastNotification.classList.remove('show');
    }, 2800);
  }

  function escapeHtml(string) {
    return String(string)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }
});
