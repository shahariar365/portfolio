/**
 * theme.js — Light/dark toggle with localStorage persistence.
 */

export function init() {
    const toggleButtons = document.querySelectorAll('.theme-toggle');

    // Restore saved theme
    const saved = localStorage.getItem('theme');
    if (saved === 'light') {
        document.documentElement.setAttribute('data-theme', 'light');
        updateIcons('☾');
    }

    // Bind all toggle buttons
    toggleButtons.forEach((btn) => {
        btn.addEventListener('click', toggle);
    });
}

function toggle() {
    const html = document.documentElement;
    const isLight = html.getAttribute('data-theme') === 'light';

    html.setAttribute('data-theme', isLight ? 'dark' : 'light');
    updateIcons(isLight ? '☀' : '☾');
    localStorage.setItem('theme', isLight ? 'dark' : 'light');
}

function updateIcons(symbol) {
    document.querySelectorAll('.theme-toggle').forEach((btn) => {
        btn.textContent = symbol;
    });
}
