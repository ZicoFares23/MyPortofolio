const roles = [
  'Junior Web Developer',
  'Junior Frond End Developer',
  'Cyber Security Enthusiast',
];
const typeEl = document.getElementById('typeTarget');
let r = 0, i = 0, deleting = false;
function type() {
  const word = roles[r];
  if (!deleting) {
    i++; typeEl.textContent = word.slice(0, i);
    if (i === word.length) { deleting = true; setTimeout(type, 1200); return }
  } else {
    i--; typeEl.textContent = word.slice(0, i);
    if (i === 0) { deleting = false; r = (r + 1) % roles.length }
  }
  setTimeout(type, deleting ? 35 : 60);
}
type();

// ===== Mobile drawer =====
const hamburger = document.getElementById('hamburger');
const drawer = document.getElementById('drawer');
const backdrop = document.getElementById('drawerBackdrop');

function toggleDrawer(open) {
  if (open === undefined) open = !drawer.classList.contains('open');
  drawer.classList.toggle('open', open);
  hamburger.classList.toggle('active', open);
  hamburger.setAttribute('aria-expanded', String(open));
  drawer.setAttribute('aria-hidden', String(!open));
  document.body.style.overflow = open ? 'hidden' : '';
}

hamburger.addEventListener('click', () => toggleDrawer());
backdrop.addEventListener('click', () => toggleDrawer(false));
drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => toggleDrawer(false)));

// close on ESC
window.addEventListener('keydown', (e) => { if (e.key === 'Escape') toggleDrawer(false) })

// ===== Active link highlight =====
const links = Array.from(document.querySelectorAll('.menu a'));
const sections = links.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = '#' + entry.target.id;
      links.forEach(l => l.setAttribute('aria-current', l.getAttribute('href') === id ? 'page' : 'false'))
    }
  })
}, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });
sections.forEach(s => io.observe(s));

// ===== Reveal on scroll =====
const revealer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('show'); revealer.unobserve(e.target) } })
}, { threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => revealer.observe(el));

// ===== Lightbox for certificates =====
const lb = document.getElementById('lightbox');
const lbImg = document.getElementById('lightImg');
document.querySelectorAll('[data-cert]').forEach(a => {
  a.addEventListener('click', (e) => {
    e.preventDefault();
    lbImg.src = a.getAttribute('href');
    if (typeof lb.showModal === 'function') lb.showModal(); else lb.setAttribute('open', '');
  })
})
lb.addEventListener('click', (e) => { if (e.target === lb) lb.close() }) // Klik luar → close
lb.addEventListener('click', (e) => {
  if (e.target === lb) lb.close()
})

// Tombol back → close
backBtn.addEventListener('click', () => {
  lb.close();
})



// ===== Year =====
document.getElementById('y').textContent = new Date().getFullYear();

