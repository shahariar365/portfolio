/**
 * observer.js — IntersectionObserver for reveal animations and skill bar fills.
 */


export function init() {
    // Observe .reveal elements  
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            entry.target.classList.add('visible');

            // Trigger skill bar fills within the revealed element
            entry.target.querySelectorAll('.skill-fill').forEach((bar) => {
                const w = bar.getAttribute('data-width');
                setTimeout(() => { bar.style.width = w + '%'; }, 200);
            });
        });
    }, { threshold: 0.15 });

    document.querySelectorAll('.reveal').forEach((el) => {
        revealObserver.observe(el);
    });

}
