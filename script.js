// MorfiGO — interactividad de la landing
// Editá libremente, todo es JS vanilla.

// Año dinámico en el footer
document.getElementById('year').textContent = new Date().getFullYear();

// Navbar con efecto al hacer scroll
const navbar = document.getElementById('navbar');
const onScroll = () => {
  if (window.scrollY > 20) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Menú mobile
const navToggle = document.getElementById('navToggle');
const mobileMenu = document.getElementById('mobileMenu');
navToggle.addEventListener('click', () => mobileMenu.classList.toggle('open'));
mobileMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

// Animaciones de aparición al hacer scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Form CTA — demo handler (reemplazar por tu integración real)
const ctaForm = document.getElementById('ctaForm');
if (ctaForm) {
  ctaForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const [name, phone] = ctaForm.querySelectorAll('input');
    const msg = `Hola! Soy ${name.value} y quiero MorfiGO para mi negocio. WhatsApp: ${phone.value}`;
    window.open(`https://wa.me/3512208096?text=${encodeURIComponent(msg)}`, '_blank');
    ctaForm.reset();
  });
}
