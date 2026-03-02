document.addEventListener('DOMContentLoaded', function () {
    // --- Swiper Initialization ---
    // Only initialize Swiper if the library is loaded and the element exists
    const swiperElement = document.querySelector(".mySwiper");
    if (swiperElement && typeof Swiper !== 'undefined') {
        var swiper = new Swiper(".mySwiper", {
            effect: "coverflow",
            grabCursor: true,
            centeredSlides: true,
            slidesPerView: "auto",
            initialSlide: 7,
            loop: true,
            coverflowEffect: {
                rotate: 0,
                stretch: -30,
                depth: 150,
                modifier: 1,
                slideShadows: true,
            },
            navigation: {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
            },
            keyboard: {
                enabled: true,
                onlyInViewport: false,
            },
            mousewheel: {
                enabled: true,
                thresholdDelta: 50,
                forceToAxis: true,
            },
            a11y: {
                prevSlideMessage: 'Previous slide',
                nextSlideMessage: 'Next slide',
            },
        });
    }

    // --- Wallpaper Modal Logic ---
    const modal = document.getElementById('wallpaperModal');
    if (modal) {
        const modalImg = document.getElementById('modalImg');
        const downloadBtn = document.getElementById('downloadBtn');
        const closeBtn = document.querySelector('.close-modal');
        const wallpaperItems = document.querySelectorAll('.wallpaper-item img');

        wallpaperItems.forEach(img => {
            img.parentElement.addEventListener('click', () => {
                modal.classList.add('active');
                modalImg.src = img.src;
                downloadBtn.href = img.src;
            });
        });

        const closeModal = () => {
            modal.classList.remove('active');
        };

        if (closeBtn) {
            closeBtn.addEventListener('click', closeModal);
        }

        // Close modal when clicking outside the content
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });

        // Close modal on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('active')) {
                closeModal();
            }
        });
    }
});

