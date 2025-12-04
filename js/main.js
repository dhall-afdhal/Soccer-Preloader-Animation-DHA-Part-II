// Main JavaScript for Preloader Showcase

function showPreloader(preloaderId) {
    const overlay = document.getElementById('preloaderOverlay');
    const content = document.getElementById('preloaderContent');
    
    // Clear previous content
    content.innerHTML = '';
    
    // Create new preloader
    if (Preloaders[preloaderId]) {
        Preloaders[preloaderId](content);
    }
    
    // Show overlay
    overlay.classList.add('active');
    
    // Auto-hide after 5 seconds (or you can remove this for manual close)
    setTimeout(() => {
        hidePreloader();
    }, 5000);
}

function hidePreloader() {
    const overlay = document.getElementById('preloaderOverlay');
    overlay.classList.remove('active');
}

// Close overlay on click
document.getElementById('preloaderOverlay').addEventListener('click', function(e) {
    if (e.target === this) {
        hidePreloader();
    }
});

// Close overlay on ESC key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        hidePreloader();
    }
});

// Initialize all preloaders in demo cards
document.addEventListener('DOMContentLoaded', function() {
    const demoCards = document.querySelectorAll('.preloader-demo');
    demoCards.forEach((card, index) => {
        const preloaderId = `preloader${index + 1}`;
        if (Preloaders[preloaderId]) {
            Preloaders[preloaderId](card);
        }
    });
});

