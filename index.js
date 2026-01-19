document.querySelectorAll('.carousel-wrapper').forEach(wrapper => {
    const slides = wrapper.querySelectorAll('.slide');
    const prevBtn = wrapper.querySelector('.btn-prev');
    const nextBtn = wrapper.querySelector('.btn-next');
    let index = 0;

    // 🔇 Forzar silencio en todos los videos
    slides.forEach(slide => {
        if (slide.tagName === 'VIDEO') {
            slide.muted = true;
            slide.volume = 0;

            // Evita que el usuario active el audio
            slide.addEventListener('volumechange', () => {
                slide.muted = true;
                slide.volume = 0;
            });
        }
    });

    function showSlide(i) {
        slides.forEach(slide => {
            slide.classList.remove('active');

            // ⏸️ Pausa videos ocultos
            if (slide.tagName === 'VIDEO') {
                slide.pause();
                slide.currentTime = 0;
            }
        });

        slides[i].classList.add('active');

        // ▶️ Reproduce video activo (si es video)
        if (slides[i].tagName === 'VIDEO') {
            slides[i].play();
        }
    }

    prevBtn.addEventListener('click', () => {
        index = (index - 1 + slides.length) % slides.length;
        showSlide(index);
    });

    nextBtn.addEventListener('click', () => {
        index = (index + 1) % slides.length;
        showSlide(index);
    });
});
