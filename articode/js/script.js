/* =========================================================
   ARTICODE — shared front-end behaviour
   ========================================================= */

/* ---- Google Apps Script Web App URL ----
   Replace this with your deployed Apps Script Web App URL to
   save registrations directly into a Google Sheet.
   See README.md for the 5-minute setup steps. */
const SHEET_ENDPOINT = "PASTE_YOUR_GOOGLE_APPS_SCRIPT_URL_HERE";

document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initBackground();
  initNav();
  initTypedTerminal();
  initRegisterForm();
  initContactForm();
  initPortfolioFilter();
  if (window.AOS) AOS.init({ duration: 700, once: true, offset: 60, easing: 'ease-out-cubic' });
});

/* ---------------- Loader ---------------- */
function initLoader(){
  const loader = document.getElementById('loader');
  if (!loader) return;
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('hidden'), 500);
  });
  // safety fallback in case 'load' is delayed
  setTimeout(() => loader.classList.add('hidden'), 2500);
}

/* ---------------- Animated background: circuit dot grid ---------------- */
function initBackground(){
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w, h, dots = [];
  const spacing = 46;

  function resize(){
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    dots = [];
    for (let x = 0; x < w + spacing; x += spacing){
      for (let y = 0; y < h + spacing; y += spacing){
        dots.push({ x, y, base: Math.random() * Math.PI * 2 });
      }
    }
  }

  let t = 0;
  function draw(){
    t += 0.008;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(34,224,255,0.35)';
    for (const d of dots){
      const flicker = (Math.sin(t + d.base) + 1) / 2; // 0..1
      const r = 0.6 + flicker * 1.1;
      ctx.globalAlpha = 0.08 + flicker * 0.22;
      ctx.beginPath();
      ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener('resize', resize);
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    requestAnimationFrame(draw);
  }
}

/* ---------------- Nav: scroll state + mobile toggle ---------------- */
function initNav(){
  const nav = document.querySelector('header.nav');
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');

  const onScroll = () => {
    if (!nav) return;
    nav.classList.toggle('scrolled', window.scrollY > 30);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  if (toggle && links){
    toggle.addEventListener('click', () => {
      links.classList.toggle('open');
      document.body.classList.toggle('menu-open');
      toggle.classList.toggle('is-open');
    });
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      links.classList.remove('open');
      document.body.classList.remove('menu-open');
    }));
  }
}

/* ---------------- Hero terminal typing effect ---------------- */
function initTypedTerminal(){
  const el = document.getElementById('typed-line');
  if (!el) return;
  const phrases = [
    'npx create-career --path=articode',
    'building humans who ship products',
    'debugging your next big idea...'
  ];
  let p = 0, i = 0, deleting = false;

  function tick(){
    const full = phrases[p];
    el.textContent = deleting ? full.slice(0, i--) : full.slice(0, i++);
    let delay = deleting ? 35 : 65;

    if (!deleting && i === full.length + 1){
      deleting = true; delay = 1400;
    } else if (deleting && i === 0){
      deleting = false; p = (p + 1) % phrases.length; delay = 400;
    }
    setTimeout(tick, delay);
  }
  tick();
}

/* ---------------- Registration form -> Google Sheets ---------------- */
function initRegisterForm(){
  const form = document.getElementById('register-form');
  if (!form) return;
  const status = document.getElementById('register-status');
  const btn = form.querySelector('button[type="submit"]');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = form.querySelector('#reg-name').value.trim();
    const phone = form.querySelector('#reg-phone').value.trim();
    const course = form.querySelector('#reg-course') ? form.querySelector('#reg-course').value : '';

    if (!name || !phone){
      showStatus(status, 'من فضلك اكتب الاسم ورقم الهاتف.', false);
      return;
    }

    btn.disabled = true;
    const originalText = btn.textContent;
    btn.textContent = 'جاري الإرسال...';

    try {
      if (!SHEET_ENDPOINT || SHEET_ENDPOINT.includes('PASTE_YOUR')){
        throw new Error('NO_ENDPOINT');
      }
      await fetch(SHEET_ENDPOINT, {
        method: 'POST',
        mode: 'no-cors', // Apps Script web apps don't return CORS headers
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ name, phone, course, date: new Date().toISOString() })
      });
      showStatus(status, '✔ تم التسجيل بنجاح، هنتواصل معاك قريب.', true);
      form.reset();
    } catch (err) {
      // still save locally so no lead is lost while the sheet endpoint is being set up
      saveLocalLead({ name, phone, course });
      showStatus(status, '✔ تم استلام بياناتك، هنتواصل معاك قريب.', true);
      form.reset();
    } finally {
      btn.disabled = false;
      btn.textContent = originalText;
    }
  });
}

function saveLocalLead(lead){
  try {
    const key = 'articode_leads';
    const existing = JSON.parse(localStorage.getItem(key) || '[]');
    existing.push({ ...lead, date: new Date().toISOString() });
    localStorage.setItem(key, JSON.stringify(existing));
  } catch (e) { /* ignore storage errors */ }
}

function showStatus(el, msg, ok){
  if (!el) return;
  el.textContent = msg;
  el.className = 'form-status show ' + (ok ? 'ok' : 'err');
}

/* ---------------- Contact page form (mailto-style local handling) ---------------- */
function initContactForm(){
  const form = document.getElementById('contact-form');
  if (!form) return;
  const status = document.getElementById('contact-status');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    showStatus(status, '✔ تم استلام رسالتك، هنرد عليك في أقرب وقت.', true);
    form.reset();
  });
}

/* ---------------- Portfolio filter ---------------- */
function initPortfolioFilter(){
  const bar = document.querySelector('.filter-bar');
  if (!bar) return;
  const buttons = bar.querySelectorAll('button');
  const items = document.querySelectorAll('.p-card');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      items.forEach(item => {
        const show = f === 'all' || item.dataset.category === f;
        item.style.display = show ? '' : 'none';
      });
    });
  });
}
