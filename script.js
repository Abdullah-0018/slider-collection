document.addEventListener('DOMContentLoaded', function () {
    var splide = new Splide('#fullpage-slider', {
        type: 'slide',
        height: 'auto',       // The height will be determined by the content
        speed: 800,           // Adjust transition speed
        rewind: true,         // Go back to the first slide after the last
        pagination: true,     // Show pagination dots
        wheel: false,         // Disable mouse wheel navigation
    });

    // Function to animate the numbers remains the same
    function animateNumber(element) {
        const target = parseInt(element.getAttribute('data-target'));
        const start = 0;
        const duration = 1500;
        let startTime = null;

        function step(timestamp) {
            if (!startTime) startTime = timestamp;
            const progress = timestamp - startTime;
            const percentage = Math.min(progress / duration, 1);
            const value = Math.floor(percentage * target);

            // Special formatting for numbers like "+5.4M"
            if (target === 5400000) {
                element.textContent = `+${(value / 1000000).toFixed(1)}M`;
            } else if (target === 2500) {
                 element.textContent = `+${value}`;
            } else {
                element.textContent = value;
            }

            if (progress < duration) {
                window.requestAnimationFrame(step);
            } else {
                // Ensure the final value is displayed exactly
                if (target === 5400000) {
                    element.textContent = '+5.4M';
                } else if (target === 2500) {
                    element.textContent = '+2500';
                } else {
                    element.textContent = target;
                }
            }
        }
        window.requestAnimationFrame(step);
    }

    // Splide event listener for when a slide becomes active
    splide.on('active', function (slide) {
        const stats = slide.slide.querySelectorAll('.stat-value');
        stats.forEach(stat => {
            animateNumber(stat);
        });
    });

    splide.mount();
});