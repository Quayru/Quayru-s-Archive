const slider =
    document.querySelector('.hero-slider');

const dotsContainer =
    document.querySelector('.slider-dots');

const artist =
    document.querySelector('.fanart-artist');

const description =
    document.querySelector('.fanart-description');

let fanarts = [];
let current = 0;
let autoSlide = null;

const slides = [];
const dots = [];

/* ==========================================
   LOAD FANARTS
========================================== */

async function loadFanarts() {

    try {

        const response =
            await fetch('/api/fanarts');

        fanarts =
            await response.json();

        if (
            !Array.isArray(fanarts) ||
            !fanarts.length
        ) {
            return;
        }

        buildSlider();

    } catch (error) {

        console.error(
            'Failed to load fanarts:',
            error
        );

    }

}

/* ==========================================
   BUILD SLIDER
========================================== */

function buildSlider() {

    fanarts.forEach(
        (fanart, index) => {

            const img =
                document.createElement(
                    'img'
                );

            img.src =
                `assets/fanart_section/${fanart.file}`;

            img.classList.add(
                'slide'
            );

            if (index === 0) {

                img.classList.add(
                    'active'
                );

            }

            slider.prepend(img);

            slides.push(img);

        }
    );

    buildDots();

    updateSlider();

    startAutoSlide();

}

/* ==========================================
   BUILD DOTS
========================== */

function buildDots() {

    fanarts.forEach(
        (_, index) => {

            const dot =
                document.createElement(
                    'span'
                );

            dot.classList.add(
                'dot'
            );

            if (index === 0) {

                dot.classList.add(
                    'active'
                );

            }

            dot.addEventListener(
                'click',
                event => {

                    event.stopPropagation();

                    current = index;

                    updateSlider();

                    startAutoSlide();

                }
            );

            dotsContainer.appendChild(
                dot
            );

            dots.push(dot);

        }
    );

}

/* ==========================================
   UPDATE ARTIST
========================================== */

function updateArtist() {

    if (!artist) return;

    artist.innerHTML = '';

    const artistData =
        fanarts[current].artists;

    artistData.forEach(
        (entry, index) => {

            const link =
                document.createElement(
                    'a'
                );

            link.href =
                entry.link;

            link.target =
                '_blank';

            link.rel =
                'noopener noreferrer';

            link.textContent =
                entry.name;

            link.classList.add(
                'fanart-link'
            );

            artist.appendChild(
                link
            );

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

/* ==========================================
   UPDATE DESCRIPTION
========================================== */

function updateDescription() {

    if (
        !description ||
        !fanarts[current]
    ) {
        return;
    }

    description.textContent =
        fanarts[current].description || '';

}

/* ==========================================
   UPDATE SLIDER
========================================== */

function updateSlider() {

    slides.forEach(
        slide =>
            slide.classList.remove(
                'active'
            )
    );

    dots.forEach(
        dot =>
            dot.classList.remove(
                'active'
            )
    );

    if (slides[current]) {

        slides[current].classList.add(
            'active'
        );

    }

    if (dots[current]) {

        dots[current].classList.add(
            'active'
        );

    }

    updateArtist();

    updateDescription();

}

/* ==========================================
   NEXT SLIDE
========================================== */

function nextSlide() {

    current++;

    if (
        current >= fanarts.length
    ) {

        current = 0;

    }

    updateSlider();

}

/* ==========================================
   AUTOPLAY
========================================== */

function startAutoSlide() {

    clearInterval(
        autoSlide
    );

    autoSlide =
        setInterval(
            nextSlide,
            5000
        );

}

/* ==========================================
   CLICK TO ADVANCE
========================================== */

if (slider) {

    slider.addEventListener(
        'click',
        () => {

            nextSlide();

            startAutoSlide();

        }
    );

}

/* ==========================================
   PAGE NAVIGATION
========================================== */

const tabs =
    document.querySelectorAll('.nav-tab');

const screens =
    document.querySelectorAll('.page-screen');

function updateTabHeight(tab) {

    const text =
        tab.querySelector('.nav-text');

    if (!text) return;

    const chars =
        text.textContent
            .trim()
            .length;

    const height =
        Math.max(
            180,
            110 + (chars * 18)
        );

    tab.style.setProperty(
        '--active-height',
        `${height}px`
    );
}

function activatePage(pageId) {

    tabs.forEach(tab => {

        tab.classList.remove('active');

        tab.classList.add('collapsed');
    });

    screens.forEach(screen => {

        screen.classList.remove('active');
    });

    const activeTab =
        document.querySelector(
            `[data-page="${pageId}"]`
        );

    const activeScreen =
        document.getElementById(pageId);

if (activeTab) {

    activeTab.classList.remove(
        'collapsed'
    );

    activeTab.classList.add(
        'active'
    );

    updateTabHeight(
        activeTab
    );

    moveTabToFront(
        activeTab
    );
}


    if (activeScreen) {

        activeScreen.classList.add(
            'active'
        );
    }

    window.location.hash =
        pageId;
}

/* ==========================================
   TAB EVENTS
========================================== */

tabs.forEach(tab => {

    tab.addEventListener(
        'click',
        event => {

            event.preventDefault();

            const pageId =
                tab.dataset.page;

            activatePage(pageId);
        }
    );
});

/* ==========================================
   HASH LOAD
========================================== */

window.addEventListener(
    'load',
    () => {

        const pageId =
            window.location.hash
                .replace('#', '');

        if (
            pageId &&
            document.getElementById(pageId)
        ) {

            activatePage(pageId);

        } else {

            activatePage(
                'welcome'
            );
        }
    }
);

/* ==========================================
   REORDER TABS
========================================== */

function moveTabToFront(activeTab) {

    const nav =
        document.querySelector(
            '.navigation-column'
        );

    nav.prepend(activeTab);
}

/* ==========================================
   CUSTOM SCROLLBARS
========================================== */

const scrollRegions =
    document.querySelectorAll(
        '.scroll-region'
    );

scrollRegions.forEach(region => {

    const content =
        region.querySelector(
            '.page-content'
        );

    const track =
        region.querySelector(
            '.scroll-track'
        );

    const thumb =
        region.querySelector(
            '.scroll-thumb'
        );

    if (
        !content ||
        !track ||
        !thumb
    ) {
        return;
    }

    let fadeTimer;

    function updateScrollbar() {

        const visibleHeight =
            content.clientHeight;

        const totalHeight =
            content.scrollHeight;

        const ratio =
            visibleHeight /
            totalHeight;

        const thumbHeight =
            Math.max(
                35,
                visibleHeight * ratio
            );

        const maxScroll =
            totalHeight -
            visibleHeight;

        const maxThumbTravel =
            visibleHeight -
            thumbHeight;

        const thumbTop =
            maxScroll > 0
                ? (
                    content.scrollTop /
                    maxScroll
                  ) *
                  maxThumbTravel
                : 0;

        thumb.style.height =
            `${thumbHeight}px`;

        thumb.style.transform =
            `translateY(${thumbTop}px)`;
    }

    function showScrollbar() {

        track.classList.add(
            'visible'
        );

        clearTimeout(
            fadeTimer
        );

        fadeTimer =
            setTimeout(
                () => {

                    track.classList.remove(
                        'visible'
                    );

                },
                2000
            );
    }

    updateScrollbar();

    content.addEventListener(
        'scroll',
        () => {

            updateScrollbar();

            showScrollbar();
        }
    );

    window.addEventListener(
        'resize',
        updateScrollbar
    );
});

/* ==========================================
   START
========================================== */

loadFanarts();