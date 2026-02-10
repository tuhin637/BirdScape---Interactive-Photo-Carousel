// Selecting elements
const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');
const carousel = document.querySelector('.carousel');
const list = document.querySelector('.list');
const runningTime = document.querySelector('.carousel .timeRunning');
const indicators = document.querySelectorAll('.indicator');

// Timing variables
let timeRunning = 3000;
let timeAutoNext = 7000;
let runTimeOut;
let runNextAuto;

// Current slide tracking
let currentSlide = 0;
let totalSlides = document.querySelectorAll('.list .item').length;

// Next button click
nextBtn.onclick = function() {
    showSlider('next');
}

// Previous button click
prevBtn.onclick = function() {
    showSlider('prev');
}

// Auto-play initialization
function startAutoPlay() {
    runNextAuto = setTimeout(() => {
        nextBtn.click();
    }, timeAutoNext);
}

startAutoPlay();

// Reset animation function
function resetTimeAnimation() {
    runningTime.style.animation = 'none';
    runningTime.offsetHeight; // Trigger reflow
    runningTime.style.animation = null;
    runningTime.style.animation = 'runningTime 7s linear 1 forwards';
}

// Update indicators
function updateIndicators() {
    indicators.forEach((indicator, index) => {
        if (index === currentSlide % 3) {
            indicator.classList.add('active');
        } else {
            indicator.classList.remove('active');
        }
    });
}

// Main slider function
function showSlider(type) {
    let sliderItemsDom = list.querySelectorAll('.carousel .list .item');
    
    if (type === 'next') {
        list.appendChild(sliderItemsDom[0]);
        carousel.classList.add('next');
        currentSlide = (currentSlide + 1) % totalSlides;
    } else {
        list.prepend(sliderItemsDom[sliderItemsDom.length - 1]);
        carousel.classList.add('prev');
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    }

    // Clear transition timeout
    clearTimeout(runTimeOut);
    runTimeOut = setTimeout(() => {
        carousel.classList.remove('next');
        carousel.classList.remove('prev');
    }, timeRunning);

    // Reset auto-play
    clearTimeout(runNextAuto);
    startAutoPlay();

    // Reset animation
    resetTimeAnimation();

    // Update indicators
    updateIndicators();
}

// Indicator click events
indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
        let difference = index - (currentSlide % 3);
        
        if (difference > 0) {
            for (let i = 0; i < difference; i++) {
                setTimeout(() => nextBtn.click(), i * 100);
            }
        } else if (difference < 0) {
            for (let i = 0; i < Math.abs(difference); i++) {
                setTimeout(() => prevBtn.click(), i * 100);
            }
        }
    });
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
        nextBtn.click();
    } else if (e.key === 'ArrowLeft') {
        prevBtn.click();
    }
});

// Touch swipe support
let touchStartX = 0;
let touchEndX = 0;

carousel.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

carousel.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    if (touchEndX < touchStartX - 50) {
        nextBtn.click();
    }
    if (touchEndX > touchStartX + 50) {
        prevBtn.click();
    }
}

// Pause on hover
carousel.addEventListener('mouseenter', () => {
    clearTimeout(runNextAuto);
    runningTime.style.animationPlayState = 'paused';
});

carousel.addEventListener('mouseleave', () => {
    startAutoPlay();
    runningTime.style.animationPlayState = 'running';
});

// Initial animation start
resetTimeAnimation();
updateIndicators();

// Preload images for better performance
function preloadImages() {
    const items = document.querySelectorAll('.list .item');
    items.forEach(item => {
        const bgImage = item.style.backgroundImage;
        const imageUrl = bgImage.slice(5, -2); // Remove url(" and ")
        const img = new Image();
        img.src = imageUrl;
    });
}

// Call preload on page load
window.addEventListener('load', preloadImages);