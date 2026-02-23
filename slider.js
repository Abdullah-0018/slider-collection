


document.addEventListener('DOMContentLoaded', () => {
    const sliderContainer = document.querySelector('.slider-main');
    const imageWrapper = document.querySelector('.slider-wrapper');

    const content = imageWrapper.innerHTML;
    imageWrapper.innerHTML += content;

    const wrapperWidth = imageWrapper.scrollWidth / 2;
    const sensitivity =1.5;

    let isDown = false;
    let startX;
    let currentTranslate = 0;
    let prevTranslate = 0;
    imageWrapper.style.transition = "transform 0.6s ease";

 
    function nextImage() {
        currentTranslate -= sliderContainer.offsetWidth; 
        imageWrapper.style.transition = "transform 0.6s ease";
        imageWrapper.style.transform = `translateX(${currentTranslate}px)`;
        handleInfiniteLoop();
    }

  
    function startAutoRotate() {
        autoRotateInterval = setInterval(nextImage, autoRotateSpeed);
    }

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

