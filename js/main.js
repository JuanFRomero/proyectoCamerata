const carousel = document.querySelector('[data-carousel]');

if (carousel) {
  const slides = carousel.querySelectorAll('.carousel-slide');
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
const header = document.querySelector(".encabezado-sitio");

function actualizarHeader() {
    if (!header) {
        return;
    }

    const headerSiempreDesplazado = header.dataset.headerDesplazado === "true";

    if (headerSiempreDesplazado || window.scrollY > 24) {
        header.classList.add("desplazado");
    } else {
        header.classList.remove("desplazado");
    }
}

actualizarHeader();

window.addEventListener("scroll", actualizarHeader);


  let activeIndex = 0;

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
  }

  function showSlide(index) {
    activeIndex = (index + slides.length) % slides.length;
    updateCarousel();
  }

  function showNextSlide() {
    showSlide(activeIndex + 1);
  }

  prevButton.addEventListener('click', () => {
    showSlide(activeIndex - 1);
  });

  nextButton.addEventListener('click', () => {
    showNextSlide();
  });

  slides.forEach((slide, index) => {
    slide.addEventListener('click', () => {
      showSlide(index);
    });
  });

  updateCarousel();
}
