document.querySelectorAll('.hero-carousel').forEach((carousel) => {
  const slides = Array.from(carousel.querySelectorAll('.hero-slide'));
  const dots = Array.from(carousel.querySelectorAll('.hero-dot'));
  const caption = carousel.parentElement.querySelector('#hero-photo-caption');

  if (!slides.length || slides.length !== dots.length) return;

  function showSlide(index) {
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

  const initialSlide = Math.max(0, slides.findIndex((slide) => slide.classList.contains('is-active')));
  showSlide(initialSlide);
});
