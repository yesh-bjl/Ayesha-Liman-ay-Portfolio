// Carousels: arrows, dots, counter, swipe (native scroll-snap), keyboard
document.querySelectorAll('.carousel').forEach((c) => {
  const track = c.querySelector('.track');
  const slides = [...track.children];
  const prev = c.querySelector('.prev'), next = c.querySelector('.next');
  const dotsWrap = c.querySelector('.dots'), count = c.querySelector('.count');
  let i = 0, moved = false;
  const dots = slides.map((_, n) => {
    if (!dotsWrap || slides.length < 2) return null;
    const b = document.createElement('button');
    b.type = 'button'; b.setAttribute('aria-label', `Go to slide ${n + 1}`);
    b.addEventListener('click', () => go(n));
    dotsWrap.appendChild(b); return b;
  });
  function go(n) { moved = true; track.scrollTo({ left: n * track.clientWidth, behavior: 'smooth' }); }
  function update() {
    i = Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
    dots.forEach((d, n) => d && d.setAttribute('aria-current', n === i));
    if (count) count.textContent = slides.length > 1 ? `${i + 1} / ${slides.length}` : '';
    if (prev) prev.disabled = i <= 0;
    if (next) next.disabled = i >= slides.length - 1;
    slides.forEach((s, n) => { const v = s.querySelector('video'); if (!v) return; if (n !== i) v.pause(); else if (moved) v.play().catch(() => {}); });
  }
  prev && prev.addEventListener('click', () => go(i - 1));
  next && next.addEventListener('click', () => go(i + 1));
  track.addEventListener('scroll', () => { moved = true; requestAnimationFrame(update); }, { passive: true });
  track.tabIndex = 0;
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(Math.min(i + 1, slides.length - 1)); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(Math.max(i - 1, 0)); }
  });
  window.addEventListener('resize', () => go(i));
  update();
});

// Videos: play muted when on screen, pause when off
const io = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    const v = e.target;
    const slide = v.closest('.slide'), track = v.closest('.track');
    const visibleSlide = !track || Math.abs(slide.offsetLeft - track.scrollLeft) < 5;
    if (e.isIntersecting && visibleSlide) { v.play().catch(() => {}); } else { v.pause(); }
  });
}, { threshold: 0.5 }) : null;
document.querySelectorAll('video[data-auto]').forEach((v) => io && io.observe(v));
