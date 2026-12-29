// Mobile Navigation Toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('show');
    });

    document.querySelectorAll('#navLinks a').forEach((link) => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('show');
        });
    });
}

// Gallery Filtering
const filterButtons = document.querySelectorAll('#gallery .filter-btn[data-filter]');
const galleryItems = document.querySelectorAll('.gallery-item');

filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
        filterButtons.forEach((btn) => btn.classList.remove('active'));
        button.classList.add('active');

        const filter = button.getAttribute('data-filter');

        galleryItems.forEach((item) => {
            const category = item.getAttribute('data-category');
            item.style.display = filter === 'all' || category === filter ? 'block' : 'none';
        });
    });
});

// Lightbox Zoom
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');

const closeLightbox = () => {
    if (lightbox) {
        lightbox.style.display = 'none';
    }
};

if (lightbox && lightboxImg && lightboxCaption && lightboxClose) {
    galleryItems.forEach((item) => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            const caption = item.querySelector('.gallery-caption');
            if (!img || !caption) return;
            lightboxImg.src = img.src;
            lightboxCaption.textContent = caption.textContent;
            lightbox.style.display = 'flex';
        });
    });

    lightboxClose.addEventListener('click', closeLightbox);

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeLightbox();
        }
    });
}

// Dynamic Copyright Year
const yearEl = document.getElementById('year');
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}
