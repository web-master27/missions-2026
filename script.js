const slides = document.querySelectorAll('.slideshow');
let current = 0;

if (slides.length > 1) {
    setInterval(() => {
        slides[current].classList.remove('is-active');
        current = (current + 1) % slides.length;
        slides[current].classList.add('is-active');
    }, 10000);
}