/**
 * typewriter.js — Cycles through role titles with type/delete effect.
 */

import { roles } from '../data/portfolio.js';

export function init() {
    const el = document.getElementById('typewriter');
    if (!el) return;

    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const current = roles[wordIndex];

        if (isDeleting) {
            el.textContent = current.substring(0, charIndex--);
            if (charIndex < 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % roles.length;
                setTimeout(type, 400);
                return;
            }
            setTimeout(type, 40);
        } else {
            el.textContent = current.substring(0, charIndex++);
            if (charIndex > current.length) {
                isDeleting = true;
                setTimeout(type, 2000);
                return;
            }
            setTimeout(type, 80);
        }
    }

    setTimeout(type, 1000);
}
