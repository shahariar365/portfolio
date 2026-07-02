/**
 * navbar.js — Sticky shrink navbar + mobile menu toggle.
 */

export function init() {
    const nav = document.getElementById('navbar');
    const mobileToggle = document.getElementById('mobileToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileClose = document.getElementById('mobileClose');

    // Scroll shrink
    window.addEventListener('scroll', () => {
        if (window.scrollY > 80) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // Mobile menu
    mobileToggle.addEventListener('click', () => {
        mobileMenu.classList.add('active');
    });

    mobileClose.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
    });

    // Close mobile menu on link click
    mobileMenu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
        });
    });
}
