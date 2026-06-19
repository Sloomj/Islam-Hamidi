/* ================================================
   ISLAM HAMIDI PORTFOLIO — Script
   ================================================ */

// ===== CURSOR =====
const cursor = document.getElementById('cursor');
const cursorDot = document.getElementById('cursor-dot');
let mx = -100, my = -100, cx = -100, cy = -100;
document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
function animateCursor() {
  cx += (mx - cx) * 0.15;
  cy += (my - cy) * 0.15;
  if (cursor) cursor.style.cssText = `left:${mx}px;top:${my}px`;
  if (cursorDot) cursorDot.style.cssText = `left:${cx}px;top:${cy}px`;
  requestAnimationFrame(animateCursor);
}
animateCursor();

// ===== LOADER =====
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
    document.body.style.overflow = '';
  }, 1800);
});
document.body.style.overflow = 'hidden';

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('back-to-top');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  backToTop.classList.toggle('visible', window.scrollY > 400);
  updateActiveNav();
});

function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  let current = '';
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 140) current = s.id; });
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
}

// ===== MOBILE MENU =====
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileOverlay = document.getElementById('mobile-overlay');
const mobileClose = document.getElementById('mobile-close');
function openMenu() { mobileMenu.classList.add('open'); mobileOverlay.classList.add('open'); }
function closeMenu() { mobileMenu.classList.remove('open'); mobileOverlay.classList.remove('open'); }
menuBtn.addEventListener('click', openMenu);
mobileClose.addEventListener('click', closeMenu);
mobileOverlay.addEventListener('click', closeMenu);
mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));

// ===== BACK TO TOP =====
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ===== TYPED TEXT — declared BEFORE setLang so initTyped() can safely call typeStep() =====
const phrasesEN = ['Senior Graphic Designer', 'Creative AI Designer', 'Branding Expert', 'Visual Storyteller'];
const phrasesAR = ['مصمم جرافيك أول', 'مصمم إبداعي بالذكاء الاصطناعي', 'خبير الهوية البصرية', 'راوي القصص البصرية'];
let typedInterval = null;
let pi = 0, ci = 0, deleting = false;

function initTyped() {
  clearTimeout(typedInterval);
  pi = 0; ci = 0; deleting = false;
  const el = document.getElementById('typed');
  if (el) el.textContent = '';
  typeStep();
}
function typeStep() {
  const phrases = currentLang === 'ar' ? phrasesAR : phrasesEN;
  const el = document.getElementById('typed');
  if (!el) return;
  const word = phrases[pi];
  if (!deleting) {
    el.textContent = word.slice(0, ++ci);
    if (ci === word.length) { deleting = true; typedInterval = setTimeout(typeStep, 2000); return; }
  } else {
    el.textContent = word.slice(0, --ci);
    if (ci === 0) { deleting = false; pi = (pi + 1) % phrases.length; }
  }
  typedInterval = setTimeout(typeStep, deleting ? 55 : 90);
}

// ===== LANGUAGE TOGGLE =====
const html = document.documentElement;
const langBtn = document.getElementById('lang-toggle');
const langText = document.getElementById('lang-text');
let currentLang = localStorage.getItem('lang') || 'en';

function setLang(lang) {
  currentLang = lang;
  html.setAttribute('data-lang', lang);
  html.lang = lang;
  html.dir = lang === 'ar' ? 'rtl' : 'ltr';
  langText.textContent = lang === 'en' ? 'AR' : 'EN';
  localStorage.setItem('lang', lang);
  document.querySelectorAll('[data-en]').forEach(el => {
    el.textContent = el.dataset[lang] || el.dataset.en;
  });
  document.querySelectorAll('[data-en-placeholder]').forEach(el => {
    el.placeholder = el.dataset[lang + 'Placeholder'] || el.dataset.enPlaceholder;
  });
  initTyped();
}

langBtn.addEventListener('click', () => setLang(currentLang === 'en' ? 'ar' : 'en'));
setLang(currentLang);

// ===== DARK / LIGHT MODE =====
const themeToggle = document.getElementById('theme-toggle');
const iconMoon = document.getElementById('icon-moon');
const iconSun = document.getElementById('icon-sun');
let currentTheme = localStorage.getItem('theme') || 'dark';

function setTheme(theme) {
  currentTheme = theme;
  html.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  if (theme === 'light') {
    iconMoon.style.display = 'none';
    iconSun.style.display = '';
  } else {
    iconMoon.style.display = '';
    iconSun.style.display = 'none';
  }
}

themeToggle.addEventListener('click', () => setTheme(currentTheme === 'dark' ? 'light' : 'dark'));
setTheme(currentTheme);

// ===== COUNTER ANIMATION =====
function runCounter(el) {
  const target = +el.dataset.target;
  let startTime = 0;
  const dur = 1800;
  const step = timestamp => {
    if (!startTime) startTime = timestamp;
    const progress = Math.min((timestamp - startTime) / dur, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(ease * target);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
  };
  requestAnimationFrame(step);
}
const statsObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.stat-num').forEach(runCounter);
      statsObs.unobserve(e.target);
    }
  });
}, { threshold: 0.6 });
const heroSection = document.getElementById('home');
if (heroSection) statsObs.observe(heroSection);

// ===== REVEAL ON SCROLL =====
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObs.unobserve(e.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -60px 0px' });
document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

// Staggered card reveals
const cardObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const cards = e.target.querySelectorAll('.service-card, .p-card, .contact-card, .tc-card');
      cards.forEach((c, i) => {
        c.style.opacity = '0';
        c.style.transform = 'translateY(30px)';
        setTimeout(() => {
          c.style.transition = 'opacity .6s ease, transform .6s ease';
          c.style.opacity = '1';
          c.style.transform = 'translateY(0)';
        }, i * 100);
      });
      cardObs.unobserve(e.target);
    }
  });
}, { threshold: 0.05 });
document.querySelectorAll('.services-grid, .portfolio-grid, .contact-cards, .tc-bento').forEach(el => cardObs.observe(el));

// ===== 3D CARD TILT =====
document.querySelectorAll('.tilt-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(800px) rotateY(${x * 10}deg) rotateX(${-y * 8}deg) translateY(-6px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform .5s cubic-bezier(.4,0,.2,1)';
  });
  card.addEventListener('mouseenter', () => { card.style.transition = 'none'; });
});

// ===== MAGNETIC BUTTONS =====
document.querySelectorAll('.magnetic').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const rect = btn.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.3;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.3;
    btn.style.transform = `translate(${x}px, ${y}px)`;
  });
  btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
});

// ===== PORTFOLIO FILTER =====
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', function () {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    const filter = this.dataset.filter;
    document.querySelectorAll('.p-card').forEach(card => {
      card.style.display = (filter === 'all' || card.dataset.cat === filter) ? '' : 'none';
    });
  });
});

// ===== LOGOS =====
const logoFiles = [
  'Artboard 1','Artboard 2','Artboard 3','Artboard 5','Artboard 6','Artboard 7',
  'Artboard 8','Artboard 9','Artboard 11','Artboard 12','Artboard 13','Artboard 15',
  'Artboard 17','Artboard 18','Artboard 19','Artboard 20','Artboard 21','Artboard 22',
  'Artboard 23','Artboard 24','Artboard 25','Artboard 27','Artboard 28','Artboard 29',
  'Artboard 30','Artboard 31','Artboard 32'
];
const logosTrack = document.getElementById('logos-track');
if (logosTrack) {
  [...logoFiles, ...logoFiles].forEach(name => {
    const img = document.createElement('img');
    img.src = `assets/logos/${name}.png`;
    img.alt = name;
    img.loading = 'lazy';
    logosTrack.appendChild(img);
  });
}

// ===== CONTACT FORM =====
function getFormData() {
  return {
    name: document.getElementById('cf-name').value.trim(),
    email: document.getElementById('cf-email').value.trim(),
    subject: document.getElementById('cf-subject').value.trim(),
    message: document.getElementById('cf-message').value.trim()
  };
}

function validateForm() {
  const d = getFormData();
  if (!d.name || !d.email || !d.subject || !d.message) {
    alert(currentLang === 'ar' ? 'يرجى ملء جميع الحقول' : 'Please fill in all fields');
    return false;
  }
  return true;
}

document.getElementById('send-wa').addEventListener('click', () => {
  if (!validateForm()) return;
  const d = getFormData();
  const text = `مرحباً إسلام 👋\n\n*الاسم:* ${d.name}\n*البريد الإلكتروني:* ${d.email}\n*الموضوع:* ${d.subject}\n\n*الرسالة:*\n${d.message}`;
  window.open(`https://wa.me/966559386579?text=${encodeURIComponent(text)}`, '_blank');
});

document.getElementById('send-email').addEventListener('click', () => {
  if (!validateForm()) return;
  const d = getFormData();
  const subject = encodeURIComponent(d.subject);
  const body = encodeURIComponent(`Name: ${d.name}\nEmail: ${d.email}\n\n${d.message}`);
  window.open(`mailto:islamalhmidi@gmail.com?subject=${subject}&body=${body}`, '_self');
});

// ===== INFOGRAPHICS CAROUSEL =====
const igImages = [
  'assets/infographic/Asset 4.jpg',
  'assets/infographic/Asset 5.jpg',
  'assets/infographic/Asset 6.jpg',
  'assets/infographic/Asset 7.jpg',
  'assets/infographic/Asset 8.jpg'
];
const igSlides = document.querySelectorAll('.ig-slide');
const igTotal = igSlides.length;
let igCurrent = 0;

function getIgState(idx) {
  const diff = (idx - igCurrent + igTotal) % igTotal;
  if (diff === 0) return 'active';
  if (diff === 1) return 'next';
  if (diff === 2) return 'far-next';
  if (diff === igTotal - 1) return 'prev';
  if (diff === igTotal - 2) return 'far-prev';
  return 'hidden';
}

function updateIgCarousel() {
  igSlides.forEach((s, i) => { s.dataset.state = getIgState(i); });
  document.getElementById('ig-curr-num').textContent = String(igCurrent + 1).padStart(2, '0');
  document.querySelectorAll('.ig-dot').forEach((d, i) => d.classList.toggle('active', i === igCurrent));
}

function igGoTo(n) { igCurrent = (n + igTotal) % igTotal; updateIgCarousel(); }

document.getElementById('ig-prev').addEventListener('click', () => igGoTo(igCurrent - 1));
document.getElementById('ig-next').addEventListener('click', () => igGoTo(igCurrent + 1));

igSlides.forEach((slide, i) => {
  slide.addEventListener('click', () => {
    if (slide.dataset.state === 'active') {
      openLightbox(igImages, i);
    } else {
      igGoTo(i);
    }
  });
});

// Drag / swipe
const igStage = document.getElementById('ig-stage');
let igDragX = 0, igDragging = false;
igStage.addEventListener('mousedown', e => { igDragX = e.clientX; igDragging = true; igStage.classList.add('grabbing'); });
window.addEventListener('mouseup', e => {
  if (!igDragging) return;
  igDragging = false; igStage.classList.remove('grabbing');
  const dx = e.clientX - igDragX;
  if (Math.abs(dx) > 50) igGoTo(igCurrent + (dx < 0 ? 1 : -1));
});
igStage.addEventListener('touchstart', e => { igDragX = e.touches[0].clientX; }, { passive: true });
igStage.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - igDragX;
  if (Math.abs(dx) > 40) igGoTo(igCurrent + (dx < 0 ? 1 : -1));
}, { passive: true });

// Dots
const igDotsWrap = document.getElementById('ig-dots');
igSlides.forEach((_, i) => {
  const d = document.createElement('div');
  d.className = 'ig-dot';
  d.addEventListener('click', () => igGoTo(i));
  igDotsWrap.appendChild(d);
});

updateIgCarousel();

// Auto-advance
let igAutoTimer = setInterval(() => igGoTo(igCurrent + 1), 4500);
igStage.addEventListener('mouseenter', () => clearInterval(igAutoTimer));
igStage.addEventListener('mouseleave', () => { igAutoTimer = setInterval(() => igGoTo(igCurrent + 1), 4500); });

// ===== LIGHTBOX =====
const lbOverlay = document.getElementById('lb-overlay');
const lbImg = document.getElementById('lb-img');
const lbCount = document.getElementById('lb-count');
let lbImages = [], lbIdx = 0;

function openLightbox(images, idx) {
  lbImages = images; lbIdx = idx;
  lbImg.src = images[idx];
  lbCount.textContent = images.length > 1 ? `${idx + 1} / ${images.length}` : '';
  lbOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  document.querySelectorAll('.lb-nav').forEach(b => { b.style.display = images.length > 1 ? '' : 'none'; });
}

function closeLightbox() { lbOverlay.classList.remove('open'); document.body.style.overflow = ''; }

function lbNavigate(dir) {
  lbIdx = (lbIdx + dir + lbImages.length) % lbImages.length;
  lbImg.style.opacity = '0';
  setTimeout(() => { lbImg.src = lbImages[lbIdx]; lbImg.style.opacity = '1'; lbCount.textContent = `${lbIdx + 1} / ${lbImages.length}`; }, 150);
}

document.getElementById('lb-close').addEventListener('click', closeLightbox);
document.getElementById('lb-prev').addEventListener('click', () => lbNavigate(-1));
document.getElementById('lb-next').addEventListener('click', () => lbNavigate(1));
lbOverlay.addEventListener('click', e => { if (e.target === lbOverlay) closeLightbox(); });
document.addEventListener('keydown', e => {
  if (!lbOverlay.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') lbNavigate(-1);
  if (e.key === 'ArrowRight') lbNavigate(1);
});

// Logofolio lightbox
document.getElementById('lf-open').addEventListener('click', () => openLightbox(['assets/Logofolio/Asset 9.jpg'], 0));

// ===== SMOOTH ANCHOR SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});
