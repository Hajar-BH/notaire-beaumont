document.querySelectorAll('.hero-carousel').forEach((carousel) => {
  const slides = Array.from(carousel.querySelectorAll('.hero-slide'));
  const dots = Array.from(carousel.querySelectorAll('.hero-dot'));
  const caption = carousel.parentElement.querySelector('#hero-photo-caption');

  if (!slides.length || slides.length !== dots.length) return;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let currentIndex = Math.max(0, slides.findIndex((slide) => slide.classList.contains('is-active')));
  let autoplayTimer;

  function showSlide(index) {
    currentIndex = index;
    slides.forEach((slide, slideIndex) => {
      const active = slideIndex === index;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', String(!active));
      dots[slideIndex].classList.toggle('is-active', active);
      dots[slideIndex].setAttribute('aria-pressed', String(active));
    });

    if (caption) caption.textContent = slides[index].dataset.caption || '';
  }

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => showSlide(index));
  });

  function stopAutoplay() {
    window.clearInterval(autoplayTimer);
  }

  function startAutoplay() {
    stopAutoplay();
    if (reducedMotion.matches || document.hidden || carousel.matches(':hover') || carousel.contains(document.activeElement)) return;

    autoplayTimer = window.setInterval(() => {
      showSlide((currentIndex + 1) % slides.length);
    }, 5000);
  }

  carousel.addEventListener('mouseenter', stopAutoplay);
  carousel.addEventListener('mouseleave', startAutoplay);
  carousel.addEventListener('focusin', stopAutoplay);
  carousel.addEventListener('focusout', (event) => {
    if (!carousel.contains(event.relatedTarget)) startAutoplay();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopAutoplay();
    else startAutoplay();
  });
  reducedMotion.addEventListener?.('change', startAutoplay);

  showSlide(currentIndex);
  startAutoplay();
});
