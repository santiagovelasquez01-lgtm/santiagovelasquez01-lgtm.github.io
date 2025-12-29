
// Carrusel simple para las tarjetas de herramientas
(function () {
    const track = document.querySelector('.carousel-blogs .blogs-track');
    const cards = Array.from(track.querySelectorAll('.card-blog'));
    const prevBtn = document.querySelector('.carousel-blogs .prev');
    const nextBtn = document.querySelector('.carousel-blogs .next');
    let currentIndex = 0;
    let cardsPerView = 3;

    function updateCardsPerView() {
        const w = window.innerWidth;
        if (w <= 600) cardsPerView = 1;
        else if (w <= 900) cardsPerView = 2;
        else cardsPerView = 3;
    }

    function update() {
        updateCardsPerView();
        const gap = parseFloat(getComputedStyle(track).gap) || 0;
        const card = cards[0];
        const cardWidth = card.getBoundingClientRect().width + gap;
        const maxIndex = Math.max(0, cards.length - cardsPerView);
        if (currentIndex > maxIndex) currentIndex = maxIndex;
        const translateX = -(cardWidth * currentIndex);
        track.style.transform = `translateX(${translateX}px)`;
        prevBtn.disabled = currentIndex === 0;
        nextBtn.disabled = currentIndex === maxIndex;
    }

    prevBtn.addEventListener('click', () => {
        currentIndex = Math.max(0, currentIndex - 1);
        update();
    });

    nextBtn.addEventListener('click', () => {
        const maxIndex = Math.max(0, cards.length - cardsPerView);
        currentIndex = Math.min(maxIndex, currentIndex + 1);
        update();
    });

    window.addEventListener('resize', () => requestAnimationFrame(update));
    window.addEventListener('load', () => requestAnimationFrame(update));
    // init
    requestAnimationFrame(update);
})();