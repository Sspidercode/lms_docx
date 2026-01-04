// Presentation Configuration
const TOTAL_SLIDES = 68;
let currentSlide = 1;

// DOM Elements
const slideImage = document.getElementById('slideImage');
const currentSlideSpan = document.getElementById('currentSlide');
const totalSlidesSpan = document.getElementById('totalSlides');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const progressBar = document.getElementById('progressBar');
const thumbnailPanel = document.getElementById('thumbnailPanel');
const thumbnailToggle = document.getElementById('thumbnailToggle');
const closeThumbnails = document.getElementById('closeThumbnails');
const thumbnailGrid = document.getElementById('thumbnailGrid');
const fullscreenBtn = document.getElementById('fullscreenBtn');

// Details Panel Elements
const detailsPanel = document.getElementById('detailsPanel');
const detailsToggle = document.getElementById('detailsToggle');
const closeDetails = document.getElementById('closeDetails');
const detailsTitle = document.getElementById('detailsTitle');
const detailsTitleHindi = document.getElementById('detailsTitleHindi');
const detailsDescription = document.getElementById('detailsDescription');
const detailsDescriptionHindi = document.getElementById('detailsDescriptionHindi');
const detailsFeatures = document.getElementById('detailsFeatures');

// Initialize
totalSlidesSpan.textContent = TOTAL_SLIDES;
loadSlide(currentSlide);
createThumbnails();

// Load a specific slide
function loadSlide(slideNumber) {
    if (slideNumber < 1 || slideNumber > TOTAL_SLIDES) return;
    
    currentSlide = slideNumber;
    slideImage.src = `${currentSlide}.png`;
    slideImage.alt = `Slide ${currentSlide}`;
    
    // Update UI
    currentSlideSpan.textContent = currentSlide;
    updateProgress();
    updateButtons();
    updateThumbnailActive();
    updateSlideDetails();
    
    // Preload next and previous images
    preloadImages();
}

// Update slide details
function updateSlideDetails() {
    const details = getSlideDetails(currentSlide);
    
    detailsTitle.textContent = details.title;
    detailsTitleHindi.textContent = details.titleHindi;
    detailsDescription.textContent = details.description;
    detailsDescriptionHindi.textContent = details.descriptionHindi;
    
    // Update features list
    detailsFeatures.innerHTML = '';
    if (details.features && details.features.length > 0) {
        details.features.forEach((feature, index) => {
            const li = document.createElement('li');
            const featureText = feature;
            const hindiText = details.featuresHindi && details.featuresHindi[index] ? ` (${details.featuresHindi[index]})` : '';
            li.textContent = featureText + hindiText;
            detailsFeatures.appendChild(li);
        });
    }
}

// Update progress bar
function updateProgress() {
    const progress = (currentSlide / TOTAL_SLIDES) * 100;
    progressBar.style.width = `${progress}%`;
}

// Update navigation buttons
function updateButtons() {
    prevBtn.disabled = currentSlide === 1;
    nextBtn.disabled = currentSlide === TOTAL_SLIDES;
}

// Preload adjacent images for smooth transitions
function preloadImages() {
    if (currentSlide < TOTAL_SLIDES) {
        const nextImg = new Image();
        nextImg.src = `${currentSlide + 1}.png`;
    }
    if (currentSlide > 1) {
        const prevImg = new Image();
        prevImg.src = `${currentSlide - 1}.png`;
    }
}

// Navigation functions
function nextSlide() {
    if (currentSlide < TOTAL_SLIDES) {
        loadSlide(currentSlide + 1);
    }
}

function prevSlide() {
    if (currentSlide > 1) {
        loadSlide(currentSlide - 1);
    }
}

// Create thumbnail grid
function createThumbnails() {
    thumbnailGrid.innerHTML = '';
    
    for (let i = 1; i <= TOTAL_SLIDES; i++) {
        const thumbnailItem = document.createElement('div');
        thumbnailItem.className = 'thumbnail-item';
        if (i === currentSlide) {
            thumbnailItem.classList.add('active');
        }
        
        const img = document.createElement('img');
        img.src = `${i}.png`;
        img.alt = `Slide ${i}`;
        img.loading = 'lazy';
        
        thumbnailItem.appendChild(img);
        thumbnailItem.addEventListener('click', () => {
            loadSlide(i);
            closeThumbnailPanel();
        });
        
        thumbnailGrid.appendChild(thumbnailItem);
    }
}

// Update active thumbnail
function updateThumbnailActive() {
    const thumbnails = document.querySelectorAll('.thumbnail-item');
    thumbnails.forEach((thumb, index) => {
        if (index + 1 === currentSlide) {
            thumb.classList.add('active');
            thumb.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else {
            thumb.classList.remove('active');
        }
    });
}

// Thumbnail panel controls
function toggleThumbnailPanel() {
    thumbnailPanel.classList.toggle('active');
}

function closeThumbnailPanel() {
    thumbnailPanel.classList.remove('active');
}

// Fullscreen functionality
function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(err => {
            console.log('Error attempting to enable fullscreen:', err);
        });
    } else {
        document.exitFullscreen();
    }
}

// Details panel controls
function toggleDetailsPanel() {
    detailsPanel.classList.toggle('active');
}

function closeDetailsPanel() {
    detailsPanel.classList.remove('active');
}

// Event Listeners
prevBtn.addEventListener('click', prevSlide);
nextBtn.addEventListener('click', nextSlide);
thumbnailToggle.addEventListener('click', toggleThumbnailPanel);
closeThumbnails.addEventListener('click', closeThumbnailPanel);
fullscreenBtn.addEventListener('click', toggleFullscreen);
detailsToggle.addEventListener('click', toggleDetailsPanel);
closeDetails.addEventListener('click', closeDetailsPanel);

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
    // Prevent default behavior for arrow keys
    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(e.key)) {
        e.preventDefault();
    }
    
    switch(e.key) {
        case 'ArrowRight':
        case 'ArrowDown':
        case ' ': // Spacebar
            nextSlide();
            break;
        case 'ArrowLeft':
        case 'ArrowUp':
            prevSlide();
            break;
        case 'Home':
            loadSlide(1);
            break;
        case 'End':
            loadSlide(TOTAL_SLIDES);
            break;
        case 'Escape':
            closeThumbnailPanel();
            closeDetailsPanel();
            if (document.fullscreenElement) {
                document.exitFullscreen();
            }
            break;
        case 'f':
        case 'F':
            toggleFullscreen();
            break;
        case 't':
        case 'T':
            toggleThumbnailPanel();
            break;
        case 'd':
        case 'D':
            toggleDetailsPanel();
            break;
    }
});

// Handle image load errors
slideImage.addEventListener('error', function() {
    console.error(`Failed to load image: ${currentSlide}.png`);
    this.alt = `Slide ${currentSlide} - Image not found`;
});

// Touch/Swipe support for mobile
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

document.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
}, { passive: true });

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe left - next slide
            nextSlide();
        } else {
            // Swipe right - previous slide
            prevSlide();
        }
    }
}

// Update fullscreen button icon based on state
document.addEventListener('fullscreenchange', () => {
    if (document.fullscreenElement) {
        fullscreenBtn.innerHTML = `
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"></path>
            </svg>
        `;
    } else {
        fullscreenBtn.innerHTML = `
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"></path>
            </svg>
        `;
    }
});

// Initialize preloading and details
preloadImages();
updateSlideDetails();