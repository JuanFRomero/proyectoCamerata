const carousel = document.querySelector('[data-carousel]');

if (carousel) {
  const slides = carousel.querySelectorAll('.carousel-slide');
  const dots = carousel.querySelectorAll('[data-carousel-dot]');
  const prevButton = carousel.querySelector('[data-carousel-prev]');
  const nextButton = carousel.querySelector('[data-carousel-next]');
  let activeIndex = 0;
  let autoplay = window.setInterval(showNextSlide, 5000);

  function showSlide(index) {
    slides[activeIndex].classList.remove('is-active');
    dots[activeIndex].classList.remove('is-active');

    activeIndex = (index + slides.length) % slides.length;

    slides[activeIndex].classList.add('is-active');
    dots[activeIndex].classList.add('is-active');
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
}
