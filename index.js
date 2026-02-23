document.addEventListener('DOMContentLoaded', () => {
    const sliderContainer = document.querySelector('.slider-container');
    const imageWrapper = document.querySelector('.image-wrapper');

    const content = imageWrapper.innerHTML;
    imageWrapper.innerHTML += content;

    const wrapperWidth = imageWrapper.scrollWidth / 2;
    const sensitivity =1.5;

    let isDown = false;
    let startX;
    let currentTranslate = 0;
    let prevTranslate = 0;

    sliderContainer.addEventListener('mousedown', (e) => {
        isDown = true;
        startX = e.pageX;
        prevTranslate = currentTranslate;
        sliderContainer.style.cursor = 'grabbing';
        imageWrapper.style.transition = 'none';
        e.preventDefault();
    });

    document.addEventListener('mouseup', () => {
        if (!isDown) return;

        isDown = false;
        sliderContainer.style.cursor = 'grab';
        
        handleInfiniteLoop();
    });

    document.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();

        const walk = (e.pageX - startX) * sensitivity;
        currentTranslate = prevTranslate + walk;

        imageWrapper.style.transform = `translateX(${currentTranslate}px)`;
    });

    sliderContainer.addEventListener('wheel', (e) => {
        e.preventDefault();
        
        const scrollSensitivity = 2;
        currentTranslate -= e.deltaX * scrollSensitivity;
        
        imageWrapper.style.transform = `translateX(${currentTranslate}px)`;
        
        handleInfiniteLoop();
    });

    function handleInfiniteLoop() {
        if (currentTranslate > 0) {
            currentTranslate = currentTranslate - wrapperWidth;
            imageWrapper.style.transform = `translateX(${currentTranslate}px)`;
        }
        else if (currentTranslate <= -wrapperWidth) {
            currentTranslate = currentTranslate + wrapperWidth;
            imageWrapper.style.transform = `translateX(${currentTranslate}px)`;
        }
    }

    sliderContainer.addEventListener('touchstart', (e) => {
        isDown = true;
        startX = e.touches[0].pageX;
        prevTranslate = currentTranslate;
        imageWrapper.style.transition = 'none';
    });

    document.addEventListener('touchend', () => {
        if (!isDown) return;
        
        isDown = false;
        handleInfiniteLoop();
    });

    document.addEventListener('touchmove', (e) => {
        if (!isDown) return;
        e.preventDefault();

        const walk = (e.touches[0].pageX - startX) * sensitivity;
        currentTranslate = prevTranslate + walk;
        imageWrapper.style.transform = `translateX(${currentTranslate}px)`;
    });

    sliderContainer.style.cursor = 'grab';
});



   document.addEventListener('DOMContentLoaded', function () {
    new Splide('#image-slider', {
      type   : 'loop',
  drag   : 'free',
  focus  : 'center',
  perPage: 5,
  arrows: false,
  pagination: false,
  autoScroll: {
    speed: 2,
  },
    }).mount(window.splide.Extensions);
  });
 
   document.addEventListener('DOMContentLoaded', function () {
    new Splide('#image-sliders', {
      type   : 'loop',
  drag   : 'free',
  focus  : 'center',
  perPage: 5,
  arrows: false,
  pagination: false,
  autoScroll: {
    speed: -2,
  },
    }).mount(window.splide.Extensions);
  });
//  slider

document.addEventListener('DOMContentLoaded', function () {
    var splide = new Splide('.slider-container', {
        type: 'loop', // or 'slide'
        perPage: 2,   // Number of slides to show at once. Adjust as needed.
        gap: '20px',  // Space between slides.
        arrows: true, // Show navigation arrows
        pagination: true, // Show pagination dots
        cover: true, // Ensures images cover their containers
        padding: '5%', // Adds padding on the sides
        breakpoints: {
            // Responsive settings
            1024: { // For screens up to 1024px
                perPage: 1,
                padding: '10%',
            },
            768: { // For screens up to 768px
                perPage: 1,
                padding: '5%',
            },
            480: { // For screens up to 480px
                perPage: 1,
                padding: '2%',
            }
        }
    });

    splide.mount();
});