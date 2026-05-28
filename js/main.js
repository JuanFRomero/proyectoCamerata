const carousel = document.querySelector('[data-carousel]');

if (carousel) {
  const slides = carousel.querySelectorAll('.carousel-slide');
  const dots = carousel.querySelectorAll('[data-carousel-dot]');
  const prevButton = carousel.querySelector('[data-carousel-prev]');
  const nextButton = carousel.querySelector('[data-carousel-next]');
  const positionClasses = [
    'is-active',
    'is-prev',
    'is-next',
    'is-prev-far',
    'is-next-far',
    'is-hidden-left',
    'is-hidden-right',
  ];
  let activeIndex = 0;
  let autoplay = window.setInterval(showNextSlide, 5000);

  function getPositionClass(index) {
    const nextDistance = (index - activeIndex + slides.length) % slides.length;

    if (nextDistance === 0) return 'is-active';
    if (nextDistance === 1) return 'is-next';
    if (nextDistance === 2) return 'is-next-far';
    if (nextDistance <= Math.floor(slides.length / 2)) return 'is-hidden-right';
    if (nextDistance === slides.length - 1) return 'is-prev';
    if (nextDistance === slides.length - 2) return 'is-prev-far';

    return 'is-hidden-left';
  }

  function updateCarousel() {
    slides.forEach((slide, index) => {
      slide.classList.remove(...positionClasses);
      slide.classList.add(getPositionClass(index));
    });

    dots.forEach((dot, index) => {
      dot.classList.toggle('is-active', index === activeIndex);
    });
  }

  function showSlide(index) {
    activeIndex = (index + slides.length) % slides.length;
    updateCarousel();
  }

  function showNextSlide() {
    showSlide(activeIndex + 1);
  }

  function resetAutoplay() {
    window.clearInterval(autoplay);
    autoplay = window.setInterval(showNextSlide, 5000);
  }

  prevButton.addEventListener('click', () => {
    showSlide(activeIndex - 1);
    resetAutoplay();
  });

  nextButton.addEventListener('click', () => {
    showNextSlide();
    resetAutoplay();
  });

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      showSlide(index);
      resetAutoplay();
    });
  });

  slides.forEach((slide, index) => {
    slide.addEventListener('click', () => {
      showSlide(index);
      resetAutoplay();
    });
  });

  updateCarousel();
}
