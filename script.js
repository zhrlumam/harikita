/* ═══════════════════════════════════════════════════════════
   HARI KITA ❤️ — Main JavaScript
   ═══════════════════════════════════════════════════════════ */

'use strict';

/* ─── CONFIG ──────────────────────────────────────────────── */
// 🔧 UBAH TANGGAL JADIAN DI SINI (format: YYYY, M-1, D)
const START_DATE = new Date(2026, 2, 29); // 29 Maret 2026

// 🔧 UBAH NOMOR WHATSAPP KAMU DI SINI (gunakan kode negara, tanpa tanda +)
const WA_NUMBER = "6285798957292";

// 🎵 PLAYLIST — Lagu-lagu kita
const SONGS = [
  {
    name: "Drop Dead",
    artist: "Olivia Rodrigo",
    src: "drop_dead.mp3",
    fallback: "https://archive.org/download/lp_the-nocturnes_arthur-rubinstein-frdric-chopin/disc1/01.02.%20Op.%209%2C%20No.%202.mp3",
    spotify: "https://open.spotify.com/search/Drop%20Dead%20Olivia%20Rodrigo",
  },
  {
    name: "Suka",
    artist: "Tulus",
    src: "suka.mp3",
    fallback: "https://archive.org/download/lp_the-nocturnes_arthur-rubinstein-frdric-chopin/disc1/01.01.%20Op.%209%2C%20No.%201.mp3",
    spotify: "https://open.spotify.com/search/Suka%20Tulus",
  },
  {
    name: "About You",
    artist: "The 1975",
    src: "about_you.mp3",
    fallback: "https://archive.org/download/lp_the-nocturnes_arthur-rubinstein-frdric-chopin/disc2/04.01.%20Op.%2055%2C%20No.%201.mp3",
    spotify: "https://open.spotify.com/search/About%20You%20The%201975",
  },
  {
    name: "Bayangkan Jika Kita Tidak Menyerah",
    artist: "Hindia",
    src: "bayangkan.mp3",
    fallback: "https://archive.org/download/lp_the-nocturnes_arthur-rubinstein-frdric-chopin/disc1/01.02.%20Op.%209%2C%20No.%202.mp3",
    spotify: "https://open.spotify.com/search/Bayangkan%20Jika%20Kita%20Tidak%20Menyerah%20Hindia",
  },
  {
    name: "Cincin",
    artist: "Hindia",
    src: "cincin.mp3",
    fallback: "https://archive.org/download/lp_the-nocturnes_arthur-rubinstein-frdric-chopin/disc1/01.01.%20Op.%209%2C%20No.%201.mp3",
    spotify: "https://open.spotify.com/search/Cincin%20Hindia",
  },
];

// Gallery images list
const GALLERY_IMGS = [
  'couple_hero.jpeg',
  'memory1.jpeg',
  'memory2.jpeg',
  'memory3.JPG',
  'memory4.jpeg',
  'memory5.jpeg',
];

// Daily messages — changes based on relationship day count
const DAILY_MESSAGES = [
  "Hari ini aku masih memilihmu, sama seperti hari pertama aku menaruh harap.",
  "Setiap pagi yang kumulai, kehadiranmu adalah rasa syukur pertama yang terlintas.",
  "Mencintaimu bukanlah sebuah pilihan yang dipaksakan, melainkan keteduhan yang tumbuh secara alami.",
  "Bersamamu, perjalanan hidup yang biasa saja berubah menjadi rangkaian kisah yang penuh makna.",
  "Aku tidak pernah memimpikan tempat yang sempurna, karena bersamamu adalah definisi rumah bagiku.",
  "Terima kasih telah bersabar dengan kekuranganku, dan selalu memilihku di setiap putaran hari.",
  "Jika waktu dapat kuputar kembali, aku akan tetap mencari jalan yang menuntunku kepadamu.",
  "Kamu adalah bait terindah dalam buku kehidupan yang sedang kita tulis bersama.",
  "Kehadiranmu di hidupku adalah salah satu bentuk kebaikan semesta yang paling nyata.",
  "Dengan bersamamu, setiap beban terasa lebih ringan dan dunia terasa jauh lebih ramah.",
  "Aku bersyukur, di antara jutaan persimpangan jalan, langkah kita dipertemukan di titik yang sama.",
  "Kasih sayangmu adalah tempat teduh terbaik yang selalu ingin kujaga dengan sepenuh hati.",
  "Melihat senyum di wajahmu adalah kebahagiaan terbesar yang membuat hidupku terasa sangat berarti."
];

// Secret letter content
const SECRET_LETTER = `Untuk kamu yang paling berharga,

Mungkin kata-kata tidak akan pernah cukup untuk menggambarkan perasaan ini. Namun, website sederhana ini adalah caraku untuk mengabadikan setiap rasa syukur dan memori indah yang telah kita lalui.

Sejak awal langkah kita dipertemukan, ada sesuatu yang tenang dan berbeda dalam dirimu. Kamu bukan sekadar seseorang yang singgah untuk menemani hari-hariku, melainkan sosok yang memberi arti baru bagi hidupku.

Di saat-saat dunia terasa begitu bising dan melelahkan, pesan singkat atau senyuman darimu selalu berhasil menjadi penenang. Kamu adalah tempat pulang yang selalu kubutuhkan di penghujung hari yang panjang.

Aku tahu perjalanan kita tidak akan selalu mudah. Namun, aku berjanji untuk terus belajar mendampingimu, tumbuh bersamamu, dan tidak akan pernah lelah bersyukur atas kehadiranmu.

Terima kasih telah menjadi bagian terindah dalam hidupku. Terima kasih telah mencintaiku dengan caramu yang hangat.

Dengan ketulusan terdalam,`;

/* ═══════════════════════════════════════════════════════════
   STATE
   ═══════════════════════════════════════════════════════════ */
let musicStarted = false;
let currentSongIdx = 0;
let isPlaying = false;
let lightboxIdx = 0;
let fcIdx = 0;
const totalFc = 8;

/* ═══════════════════════════════════════════════════════════
   INTRO POPUP
   ═══════════════════════════════════════════════════════════ */
function startJourney() {
  const overlay = document.getElementById('intro-overlay');
  overlay.classList.add('fade-out');
  setTimeout(() => overlay.style.display = 'none', 900);

  // Start music
  initMusic();
  playMusic();

  // Show music player
  setTimeout(() => {
    document.getElementById('music-player').classList.remove('hidden');
  }, 600);
}

function startJourneyFromHero() {
  // If intro is still showing, dismiss it
  const overlay = document.getElementById('intro-overlay');
  if (!overlay.classList.contains('fade-out') && overlay.style.display !== 'none') {
    overlay.classList.add('fade-out');
    setTimeout(() => overlay.style.display = 'none', 900);
  }

  // Start music
  if (!musicStarted) {
    initMusic();
    playMusic();
    document.getElementById('music-player').classList.remove('hidden');
  }

  // Smooth scroll to counter
  document.getElementById('counter').scrollIntoView({ behavior: 'smooth' });
}

/* ═══════════════════════════════════════════════════════════
   MUSIC PLAYER
   ═══════════════════════════════════════════════════════════ */
function initAutoplayOnInteraction() {
  const startPlay = () => {
    if (!musicStarted) {
      initMusic();
      playMusic();
      const player = document.getElementById('music-player');
      if (player) player.classList.remove('hidden');
    } else if (!isPlaying) {
      playMusic();
    }
  };

  document.addEventListener('click', startPlay);
  document.addEventListener('touchstart', startPlay);
  document.addEventListener('scroll', startPlay);

  const audio = document.getElementById('bg-audio');
  if (audio) {
    audio.addEventListener('playing', () => {
      document.removeEventListener('click', startPlay);
      document.removeEventListener('touchstart', startPlay);
      document.removeEventListener('scroll', startPlay);
    });
  }
  
  // Try immediate autoplay (some environments allow it)
  setTimeout(() => {
    if (!musicStarted) {
      initMusic();
      playMusic();
      // On direct autoplay, also reveal the player after a short delay
      setTimeout(() => {
        const player = document.getElementById('music-player');
        if (player) player.classList.remove('hidden');
      }, 1000);
    }
  }, 500);
}

function initMusic() {
  if (musicStarted) return;
  musicStarted = true;
  loadSong(currentSongIdx);
}

function loadSong(idx) {
  const audio = document.getElementById('bg-audio');
  const song = SONGS[idx];

  document.getElementById('song-name').textContent = song.name;
  document.querySelector('.song-artist').textContent = '— ' + song.artist;

  const spotifyBtn = document.getElementById('spotify-btn');
  if (spotifyBtn && song.spotify) {
    spotifyBtn.href = song.spotify;
  }

  // Hapus listener error sebelumnya
  audio.onerror = null;

  if (song.src) {
    audio.src = song.src;
    
    // Set fallback otomatis jika file lokal tidak ditemukan (error 404)
    audio.onerror = () => {
      console.log(`Gagal memuat audio lokal "${song.src}". Menggunakan streaming online...`);
      if (song.fallback) {
        audio.onerror = null; // Mencegah loop jika offline fallback juga bermasalah
        audio.src = song.fallback;
        if (isPlaying) {
          audio.play().catch(err => console.log("Playback fallback diblokir:", err));
        }
      }
    };
  } else {
    // No src — just show the name (demo mode)
    audio.src = '';
  }

  audio.volume = parseFloat(document.getElementById('volume-slider').value) || 0.7;
  audio.onended = () => nextSong();
}

function playMusic() {
  const audio = document.getElementById('bg-audio');
  if (audio.src && audio.src !== window.location.href) {
    audio.play().then(() => {
      isPlaying = true;
      updatePlayerUI();
    }).catch((err) => {
      console.log("Autoplay blocked or play failed:", err);
      isPlaying = false;
      updatePlayerUI();
    });
  } else {
    // Demo mode: just animate the disc
    isPlaying = true;
    updatePlayerUI();
  }
}

function pauseMusic() {
  const audio = document.getElementById('bg-audio');
  audio.pause();
  isPlaying = false;
  updatePlayerUI();
}

function togglePlay() {
  if (isPlaying) {
    pauseMusic();
  } else {
    playMusic();
  }
}

function nextSong() {
  currentSongIdx = (currentSongIdx + 1) % SONGS.length;
  loadSong(currentSongIdx);
  if (isPlaying) playMusic();
}

function prevSong() {
  currentSongIdx = (currentSongIdx - 1 + SONGS.length) % SONGS.length;
  loadSong(currentSongIdx);
  if (isPlaying) playMusic();
}

function playSongByName(name) {
  const idx = SONGS.findIndex(s => s.name === name);
  if (idx === -1) return;
  currentSongIdx = idx;
  loadSong(currentSongIdx);

  // Make sure music is started and player visible
  if (!musicStarted) {
    musicStarted = true;
  }
  document.getElementById('music-player').classList.remove('hidden');
  playMusic();

  // Visual feedback: highlight the active song card
  document.querySelectorAll('.uk-song-card').forEach((card, i) => {
    card.classList.remove('uk-song-active');
  });
  const cards = document.querySelectorAll('.uk-song-card');
  if (cards[idx]) cards[idx].classList.add('uk-song-active');
}

function setVolume(val) {
  document.getElementById('bg-audio').volume = parseFloat(val);
  // Update visual fill
  const pct = val * 100;
  document.getElementById('volume-slider').style.background =
    `linear-gradient(to right, #e8798a ${pct}%, #e8ddd0 ${pct}%)`;
}

function updatePlayerUI() {
  const disc = document.querySelector('.music-disc');
  const btn = document.getElementById('play-pause-btn');
  if (isPlaying) {
    disc.classList.add('spinning');
    btn.innerHTML = '<i data-lucide="pause" class="icon-ctrl"></i>';
    btn.title = 'Pause';
  } else {
    disc.classList.remove('spinning');
    btn.innerHTML = '<i data-lucide="play" class="icon-ctrl"></i>';
    btn.title = 'Play';
  }
  // Re-init lucide for the new icon
  if (window.lucide) lucide.createIcons();
}

/* ═══════════════════════════════════════════════════════════
   COUNTER
   ═══════════════════════════════════════════════════════════ */
function updateCounter() {
  const now = new Date();
  const diff = now - START_DATE;

  if (diff < 0) return;

  const totalSeconds = Math.floor(diff / 1000);
  const seconds = totalSeconds % 60;
  const totalMinutes = Math.floor(totalSeconds / 60);
  const minutes = totalMinutes % 60;
  const totalHours = Math.floor(totalMinutes / 60);
  const hours = totalHours % 24;
  const days = Math.floor(totalHours / 24);

  animateCount('c-days', days, true);
  animateCount('c-hours', hours, false);
  animateCount('c-minutes', minutes, false);
  animateCount('c-seconds', seconds, false);
  document.getElementById('counter-days-big').textContent = days.toLocaleString();
}

const prevValues = {};
function animateCount(id, val, big) {
  const el = document.getElementById(id);
  if (!el) return;

  const prev = prevValues[id];
  if (prev !== val) {
    el.style.transform = 'translateY(-8px)';
    el.style.opacity = '0.5';
    setTimeout(() => {
      el.textContent = big ? val.toLocaleString() : String(val).padStart(2, '0');
      el.style.transform = 'translateY(0)';
      el.style.opacity = '1';
    }, 150);
    prevValues[id] = val;
  }
}

/* ═══════════════════════════════════════════════════════════
   QUOTE CAROUSEL (AUTO-ROTATING DAILY MESSAGES)
   ═══════════════════════════════════════════════════════════ */
let qcCurrentIdx = 0;
let qcTimer = null;

function initQuoteCarousel() {
  const el = document.getElementById('daily-msg');
  const dotsEl = document.getElementById('qc-dots');
  if (!el || !dotsEl) return;

  // Build dots
  dotsEl.innerHTML = DAILY_MESSAGES.map((_, i) =>
    `<span class="qc-dot${i === 0 ? ' active' : ''}" onclick="selectQuote(${i})"></span>`
  ).join('');

  // Start from today's index
  const diff = new Date() - START_DATE;
  const days = Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)));
  qcCurrentIdx = days % DAILY_MESSAGES.length;

  showQuote(qcCurrentIdx);
  startQuoteTimer();
}

function startQuoteTimer() {
  if (qcTimer) clearInterval(qcTimer);
  qcTimer = setInterval(() => {
    qcCurrentIdx = (qcCurrentIdx + 1) % DAILY_MESSAGES.length;
    showQuote(qcCurrentIdx);
  }, 6000);
}

function selectQuote(idx) {
  showQuote(idx);
  startQuoteTimer();
}

function showQuote(idx) {
  const el = document.getElementById('daily-msg');
  const dots = document.querySelectorAll('.qc-dot');
  if (!el) return;

  // Fade out
  el.style.opacity = '0';
  el.style.transform = 'translateY(8px)';

  setTimeout(() => {
    qcCurrentIdx = idx;
    el.textContent = '\u201c' + DAILY_MESSAGES[idx] + '\u201d';
    // Fade in
    el.style.opacity = '1';
    el.style.transform = 'translateY(0)';
    dots.forEach((d, i) => d.classList.toggle('active', i === idx));
  }, 350);
}

function setDailyMessage() {
  // Legacy alias — now handled by initQuoteCarousel
  initQuoteCarousel();
}

/* ═══════════════════════════════════════════════════════════
   GALLERY / LIGHTBOX
   ═══════════════════════════════════════════════════════════ */
function openLightbox(idx) {
  lightboxIdx = idx;
  renderLightbox();
  document.getElementById('lightbox').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function renderLightbox() {
  document.getElementById('lb-img').src = GALLERY_IMGS[lightboxIdx];
}

function closeLightbox() {
  document.getElementById('lightbox').classList.add('hidden');
  document.body.style.overflow = '';
}

function lbPrev() {
  lightboxIdx = (lightboxIdx - 1 + GALLERY_IMGS.length) % GALLERY_IMGS.length;
  renderLightbox();
}

function lbNext() {
  lightboxIdx = (lightboxIdx + 1) % GALLERY_IMGS.length;
  renderLightbox();
}

/* ═══════════════════════════════════════════════════════════
   FLASHCARD
   ═══════════════════════════════════════════════════════════ */
function renderFlashcards() {
  const track = document.getElementById('flashcard-track');
  const cards = track.querySelectorAll('.flashcard');
  cards.forEach((card, i) => {
    card.style.transform = `translateX(calc(${(i - fcIdx) * 100}% + ${(i - fcIdx) * 1.5}rem))`;
    card.style.transition = 'transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
  });

  // Update dots
  const dots = document.querySelectorAll('.fc-dot');
  dots.forEach((dot, i) => dot.classList.toggle('active', i === fcIdx));
}

function fcNext() {
  if (fcIdx < totalFc - 1) {
    fcIdx++;
    renderFlashcards();
  }
}

function fcPrev() {
  if (fcIdx > 0) {
    fcIdx--;
    renderFlashcards();
  }
}

function buildFcDots() {
  const dotsEl = document.getElementById('fc-dots');
  if (!dotsEl) return;
  for (let i = 0; i < totalFc; i++) {
    const dot = document.createElement('div');
    dot.className = 'fc-dot' + (i === 0 ? ' active' : '');
    dot.onclick = () => { fcIdx = i; renderFlashcards(); };
    dotsEl.appendChild(dot);
  }
}

// Touch/swipe for flashcards
function initFlashcardSwipe() {
  const track = document.getElementById('flashcard-track');
  if (!track) return;
  let startX = 0;
  track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - startX;
    if (dx < -50) fcNext();
    else if (dx > 50) fcPrev();
  });
}

/* ════════════════════════════════════════════════════════════
   BUCKET LIST
   ════════════════════════════════════════════════════════════ */
function toggleBucket(el) {
  if (el.classList.contains('done')) return;
  const isChecked = el.classList.toggle('checked');
  const checkEl = el.querySelector('.bucket-check');
  if (isChecked) {
    checkEl.innerHTML = '<i data-lucide="check" class="icon-check"></i>';
  } else {
    checkEl.innerHTML = '<i data-lucide="circle" class="icon-check"></i>';
  }
  // Re-render lucide for new icon
  if (window.lucide) lucide.createIcons();
  updateBucketProgress();
}

function updateBucketProgress() {
  const grid = document.getElementById('bucket-grid');
  if (!grid) return;
  const items = grid.querySelectorAll('.bucket-item');
  const total = items.length;
  let done = 0;
  items.forEach(item => {
    if (item.classList.contains('done') || item.classList.contains('checked')) done++;
  });
  const pct = Math.round((done / total) * 100);
  const bar = document.getElementById('bucket-bar');
  const label = document.getElementById('bucket-label');
  if (bar) bar.style.width = pct + '%';
  if (label) label.textContent = `${done} dari ${total} tercapai — ${pct}%`;
}

/* ═══════════════════════════════════════════════════════════
   SECRET LETTER — TYPING ANIMATION
   ═══════════════════════════════════════════════════════════ */
let letterTypingTimeout = null;
let letterTypingDone = false;

function openLetter() {
  const modal = document.getElementById('letter-modal');
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';

  // Set date
  const dateEl = document.getElementById('letter-date');
  if (dateEl) {
    dateEl.textContent = new Date().toLocaleDateString('id-ID', {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });
  }

  if (!letterTypingDone) {
    typeLetterText();
  }
}

function closeLetter() {
  document.getElementById('letter-modal').classList.add('hidden');
  document.body.style.overflow = '';
}

function typeLetterText() {
  const el = document.getElementById('letter-text');
  if (!el) return;
  el.innerHTML = '';

  const text = SECRET_LETTER;
  let i = 0;
  const speed = 28; // ms per char

  const cursor = document.createElement('span');
  cursor.className = 'cursor';
  el.appendChild(cursor);

  function type() {
    if (i < text.length) {
      cursor.insertAdjacentText('beforebegin', text[i]);
      i++;
      letterTypingTimeout = setTimeout(type, speed);
    } else {
      cursor.remove();
      letterTypingDone = true;
    }
  }
  type();
}

/* ═══════════════════════════════════════════════════════════
   HERO PARTICLES
   ═══════════════════════════════════════════════════════════ */
function initHeroParticles() {
  const container = document.getElementById('hero-particles');
  if (!container) return;
  const count = 25;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'hero-particle';
    const size = Math.random() * 6 + 2;
    p.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${Math.random() * 100}%;
      animation-duration: ${Math.random() * 15 + 10}s;
      animation-delay: -${Math.random() * 20}s;
      opacity: ${Math.random() * 0.5 + 0.1};
    `;
    container.appendChild(p);
  }
}

/* ═══════════════════════════════════════════════════════════
   STARFIELD CANVAS
   ═══════════════════════════════════════════════════════════ */
function initStars() {
  const canvas = document.getElementById('stars-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let stars = [];
  let W, H;

  function resize() {
    W = canvas.width = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
    createStars();
  }

  function createStars() {
    stars = [];
    const count = Math.floor((W * H) / 3000);
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.8 + 0.2,
        alpha: Math.random(),
        speed: Math.random() * 0.3 + 0.05,
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        twinkleDir: Math.random() > 0.5 ? 1 : -1,
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    stars.forEach(s => {
      s.alpha += s.twinkleSpeed * s.twinkleDir;
      if (s.alpha >= 1 || s.alpha <= 0.1) s.twinkleDir *= -1;
      s.y -= s.speed;
      if (s.y < 0) { s.y = H; s.x = Math.random() * W; }

      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,230,${s.alpha})`;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener('resize', resize);
  draw();

  // Add shooting stars occasionally
  function shootingStar() {
    const x = Math.random() * W;
    const y = Math.random() * H * 0.5;
    let progress = 0;
    const angle = Math.PI / 6; // 30 degrees
    const len = 150;

    function animShoot() {
      if (progress > 1) {
        setTimeout(shootingStar, Math.random() * 8000 + 4000);
        return;
      }
      ctx.beginPath();
      ctx.moveTo(x + Math.cos(angle) * len * (progress - 0.1), y + Math.sin(angle) * len * (progress - 0.1));
      ctx.lineTo(x + Math.cos(angle) * len * progress, y + Math.sin(angle) * len * progress);
      const grad = ctx.createLinearGradient(
        x + Math.cos(angle) * len * (progress - 0.1),
        y + Math.sin(angle) * len * (progress - 0.1),
        x + Math.cos(angle) * len * progress,
        y + Math.sin(angle) * len * progress
      );
      grad.addColorStop(0, 'transparent');
      grad.addColorStop(1, 'rgba(255,255,200,0.8)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2;
      ctx.stroke();
      progress += 0.04;
      requestAnimationFrame(animShoot);
    }
    animShoot();
  }
  setTimeout(shootingStar, 2000);
}

/* ═══════════════════════════════════════════════════════════
   SCROLL ANIMATIONS (AOS)
   ═══════════════════════════════════════════════════════════ */
function initAOS() {
  const els = document.querySelectorAll('[data-aos]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.aosDelay || 0;
        setTimeout(() => entry.target.classList.add('aos-visible'), delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  els.forEach((el, i) => {
    el.dataset.aosDelay = (i % 4) * 100;
    observer.observe(el);
  });
}

/* ═══════════════════════════════════════════════════════════
   KEYBOARD SUPPORT
   ═══════════════════════════════════════════════════════════ */
document.addEventListener('keydown', e => {
  const lb = document.getElementById('lightbox');
  if (!lb.classList.contains('hidden')) {
    if (e.key === 'ArrowLeft') lbPrev();
    if (e.key === 'ArrowRight') lbNext();
    if (e.key === 'Escape') closeLightbox();
  }

  const modal = document.getElementById('letter-modal');
  if (!modal.classList.contains('hidden') && e.key === 'Escape') closeLetter();
});

/* ═══════════════════════════════════════════════════════════
   SCROLL TO TOP
   ═══════════════════════════════════════════════════════════ */
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ════════════════════════════════════════════════════════════
   FLOATING NAV + ACTIVE SECTION TRACKING
   ════════════════════════════════════════════════════════════ */
function initFloatingNav() {
  const nav = document.getElementById('float-nav');
  if (!nav) return;

  const sections = ['counter','timeline','gallery','reasons','bucketlist','interactive-zone','untuk-kita','secret-letter','closing'];
  const navLinks = {
    'counter':          document.getElementById('nav-counter'),
    'timeline':         document.getElementById('nav-timeline'),
    'gallery':          document.getElementById('nav-gallery'),
    'reasons':          document.getElementById('nav-reasons'),
    'bucketlist':       document.getElementById('nav-bucket'),
    'interactive-zone': document.getElementById('nav-interactive'),
    'untuk-kita':       document.getElementById('nav-untuk'),
    'secret-letter':    document.getElementById('nav-letter'),
  };

  let heroVisible = true;
  const heroObs = new IntersectionObserver(entries => {
    heroVisible = entries[0].isIntersecting;
    if (heroVisible) {
      nav.classList.remove('visible');
    } else {
      nav.classList.add('visible');
    }
  }, { threshold: 0.1 });
  const hero = document.getElementById('hero');
  if (hero) heroObs.observe(hero);

  // Active section highlight
  const sectionObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Remove all active
        Object.values(navLinks).forEach(l => l && l.classList.remove('nav-active'));
        const link = navLinks[entry.target.id];
        if (link) link.classList.add('nav-active');
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el) sectionObs.observe(el);
  });
}

/* ════════════════════════════════════════════════════════════
   AMBIENT FLOATING HEARTS (when playing)
   ════════════════════════════════════════════════════════════ */
const HEART_SVG = `<svg viewBox="0 0 24 24" fill="currentColor" style="width:100%;height:100%"><path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z"/></svg>`;

function spawnAmbientHeart() {
  if (!isPlaying) return;
  const el = document.createElement('div');
  el.className = 'ambient-heart';
  const size = (0.7 + Math.random() * 0.7);
  const colors = ['var(--rose)', 'var(--pink)', 'var(--navy-soft)', 'var(--rose)'];
  el.innerHTML = HEART_SVG;
  el.style.cssText = `
    left: ${10 + Math.random() * 80}vw;
    bottom: ${5 + Math.random() * 15}vh;
    width: ${size}rem;
    height: ${size}rem;
    color: ${colors[Math.floor(Math.random() * colors.length)]};
    animation-duration: ${5 + Math.random() * 4}s;
    fill: currentColor;
  `;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 9000);
}

function startAmbientHearts() {
  setInterval(spawnAmbientHeart, 3000);
}

/* ════════════════════════════════════════════════════════════
   PARALLAX (subtle)
   ════════════════════════════════════════════════════════════ */
function initParallax() {
  const hero = document.querySelector('.hero-photo-wrapper');
  if (!hero) return;
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY < window.innerHeight) {
      const shift = scrollY * 0.2;
      hero.style.transform = `translateY(${shift}px)`;
    }
  }, { passive: true });
}

/* ═══════════════════════════════════════════════════════════
   TEKA-TEKI CINTA (RIDDLE SYSTEM)
   ═══════════════════════════════════════════════════════════ */
const RIDDLES = [
  {
    question: "Warna lembut apa yang paling disukai Kalya dan selalu berhasil menggambarkan ketenangan?",
    choices: [
      { text: "Merah Maroon", correct: false },
      { text: "Cream, Cokelat, & Pink", correct: true },
      { text: "Hijau Neon", correct: false }
    ],
    emoji: "🎨",
    narrative: "Tepat sekali. Warna-warna hangat dan lembut ini sangat selaras dengan kepribadianmu yang menenangkan. 🌸"
  },
  {
    question: "Jenis kegiatan kuliner apa yang paling disukai Kalya untuk menghabiskan waktu bersama Zuhrul?",
    choices: [
      { text: "Makan malam romantis berdua (Dinner Date)", correct: true },
      { text: "Mencoba jajanan jalanan yang ekstrem", correct: false },
      { text: "Mengunjungi festival makanan yang bising", correct: false }
    ],
    emoji: "🕯️",
    narrative: "Tepat sekali. Makan malam tenang dengan obrolan hangat berdua adalah momen kuliner terbaik bagi kita. 🤍"
  },
  {
    question: "Di manakah sudut ternyaman bagi Kalya untuk beristirahat setelah hari yang panjang?",
    choices: [
      { text: "Kafe yang ramai pengunjung", correct: false },
      { text: "Kamarnya sendiri yang tenang", correct: true },
      { text: "Taman kota di sore hari", correct: false }
    ],
    emoji: "🏠",
    narrative: "Benar. Kamar sendiri yang hening adalah tempat terbaik bagimu untuk mengembalikan energi dan ketenangan jiwa. 🛌"
  },
  {
    question: "Warna apa yang paling disukai Zuhrul dan melambangkan keteduhan baginya?",
    choices: [
      { text: "Merah Menyala", correct: false },
      { text: "Biru Navy", correct: true },
      { text: "Kuning Cerah", correct: false }
    ],
    emoji: "💙",
    narrative: "Tepat. Biru navy yang menenangkan bagaikan laut luas adalah warna kegemaran Zuhrul. 🌊"
  },
  {
    question: "Tipe dokumentasi seperti apa yang paling disukai Zuhrul untuk mengabadikan momen kita?",
    choices: [
      { text: "Foto dengan pose yang diatur", correct: false },
      { text: "Foto candid alami", correct: true },
      { text: "Foto dengan filter berlebihan", correct: false }
    ],
    emoji: "📸",
    narrative: "Benar. Bagi Zuhrul, momen alami tanpa rekayasa menyimpan kejujuran cerita yang jauh lebih mendalam. 🖼️"
  },
  {
    question: "Apa hal mendasar yang membuat Zuhrul merasa sangat dihargai dalam hubungan kita?",
    choices: [
      { text: "Diberikan pujian yang berlebihan", correct: false },
      { text: "Saat kehadirannya tulus dihargai", correct: true },
      { text: "Diberikan barang-barang mewah", correct: false }
    ],
    emoji: "🤝",
    narrative: "Tepat sekali. Mengetahui kehadirannya berarti bagimu adalah ketenangan terbesar bagi hatinya. 🤍"
  },
  {
    question: "Destinasi alam seperti apa yang ingin dijelajahi Zuhrul bersamamu suatu hari nanti?",
    choices: [
      { text: "Mendaki puncak gunung bersalju", correct: false },
      { text: "Menelusuri keteduhan alam & menatap laut luas", correct: true },
      { text: "Taman bermain yang ramai", correct: false }
    ],
    emoji: "🌲",
    narrative: "Benar. Menatap laut lepas dan menyusuri alam bersamamu adalah impian sederhana yang sangat ingin ia wujudkan. 🌊"
  },
  {
    question: "Benda fisik apa yang disimpan Kalya dan dianggap sebagai kenangan keluarga yang tak ternilai?",
    choices: [
      { text: "Foto keluarga yang lengkap", correct: true },
      { text: "Buku harian masa kecil", correct: false },
      { text: "Cinderamata dari perjalanan jauh", correct: false }
    ],
    emoji: "👨‍👩‍👧‍👦",
    narrative: "Tepat. Foto keluarga adalah harta berharga yang selalu kamu jaga dengan penuh kehangatan. 💕"
  },
  {
    question: "Ibadah mulia apa yang paling ingin diwujudkan bersama di masa depan?",
    choices: [
      { text: "Menunaikan ibadah umroh bersama ke tanah suci", correct: true },
      { text: "Ziarah ke berbagai situs bersejarah", correct: false },
      { text: "Membangun masjid bersama", correct: false }
    ],
    emoji: "🕋",
    narrative: "Alhamdulillah, benar. Bersimpuh bersama di tanah suci adalah doa termulia kita. Semoga Allah mudahkan langkah kita. 🤲"
  },
  {
    question: "Apa rasa syukur terbesar Zuhrul di antara jalan kehidupan yang dilaluinya saat ini?",
    choices: [
      { text: "Pencapaian akademis dan karier", correct: false },
      { text: "Dipertemukan dengan Kalya Regina", correct: true },
      { text: "Pengalaman berpetualang", correct: false }
    ],
    emoji: "✨",
    narrative: "Tentu saja. Dipertemukan denganmu adalah kado terindah dari semesta yang senantiasa ia syukuri. 🤍"
  }
];

let currentRiddleIdx = 0;

function initRiddle() {
  const totalEl = document.getElementById('riddle-total');
  if (totalEl) totalEl.textContent = RIDDLES.length;
  showRiddle(0);
}

function showRiddle(idx) {
  const riddle = RIDDLES[idx];
  const numEl = document.getElementById('riddle-num');
  const emojiEl = document.getElementById('riddle-emoji');
  const questionEl = document.getElementById('riddle-question');
  const choicesEl = document.getElementById('riddle-choices');
  const answerEl = document.getElementById('riddle-answer');
  
  if (!riddle || !numEl || !emojiEl || !questionEl || !choicesEl || !answerEl) return;
  
  numEl.textContent = idx + 1;
  emojiEl.textContent = riddle.emoji;
  questionEl.textContent = riddle.question;
  
  choicesEl.innerHTML = '';
  riddle.choices.forEach(choice => {
    const btn = document.createElement('button');
    btn.className = 'riddle-btn';
    btn.textContent = choice.text;
    btn.onclick = () => checkRiddle(btn, choice.correct, riddle.narrative);
    choicesEl.appendChild(btn);
  });
  
  answerEl.classList.add('hidden');
  choicesEl.classList.remove('disabled');
}

function checkRiddle(btn, isCorrect, narrative) {
  const choicesEl = document.getElementById('riddle-choices');
  const card = document.getElementById('riddle-card');
  if (!choicesEl || !card || choicesEl.classList.contains('disabled')) return;
  
  if (isCorrect) {
    btn.classList.add('riddle-correct');
    choicesEl.classList.add('disabled');
    
    const ansText = document.getElementById('riddle-answer-text');
    if (ansText) ansText.textContent = narrative;
    
    card.classList.add('riddle-glow');
    setTimeout(() => card.classList.remove('riddle-glow'), 1000);
    
    const answerEl = document.getElementById('riddle-answer');
    if (answerEl) answerEl.classList.remove('hidden');
  } else {
    btn.classList.add('riddle-wrong');
    btn.disabled = true;
    card.classList.add('shake');
    setTimeout(() => card.classList.remove('shake'), 500);
  }
}

function nextRiddle() {
  currentRiddleIdx++;
  const card = document.getElementById('riddle-card');
  if (!card) return;
  
  if (currentRiddleIdx >= RIDDLES.length) {
    card.innerHTML = `
      <div class="riddle-icon-wrap">
        <span class="riddle-emoji">🎉</span>
      </div>
      <p class="riddle-question">Hebat! Kamu berhasil menjawab semua teka-teki cintaku.</p>
      <p class="riddle-narrative-final">Setiap jawaban membuktikan betapa dekatnya hati kita. Terima kasih telah meluangkan waktu untuk memahamiku. Sekarang, yuk lihat cerita kita di bawah... ❤️</p>
      <button class="riddle-btn riddle-correct" style="width:100%" onclick="document.getElementById('timeline').scrollIntoView({ behavior: 'smooth' })">
        Lihat Cerita Kita
      </button>
    `;
  } else {
    showRiddle(currentRiddleIdx);
  }
}

/* ═══════════════════════════════════════════════════════════
   SCROLL PROGRESS INDICATOR
   ═══════════════════════════════════════════════════════════ */
function initScrollProgress() {
  window.addEventListener('scroll', () => {
    const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    
    const bar = document.getElementById('scroll-progress-bar');
    const heart = document.getElementById('scroll-progress-heart');
    
    if (bar) bar.style.width = scrolled + '%';
    if (heart) heart.style.left = scrolled + '%';
  });
}


/* ═══════════════════════════════════════════════════════════
   BEFORE AFTER IMAGE COMPARISON SLIDER
   ═══════════════════════════════════════════════════════════ */
function initBeforeAfterSlider() {
  const slider = document.getElementById('comparison-slider');
  const imgAfter = document.getElementById('img-after-container');
  const divider = document.getElementById('slider-divider');

  if (!slider || !imgAfter || !divider) return;

  function updateSliderWidth() {
    slider.style.setProperty('--slider-width', slider.offsetWidth + 'px');
  }

  // Set initial width and bind to resize event
  updateSliderWidth();
  window.addEventListener('resize', updateSliderWidth);

  function move(e) {
    const rect = slider.getBoundingClientRect();
    let x = 0;
    
    if (e.touches && e.touches.length > 0) {
      x = e.touches[0].clientX - rect.left;
    } else {
      x = e.clientX - rect.left;
    }
    
    if (x < 0) x = 0;
    if (x > rect.width) x = rect.width;
    
    const pct = (x / rect.width) * 100;
    imgAfter.style.width = pct + '%';
    divider.style.left = pct + '%';
  }

  let isDragging = false;

  function startDragging(e) {
    isDragging = true;
    move(e);
  }

  function stopDragging() {
    isDragging = false;
  }

  slider.addEventListener('mousedown', startDragging);
  window.addEventListener('mouseup', stopDragging);
  slider.addEventListener('mousemove', (e) => {
    if (isDragging) move(e);
  });

  // Touch support
  slider.addEventListener('touchstart', startDragging, { passive: true });
  window.addEventListener('touchend', stopDragging);
  slider.addEventListener('touchmove', (e) => {
    if (isDragging) move(e);
  }, { passive: true });
}

/* ═══════════════════════════════════════════════════════════
   VOICE NOTE CASSETTE PLAYER
   ═══════════════════════════════════════════════════════════ */
let voiceNotePlaying = false;

function toggleVoiceNote() {
  const audio = document.getElementById('voicenote-audio');
  const wheels = document.querySelectorAll('.wheel');
  const rolls = document.querySelectorAll('.tape-roll');
  const btnText = document.getElementById('vn-btn-text');
  const btnIcon = document.getElementById('vn-btn-icon');

  if (!audio || !btnText || !btnIcon) return;

  if (voiceNotePlaying) {
    audio.pause();
    voiceNotePlaying = false;
    wheels.forEach(w => w.classList.remove('spinning'));
    rolls.forEach(r => r.classList.remove('spinning'));
    btnText.textContent = "Putar Melodi";
    btnIcon.setAttribute('data-lucide', 'play');
    if (window.lucide) lucide.createIcons();
  } else {
    if (isPlaying) {
      pauseMusic();
    }

    audio.play().catch(() => {
      console.log("Melodi tidak dapat diputar, kaset berputar dalam mode demo.");
    });
    
    voiceNotePlaying = true;
    wheels.forEach(w => w.classList.add('spinning'));
    rolls.forEach(r => r.classList.add('spinning'));
    btnText.textContent = "Jeda Melodi";
    btnIcon.setAttribute('data-lucide', 'pause');
    if (window.lucide) lucide.createIcons();

    audio.onended = () => {
      voiceNotePlaying = false;
      wheels.forEach(w => w.classList.remove('spinning'));
      rolls.forEach(r => r.classList.remove('spinning'));
      btnText.textContent = "Putar Melodi";
      btnIcon.setAttribute('data-lucide', 'play');
      if (window.lucide) lucide.createIcons();
    };
  }
}

/* ═══════════════════════════════════════════════════════════
   VOUCHER WHATSAPP CLAIM
   ═══════════════════════════════════════════════════════════ */
function claimVoucher(voucherName) {
  const text = `Hai Zuhrul! Aku mau klaim voucher "${voucherName}" ini yaaa hihi 🤍`;
  const url = `https://api.whatsapp.com/send?phone=${WA_NUMBER}&text=${encodeURIComponent(text)}`;
  window.open(url, '_blank');
}

// Bind functions to window scope for onclick actions
window.toggleVoiceNote = toggleVoiceNote;
window.claimVoucher = claimVoucher;
window.toggleMinimizePlayer = toggleMinimizePlayer;
window.expandPlayer = expandPlayer;

function toggleMinimizePlayer(e) {
  if (e) e.stopPropagation();
  const player = document.getElementById('music-player');
  if (player) {
    player.classList.add('minimized');
  }
}

function expandPlayer(e) {
  const player = document.getElementById('music-player');
  if (player && player.classList.contains('minimized')) {
    if (e) e.stopPropagation();
    player.classList.remove('minimized');
  }
}

/* ═══════════════════════════════════════════════════════════
   LETTER DATE
   ═══════════════════════════════════════════════════════════ */
function initLetterDate() {
  const dateEl = document.getElementById('letter-date');
  if (dateEl) {
    dateEl.textContent = new Date().toLocaleDateString('id-ID', {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });
  }
}

/* ═══════════════════════════════════════════════════════════
   INIT
   ═══════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  // Counter
  updateCounter();
  setInterval(updateCounter, 1000);
  setDailyMessage();

  // Riddle
  initRiddle();

  // Scroll Progress
  initScrollProgress();


  // Before-After Slider
  initBeforeAfterSlider();

  // Hero particles
  initHeroParticles();

  // Stars
  initStars();

  // AOS
  initAOS();

  // Flashcard
  buildFcDots();
  renderFlashcards();
  initFlashcardSwipe();

  // Floating Nav
  initFloatingNav();

  // Bucket progress
  updateBucketProgress();

  // Ambient hearts (start after music is on)
  startAmbientHearts();

  // Parallax
  initParallax();

  // Letter date
  initLetterDate();

  // Volume slider default fill
  setVolume(0.7);

  // Auto-play on first user interaction or load
  initAutoplayOnInteraction();

  // Auto-minimize on mobile screens (width <= 600px)
  if (window.innerWidth <= 600) {
    const player = document.getElementById('music-player');
    if (player) player.classList.add('minimized');
  }

  // Add entrance animation delay to timeline items
  document.querySelectorAll('.timeline-item').forEach((el, i) => {
    el.style.animationDelay = `${i * 0.15}s`;
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(a.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Preload images
  GALLERY_IMGS.forEach(src => {
    const img = new Image();
    img.src = src;
  });

  console.log('Hari Kita — loaded with love');
  
  // Initialize Lucide icons
  if (window.lucide) lucide.createIcons();

  // Draw wheel initially
  drawWheel();
});

/* ═══════════════════════════════════════════════════════════
   ZONA INTERAKTIF KITA — JAVASCRIPT LOGIC
   ═══════════════════════════════════════════════════════════ */
const COUPLE_TRUTHS = [
  // 💖 ROMANTIS
  "Pas awal-awal dekat dulu, apa taktik paling lucu atau kebohongan kecil yang pernah kamu lakuin biar bisa terus ngobrol sama aku?",
  "Jujur, hal kecil apa yang sering aku lakukan yang diam-diam selalu berhasil bikin kamu salah tingkah atau senyum-senyum sendiri?",
  "Kalau kamu disuruh memilih: bertahan hidup 3 hari tanpa HP atau 3 hari tanpa berkabar denganku, mana yang lebih bikin kamu mati gaya?",
  "Kapan momen pertama kali kamu merasa benar-benar yakin kalau kamu sayang sama aku?",
  "Apa lagu yang paling mengingatkanmu tentang aku, dan apa kenangan spesifik di balik lagu itu?",
  "Jujur, apa panggilan sayang atau sebutan lucuku yang paling aneh tapi sebenarnya kamu suka?",
  "Kalau kita berdua punya 'slogan hubungan', menurutmu kalimat apa yang paling cocok buat menggambarkan kita berdua?",
  "Apa sifat romantis dariku yang paling sederhana tapi paling berkesan buat kamu?",
  "Jujur, seberapa sering kamu buka-buka galeri foto kita atau chat lama kita pas lagi kangen berat?",
  "Apa mimpi terindah tentang kita yang pernah kamu alami dan paling kamu ingat?",

  // 🏡 KEHIDUPAN (SEHARI-HARI)
  "Berapa kali dalam seminggu kamu mandi cuma karena terpaksa harus ketemu aku, padahal aslinya lagi malas banget?",
  "Jujur, seberapa sering kamu pura-pura dengerin pas aku lagi cerita panjang lebar padahal pikiranmu lagi melayang?",
  "Siapa di antara kita yang menurutmu paling boros kalau sudah di depan aplikasi belanja online, dan apa barang paling absurd yang pernah dibeli?",
  "Siapa di antara kita yang paling pelupa soal menaruh barang (kunci, dompet, kacamata) padahal barangnya lagi dipegang atau di depan mata?",
  "Jujur, apa ketakutan paling konyol yang kamu punya tapi belum pernah kamu ceritakan ke siapapun karena malu?",
  "Apa kebiasaan burukku saat makan atau bersantai yang menurutmu paling unik tapi bikin heran?",
  "Jika kita berdua tersesat di tempat baru tanpa sinyal internet, siapa yang bakal sok tahu jalan dan siapa yang bakal panik duluan?",
  "Apa satu kebohongan kecil tak berdosa yang pernah kamu katakan padaku (misal: bilang makanannya enak padahal keasinan)?",
  "Kalau kita berdua ikutan lomba lari estafet, siapa yang paling berpotensi salah arah pas lari?",
  "Apa hal paling memalukan yang pernah kamu lakukan secara tidak sengaja di depan umum?",

  // 🚀 MASA DEPAN
  "Dalam rencana masa depan kita, hal apa yang paling bikin kamu bersemangat tapi sekaligus bikin kamu agak gugup?",
  "Kalau nanti kita punya rumah sendiri, pembagian tugas rumah tangga apa yang paling kamu hindari (misal: cuci piring, sapu-sapu, dll)?",
  "Kalau nanti kita punya anak, siapa di antara kita yang menurutmu bakal jadi orang tua paling panik pas pertama kali bayinya bersin?",
  "Kalau nanti kita merancang rumah masa depan, ruang apa yang paling wajib ada menurut kamu, dan apa barang paling absurd yang pengen kamu taruh di sana?",
  "Bagaimana bayanganmu tentang kehidupan kita 10 tahun dari sekarang? Apa pencapaian terbesar yang ingin kita raih bersama?",
  "Kalau kita nanti tua bersama, hobi konyol apa yang pengen kamu lakukan bareng aku biar masa tua kita nggak ngebosenin?",
  "Siapa di antara kita yang menurutmu bakal lebih sering merencanakan liburan keluarga, dan siapa yang cuma terima beres?",
  "Kira-kira, hal apa dalam hubungan kita yang harus kita jaga baik-baik agar ke depannya tetap harmonis dan penuh tawa?",
  "Kalau kita punya bisnis bersama di masa depan, usaha apa yang menurutmu paling cocok dan menyenangkan buat kita berdua?",
  "Apa satu saran kehidupan atau nasihat berharga yang pengen kamu sampaikan untuk diriku di masa depan?"
];

const COUPLE_DARES = [
  // 💖 ROMANTIS
  "Tatap mataku selama 30 detik tanpa berkedip sama sekali, lalu ucapkan kata cinta paling tulus di detik terakhir.",
  "Buka aplikasi galeri fotomu, tunjukkan foto random kita dari masa lalu dan ceritakan kenangan manis yang paling kamu ingat saat foto itu diambil.",
  "Lakukan tantangan keseimbangan: berdiri dengan satu kaki sambil melipat tangan di dada, lalu sebutkan 3 hal yang paling kamu syukuri dari hubungan kita tanpa boleh terjatuh!",
  "Tunjukkan salah satu foto terlucu atau teranehku yang paling kamu simpan di HP-mu, dan jelaskan kenapa foto itu terasa manis buatmu.",
  "Gunakan pulpen atau benda kecil sebagai mikrofon, lalu nyanyikan reff lagu romantis favorit kita dengan menatap mataku penuh penghayatan.",
  "Berikan 3 pujian paling spesifik dan tulus untuk penampilanku hari ini tanpa boleh menggunakan kata 'cantik' atau 'ganteng'.",
  "Tulis pesan cinta super pendek tapi manis di notes HP-mu sekarang, tunjukkan padaku, dan jelaskan maknanya.",
  "Lakukan jabat tangan unik atau high-five berdua yang belum pernah kita buat sebelumnya, harus kreatif!",
  "Tatap mataku selama 15 detik, lalu ceritakan satu hal romantis sederhana yang pengen kamu lakukan denganku bulan ini.",
  "Ucapkan kalimat 'Aku sayang kamu' dengan 3 intonasi berbeda secara berurutan: gaya berbisik rahasia, gaya pembawa berita, dan gaya merayu lucu.",

  // 🏡 KEHIDUPAN (SEHARI-HARI)
  "Tirukan ekspresi mukaku saat lagi ngambek, lagi lapar, dan lagi senang secara berurutan. Harus ekspresif!",
  "Tiru gaya bicaraku yang paling khas atau cara jalanku selama 10 detik. Harus mirip!",
  "Tunjukkan isi keranjang belanja online-mu (Shopee/Tokopedia) yang belum di-checkout sekarang juga. Kita bahas isinya!",
  "Bicaralah menggunakan bahasa baku yang sangat formal dan puitis (seperti di film kerajaan kuno atau novel sastra lama) selama 2 menit ke depan dalam obrolan kita.",
  "Eja namaku secara terbalik dari belakang ke depan dengan secepat mungkin tanpa boleh salah. Kalau salah, harus ulangi dari awal!",
  "Buat ekspresi wajah 'model fashion high-end yang sedang kesal' lalu tahan posisi itu selama 15 detik selagi aku memotretmu.",
  "Tunjukkan chat paling random atau meme terkonyol yang ada di galeri HP-mu sekarang, dan jelaskan kenapa itu lucu.",
  "Tirukan suara hewan tertentu (misal: kucing mendengkur, pinguin berjalan, atau anjing menggonggong) secara ekspresif!",
  "Lakukan gerakan lambat (slow-motion) untuk aktivitas makan atau minum selama 20 detik ke depan.",
  "Tirukan cara seorang sales menawarkan produk aneh (seperti pulpen ajaib) secara heboh kepada saya selama 30 detik.",

  // 🚀 MASA DEPAN
  "Ceritakan rencana masa depan kita nanti seolah-olah kamu adalah seorang komentator sepak bola yang sedang sangat heboh!",
  "Pilih satu barang acak di dekatmu dan buat 'iklan komersial' lucu selama 30 detik seolah barang itu adalah kunci kebahagiaan masa depan kita.",
  "Tuliskan satu kata di kertas/catatan HP yang menggambarkan harapan terbesarmu untuk masa depan karir kita masing-masing, lalu tunjukkan dan jelaskan.",
  "Gambar denah kasar rumah impian kita nanti di selembar kertas/catatan HP dalam waktu 45 detik, lalu tunjukkan dan jelaskan ruangan teraneh di dalamnya.",
  "Reka ulang obrolan imajiner saat kita merayakan ulang tahun pernikahan perak (25 tahun) di masa depan dengan menirukan logat orang tua renta selama 1 menit.",
  "Deskripsikan dalam 30 detik bagaimana rupa rumah masa depan kita, lengkap dengan halaman dan hewan peliharaan imajiner kita.",
  "Pikirkan satu nama bisnis impian yang unik dan lucu untuk kita berdua jalankan di masa depan, jelaskan apa yang kita jual.",
  "Rencanakan secara detail jadwal 'satu hari liburan sempurna' kita di masa depan ketika kita sudah sukses nanti.",
  "Sebutkan 3 sifat baik kita berdua yang menurutmu harus diturunkan kepada anak-anak kita di masa depan.",
  "Kirimkan catatan kecil di WhatsApp-ku yang berisi janji sederhana untuk hubungan kita ke depan (misal: janji untuk selalu mendengarkan keluh kesah)."
];

const WHEEL_OPTIONS = [
  "Bilang I Love You ❤️",
  "Tatap Mata 15 Detik",
  "Puji Pasangan 3x",
  "Tiru Gaya Pasangan",
  "Cerita Kebiasaan Lucu",
  "Tebak Impian Terbesar",
  "Rencana Trip Impian",
  "Cerita Rumah Impian"
];

const WHEEL_COLORS = [
  "#d96a8a", // rose
  "#3a6ba8", // navy-soft
  "#f0a0c0", // pink
  "#1a3360", // navy-mid
  "#7aaad8", // gold
  "#b84d6e", // rose-dark
  "#254d8a", // navy-light
  "#a8c8ee"  // gold-light
];

let wheelCanvas = null;
let wheelCtx = null;
let wheelAngle = 0;
let isWheelSpinning = false;
let currentRotation = 0;

function drawWheel() {
  const canvas = document.getElementById('wheel-canvas');
  if (!canvas) return;
  
  wheelCanvas = canvas;
  wheelCtx = canvas.getContext('2d');
  
  const size = canvas.width;
  const center = size / 2;
  const radius = center - 8;
  
  const ctx = wheelCtx;
  ctx.clearRect(0, 0, size, size);
  
  const numSlices = WHEEL_OPTIONS.length;
  const sliceAngle = (2 * Math.PI) / numSlices;
  
  ctx.save();
  ctx.translate(center, center);
  ctx.rotate(wheelAngle);
  
  for (let i = 0; i < numSlices; i++) {
    const startAngle = i * sliceAngle;
    const endAngle = startAngle + sliceAngle;
    
    // Draw Slice
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, radius, startAngle, endAngle);
    ctx.closePath();
    
    ctx.fillStyle = WHEEL_COLORS[i % WHEEL_COLORS.length];
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.4)";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    
    // Draw Text
    ctx.save();
    ctx.rotate(startAngle + sliceAngle / 2);
    ctx.textAlign = "right";
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 11px 'Inter', sans-serif";
    ctx.fillText(WHEEL_OPTIONS[i], radius - 15, 4);
    ctx.restore();
  }
  ctx.restore();
  
  // Draw outer silver rim
  ctx.beginPath();
  ctx.arc(center, center, radius, 0, 2 * Math.PI);
  ctx.strokeStyle = "#dde5f5";
  ctx.lineWidth = 4;
  ctx.stroke();
  
  // Draw inner white center core
  ctx.beginPath();
  ctx.arc(center, center, 32, 0, 2 * Math.PI);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.strokeStyle = "#7aaad8";
  ctx.lineWidth = 3;
  ctx.stroke();
}

function switchInteractiveTab(tabId) {
  const buttons = document.querySelectorAll('.interactive-tabs .tab-btn');
  const panels = document.querySelectorAll('.interactive-tab-content');
  
  buttons.forEach(btn => btn.classList.remove('active'));
  panels.forEach(p => p.classList.remove('active'));
  
  if (tabId === 'love-calc') {
    document.getElementById('btn-tab-love-calc').classList.add('active');
    document.getElementById('content-love-calc').classList.add('active');
  } else if (tabId === 'spin-wheel') {
    document.getElementById('btn-tab-spin-wheel').classList.add('active');
    document.getElementById('content-spin-wheel').classList.add('active');
    setTimeout(drawWheel, 50);
  } else if (tabId === 'truth-dare') {
    document.getElementById('btn-tab-truth-dare').classList.add('active');
    document.getElementById('content-truth-dare').classList.add('active');
  }
}

function calculateLove() {
  const name1 = document.getElementById('calc-name1').value.trim();
  const name2 = document.getElementById('calc-name2').value.trim();
  const resultDiv = document.getElementById('love-calc-result');
  const pctText = document.getElementById('love-percentage');
  const msgText = document.getElementById('love-message');
  
  if (!name1 || !name2) {
    alert("Masukkan kedua nama terlebih dahulu yaa! ❤️");
    return;
  }
  
  resultDiv.classList.add('hidden');
  
  const btn = document.querySelector('.calc-btn');
  btn.disabled = true;
  btn.innerHTML = '<i data-lucide="loader" class="icon-sm spinning"></i> Menghitung...';
  if (window.lucide) lucide.createIcons();
  
  const n1 = name1.toLowerCase();
  const n2 = name2.toLowerCase();
  
  const isZuhrul = n1.includes("zuhrul") || n1.includes("umam") || n2.includes("zuhrul") || n2.includes("umam");
  const isKalya = n1.includes("kalya") || n1.includes("regina") || n2.includes("kalya") || n2.includes("regina");
  
  let targetPercentage = 0;
  let finalMessage = "";
  
  if (isZuhrul && isKalya) {
    const percentageOptions = [999, 1314, 9999, 1000];
    targetPercentage = percentageOptions[Math.floor(Math.random() * percentageOptions.length)];
    
    const messages = [
      "Kadar kebucinan Zuhrul terdeteksi OVERLOAD! Zuhrul terbukti sering senyum-senyum sendiri menatap layar HP dan selalu menuruti keinginan Ratu Kalya. 🤍",
      "Peringatan Keamanan: Zuhrul telah kecanduan tingkat tinggi pada senyuman Kalya. Tidak ada obat medis, hanya bisa diredakan dengan elusan kepala dan pelukan hangat dari Kalya. 🤗",
      "Kecocokan tak terhingga! Hasil scan satelit membuktikan Zuhrul rela membelikan seblak, martabak, atau camilan kapan saja Kalya lapar tanpa membantah sedikit pun. 🥞",
      "Zuhrul Bucin Level Max! Peringatan: Zuhrul tidak bisa fokus jika belum mendapat pesan atau kabar dari Kalya. Harap segera berikan asupan kabar secara berkala! 📱"
    ];
    finalMessage = messages[Math.floor(Math.random() * messages.length)];
  } else {
    targetPercentage = Math.floor(Math.random() * 36) + 60; // 60% to 95%
    finalMessage = `Tingkat kecocokan ${name1} & ${name2} adalah ${targetPercentage}%. Hasil yang cukup baik! Tapi coba deh masukkan nama Kalya dan Zuhrul untuk membuka energi kebucinan rahasia tak terhingga! 😉`;
  }
  
  let currentPct = 0;
  resultDiv.classList.remove('hidden');
  
  setTimeout(() => {
    resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, 100);

  const isBucinResult = targetPercentage > 100;
  
  const interval = setInterval(() => {
    if (isBucinResult) {
      currentPct += Math.ceil(targetPercentage / 40);
    } else {
      currentPct += 1;
    }
    
    if (currentPct >= targetPercentage) {
      currentPct = targetPercentage;
      clearInterval(interval);
      
      btn.disabled = false;
      btn.innerHTML = '<i data-lucide="heart-handshake" class="icon-sm"></i> Hitung Kecocokan';
      if (window.lucide) lucide.createIcons();
    }
    
    pctText.textContent = currentPct + "%";
  }, 25);
  
  setTimeout(() => {
    msgText.textContent = finalMessage;
  }, isBucinResult ? 1100 : targetPercentage * 25 + 50);
}

function spinWheel() {
  if (isWheelSpinning) return;
  
  const canvas = document.getElementById('wheel-canvas');
  const btn = document.getElementById('spin-button');
  const resultDiv = document.getElementById('wheel-result');
  const resultText = document.getElementById('wheel-result-text');
  
  if (!canvas || !btn) return;
  
  isWheelSpinning = true;
  btn.classList.add('disabled');
  resultDiv.classList.add('hidden');
  
  const winIndex = Math.floor(Math.random() * WHEEL_OPTIONS.length);
  
  const sliceAngleSize = 360 / WHEEL_OPTIONS.length;
  const targetAngleMod = (270 - (winIndex * sliceAngleSize + sliceAngleSize / 2)) % 360;
  const adjustedTargetAngleMod = targetAngleMod < 0 ? targetAngleMod + 360 : targetAngleMod;
  
  const currentRotationMod = currentRotation % 360;
  let diff = adjustedTargetAngleMod - currentRotationMod;
  if (diff <= 0) diff += 360;
  
  const additionalSpins = 5 * 360;
  currentRotation += diff + additionalSpins;
  
  canvas.style.transition = "transform 4s cubic-bezier(0.15, 0.85, 0.2, 1)";
  canvas.style.transform = `rotate(${currentRotation}deg)`;
  
  const onTransitionEnd = () => {
    canvas.removeEventListener('transitionend', onTransitionEnd);
    isWheelSpinning = false;
    btn.classList.remove('disabled');
    
    resultText.textContent = WHEEL_OPTIONS[winIndex] + "! 🎉";
    resultDiv.classList.remove('hidden');
    resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    
    resultDiv.classList.add('riddle-glow');
    setTimeout(() => resultDiv.classList.remove('riddle-glow'), 1000);
  };
  
  canvas.addEventListener('transitionend', onTransitionEnd);
}

function getTruth() {
  const card = document.getElementById('td-card');
  const badge = document.getElementById('td-badge');
  const text = document.getElementById('td-text');
  
  if (!card || !badge || !text) return;
  
  card.classList.remove('hidden');
  card.classList.remove('dare-theme');
  card.classList.add('truth-theme');
  
  badge.textContent = "TRUTH (JUJUR)";
  
  const randIdx = Math.floor(Math.random() * COUPLE_TRUTHS.length);
  text.textContent = `"${COUPLE_TRUTHS[randIdx]}"`;
  
  card.style.animation = 'none';
  card.offsetHeight; // trigger reflow
  card.style.animation = 'cardDeal 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards';
  
  card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function getDare() {
  const card = document.getElementById('td-card');
  const badge = document.getElementById('td-badge');
  const text = document.getElementById('td-text');
  
  if (!card || !badge || !text) return;
  
  card.classList.remove('hidden');
  card.classList.remove('truth-theme');
  card.classList.add('dare-theme');
  
  badge.textContent = "DARE (TANTANGAN)";
  
  const randIdx = Math.floor(Math.random() * COUPLE_DARES.length);
  text.textContent = `"${COUPLE_DARES[randIdx]}"`;
  
  card.style.animation = 'none';
  card.offsetHeight; // trigger reflow
  card.style.animation = 'cardDeal 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards';
  
  card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function doneTruthDare() {
  const card = document.getElementById('td-card');
  if (!card) return;
  
  card.style.transition = 'all 0.3s ease';
  card.style.opacity = '0';
  card.style.transform = 'translateY(15px) scale(0.95)';
  
  setTimeout(() => {
    card.classList.add('hidden');
    card.style.opacity = '';
    card.style.transform = '';
    card.style.transition = '';
  }, 300);
}

// Bind to window scope for HTML onclick events
window.switchInteractiveTab = switchInteractiveTab;
window.calculateLove = calculateLove;
window.spinWheel = spinWheel;
window.getTruth = getTruth;
window.getDare = getDare;
window.doneTruthDare = doneTruthDare;
window.drawWheel = drawWheel;
