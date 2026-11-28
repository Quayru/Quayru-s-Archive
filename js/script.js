const slider = document.querySelector('.hero-slider');
const dotsContainer = document.querySelector('.slider-dots');
const artist = document.querySelector('.fanart-artist');
const closeButton = document.querySelector('.fanart-close');

let fanarts = [];

let current = 0;
let autoSlide;

const slides = [];
const dots = [];

/* ==========================
   CLOSE FANART
========================== */

if (closeButton) {

    closeButton.addEventListener('click', (e) => {

        e.stopPropagation();

        slider.style.opacity = '0';

setTimeout(() => {

    slider.style.display = 'none';

    document.body.classList.add(
        'fanart-hidden'
    );

}, 400);

    });

}

/* ==========================
   LOAD FANARTS
========================== */

async function loadFanarts() {

    try {

        const response = await fetch('/api/fanarts');

        fanarts = await response.json();

        buildSlider();

    } catch (error) {

        console.error(
            'Failed to load fanarts:',
            error
        );

    }

}

/* ==========================
   BUILD SLIDES
========================== */

function buildSlider() {

    fanarts.forEach((fanart, index) => {

        const img =
            document.createElement('img');

        img.src =
            `assets/fanart_section/${fanart.file}`;

        img.classList.add('slide');

        img.draggable = false;

        if (index === 0) {

            img.classList.add('active');

        }

        slider.prepend(img);

        slides.push(img);

    });

    buildDots();

    updateSlider();

    startAutoSlide();

}

/* ==========================
   BUILD DOTS
========================== */

function buildDots() {

    fanarts.forEach((fanart, index) => {

        const dot =
            document.createElement('span');

        dot.classList.add('dot');

        if (index === 0) {

            dot.classList.add('active');

        }

        dot.addEventListener(
            'click',
            (e) => {

                e.stopPropagation();

                current = index;

                updateSlider();

                startAutoSlide();

            }
        );

        dotsContainer.appendChild(dot);

        dots.push(dot);

    });

}

/* ==========================
   UPDATE
========================== */

function updateSlider() {

    slides.forEach(slide => {

        slide.classList.remove('active');

    });

    dots.forEach(dot => {

        dot.classList.remove('active');

    });

    slides[current].classList.add(
        'active'
    );

    dots[current].classList.add(
        'active'
    );

    /* restart progress animation */

    void dots[current].offsetWidth;

    artist.innerHTML = '';

    const artistData =
        fanarts[current].artists;

    artistData.forEach(
        (entry, index) => {

            const link =
                document.createElement('a');

            link.href = entry.link;

            link.target = '_blank';

            link.rel =
                'noopener noreferrer';

            link.textContent =
                entry.name;

            link.classList.add(
                'fanart-link'
            );

            artist.appendChild(link);

            if (
                index <
                artistData.length - 2
            ) {

                artist.append(', ');

            } else if (
                index ===
                artistData.length - 2
            ) {

                artist.append(' & ');

            }

        }
    );

}

/* ==========================
   NEXT
========================== */

function nextSlide() {

    current++;

    if (current >= fanarts.length) {

        current = 0;

    }

    updateSlider();

}

/* ==========================
   AUTOPLAY
========================== */

function startAutoSlide() {

    clearInterval(autoSlide);

    autoSlide = setInterval(() => {

        nextSlide();

    }, 5000);

}

/* ==========================
   IMAGE CLICK
========================== */

if (slider) {

    slider.addEventListener('click', () => {

        nextSlide();

        startAutoSlide();

    });

}

/* ==========================================
   NAVIGATION
========================================== */

const menuButton =
    document.querySelector('.menu-btn');

const socialButton =
    document.querySelector('.social-btn');

const socialIcon =
    document.querySelector('#social-icon');

const socialPanel =
    document.querySelector('.social-panel');

const navColumn =
    document.querySelector('.navigation-column');

const projectToggle =
    document.querySelector('.project-toggle');

const projectLinks =
    document.querySelector('.project-links');

const expandedArrow =
    document.querySelector('.expanded-arrow');

/* ==========================================
   STICKY NAVIGATION
========================================== */

const pagePanel =
    document.querySelector('.page-panel');

function updateNavigation() {

    if (!navColumn || !pagePanel) return;

    const panelTop =
        pagePanel.getBoundingClientRect().top;

    const centeredTop =
        (window.innerHeight / 2) -
        (navColumn.offsetHeight / 2);

    if (panelTop > 0) {

        /* Top of page visible */

        navColumn.style.top =
            `${panelTop}px`;

    } else {

        /* Top has scrolled away */

        navColumn.style.top =
            `${centeredTop}px`;

    }
}

window.addEventListener(
    'scroll',
    updateNavigation
);

window.addEventListener(
    'resize',
    updateNavigation
);

updateNavigation();;
    
/* ==========================================
   MENU BUTTON
========================================== */

if (
    menuButton &&
    navColumn
) {

    menuButton.addEventListener(
        'click',
        (event) => {

            event.stopPropagation();

            navColumn.classList.toggle(
                'menu-open'
            );

            socialPanel?.classList.remove(
                'active'
            );

            socialButton?.classList.remove(
                'active'
            );

            if (socialIcon) {

                socialIcon.src =
                    'assets/navigation/icon_socials.png';

            }

        }
    );

}

/* ==========================================
   EXPANDED MENU CLOSE
========================================== */

if (
    expandedArrow &&
    navColumn
) {

    expandedArrow.addEventListener(
        'click',
        (event) => {

            event.stopPropagation();

            navColumn.classList.remove(
                'menu-open'

                
            );

        }
    );

}

/* ==========================================
   SOCIAL BUTTON
========================================== */

if (
    socialButton &&
    socialPanel
) {

    socialButton.addEventListener(
        'click',
        (event) => {

            event.stopPropagation();

            navColumn?.classList.remove(
                'menu-open'
            );

            const opening =
                !socialPanel.classList.contains(
                    'active'
                );

            socialPanel.classList.toggle(
                'active',
                opening
            );

            socialButton.classList.toggle(
                'active',
                opening
            );

            if (socialIcon) {

                socialIcon.src = opening
                    ? 'assets/navigation/icon_arrow.png'
                    : 'assets/navigation/icon_socials.png';

            }

        }
    );

}

/* ==========================================
   PROJECT DROPDOWN
========================================== */

if (
    projectToggle &&
    projectLinks
) {

    projectToggle.addEventListener(
        'click',
        () => {

            projectLinks.classList.toggle(
                'active'
            );

            const indicator =
                projectToggle.querySelector(
                    '.project-expand'
                );

            if (indicator) {

                indicator.textContent =
                    projectLinks.classList.contains(
                        'active'
                    )
                    ? '−'
                    : '+';

            }

        }
    );

}

/* ==========================
   START
========================== */

loadFanarts();

