// ── Navbar scroll ──
const nav = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

// ── Mobile menu ──
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const closeMenu  = document.getElementById('closeMenu');

hamburger.addEventListener('click', () => mobileMenu.classList.add('open'));
closeMenu.addEventListener('click',  () => mobileMenu.classList.remove('open'));
document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

// ── Intersection Observer (fade-up) ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      entry.target.style.transitionDelay = (i * 0.07) + 's';
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// ── Formulário ──
const submitBtn = document.getElementById('submitBtn');
submitBtn.addEventListener('click', () => {
  const nome  = document.getElementById('nome').value.trim();
  const email = document.getElementById('email').value.trim();

  if (!nome || !email) {
    submitBtn.textContent = 'Preencha nome e e-mail!';
    submitBtn.style.background = '#c4967a';
    setTimeout(() => {
      submitBtn.textContent = 'Enviar Mensagem';
      submitBtn.style.background = '';
    }, 2500);
    return;
  }

  submitBtn.textContent = '✓ Mensagem enviada!';
  submitBtn.style.background = '#6bcb77';
  setTimeout(() => {
    submitBtn.textContent = 'Enviar Mensagem';
    submitBtn.style.background = '';
  }, 3000);
});

// ── Smooth scroll ──
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
