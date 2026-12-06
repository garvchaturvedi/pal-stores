// script.js - Pal Stores
// One file for all pages. Each function first checks that its part
// of the page exists, because not every page has every element.

// Small helper: shows or hides an element using the "hidden" class
function showElement(element, shouldShow) {
    if (shouldShow === true) {
        element.classList.remove('hidden');
    } else {
        element.classList.add('hidden');
    }
}

// ---------- MOBILE MENU ----------
function setupMenu() {
    const menuButton = document.getElementById('menu-button');
    const navLinks = document.getElementById('nav-links');

    menuButton.addEventListener('click', function () {
        navLinks.classList.toggle('open');
        if (navLinks.classList.contains('open')) {
            menuButton.textContent = 'Close';
        } else {
            menuButton.textContent = 'Menu';
        }
    });
}

// ---------- DARK / LIGHT MODE ----------
function setupTheme() {
    const themeButton = document.getElementById('theme-button');
    const pageBody = document.getElementById('top'); // the body has id="top"

    themeButton.addEventListener('click', function () {
        pageBody.classList.toggle('dark');
        if (pageBody.classList.contains('dark')) {
            themeButton.textContent = 'Light mode';
        } else {
            themeButton.textContent = 'Dark mode';
        }
    });
}

// ---------- BACK TO TOP ----------
// The link stays hidden until the visitor starts scrolling
function setupBackToTop() {
    const topLink = document.getElementById('top-link');

    document.addEventListener('scroll', function () {
        topLink.classList.add('show');
    });
}

// ---------- IMAGE SLIDER (home page) ----------
function setupSlider() {
    const slider = document.getElementById('slider');
    if (slider === null) {
        return;
    }

    const slides = document.getElementsByClassName('slide');
    const dotsBox = document.getElementById('dots-box');
    const prevButton = document.getElementById('prev-button');
    const nextButton = document.getElementById('next-button');
    let currentIndex = 0;

    // Make one dot button for every slide
    for (let i = 0; i < slides.length; i++) {
        const dot = document.createElement('button');
        dot.setAttribute('type', 'button');
        dot.setAttribute('title', `Show photo ${i + 1}`);
        dot.classList.add('dot');
        dotsBox.appendChild(dot);
    }
    const dots = dotsBox.children;

    // Hides the old slide and shows the new one
    function showSlide(newIndex) {
        slides[currentIndex].classList.remove('active');
        dots[currentIndex].classList.remove('dot-active');
        currentIndex = newIndex;
        slides[currentIndex].classList.add('active');
        dots[currentIndex].classList.add('dot-active');
    }

    showSlide(0);

    // With only one photo there is nothing to slide, so hide the controls
    if (slides.length < 2) {
        showElement(prevButton, false);
        showElement(nextButton, false);
        showElement(dotsBox, false);
        return;
    }

    // % makes the index go back to 0 after the last slide
    nextButton.addEventListener('click', function () {
        showSlide((currentIndex + 1) % slides.length);
    });

    prevButton.addEventListener('click', function () {
        showSlide((currentIndex - 1 + slides.length) % slides.length);
    });

    // Event delegation: one listener for all the dots
    dotsBox.addEventListener('click', function (e) {
        for (let i = 0; i < dots.length; i++) {
            if (dots[i] === e.target) {
                showSlide(i);
            }
        }
    });

    // Change the photo by itself every 5 seconds
    setInterval(function () {
        showSlide((currentIndex + 1) % slides.length);
    }, 5000);
}

// ---------- PRODUCT FILTER AND SEARCH (products page) ----------
function setupProducts() {
    const productsBox = document.getElementById('products-box');
    if (productsBox === null) {
        return;
    }

    const filterBox = document.getElementById('filter-buttons');
    const searchBox = document.getElementById('search-box');
    const searchButton = document.getElementById('search-button');
    const infoLine = document.getElementById('category-info');
    const countLine = document.getElementById('result-count');
    const noResult = document.getElementById('no-result');
    const cards = productsBox.children;

    // Object: category name -> message (the keys match the button ids)
    const categoryInfo = {
        all: 'Showing every category at Pal Stores.',
        groceries: 'Showing daily groceries.',
        household: 'Showing household items.',
        stationery: 'Showing stationery.'
    };
    let currentCategory = 'all';

    // Shows only the cards that match the category AND the search text
    function updateProducts() {
        const searchText = searchBox.value.trim().toLowerCase();
        let visibleCount = 0;

        for (const card of cards) {
            const matchesCategory = currentCategory === 'all' || card.classList.contains(currentCategory);
            const matchesSearch = card.textContent.toLowerCase().indexOf(searchText) !== -1;

            if (matchesCategory && matchesSearch) {
                showElement(card, true);
                visibleCount++;
            } else {
                showElement(card, false);
            }
        }

        countLine.innerText = `Showing ${visibleCount} of ${productsBox.childElementCount} categories`;
        showElement(noResult, visibleCount === 0);
    }

    // Event delegation: one click listener for all filter buttons
    filterBox.addEventListener('click', function (e) {
        if (e.target.classList.contains('filter-button') === false) {
            return;
        }
        const category = e.target.getAttribute('id');
        if (Object.keys(categoryInfo).includes(category) === false) {
            return;
        }

        currentCategory = category;
        for (const button of filterBox.children) {
            button.classList.remove('active');
        }
        e.target.classList.add('active');
        infoLine.innerText = categoryInfo[category];
        updateProducts();
    });

    // keydown happens BEFORE the new letter is in the box,
    // so we wait 0 milliseconds and then read the box
    searchBox.addEventListener('keydown', function () {
        setTimeout(updateProducts, 0);
    });
    searchButton.addEventListener('click', updateProducts);

    updateProducts();
}

// ---------- GALLERY CAPTION (contact page) ----------
function setupGallery() {
    const gallery = document.getElementById('gallery');
    if (gallery === null) {
        return;
    }
    const caption = document.getElementById('gallery-caption');

    // Event delegation: e.target is the photo under the mouse,
    // e.currentTarget is the gallery box itself
    gallery.addEventListener('mouseover', function (e) {
        if (e.target !== e.currentTarget) {
            caption.innerText = e.target.getAttribute('alt');
        }
    });
}

// ---------- START EVERYTHING WHEN THE PAGE IS READY ----------
document.addEventListener('DOMContentLoaded', function () {
    setupMenu();
    setupTheme();
    setupBackToTop();
    setupSlider();
    setupProducts();
    setupGallery();
});
