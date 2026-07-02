/**
 * counter.js — Animates stat numbers from 0 to target value.
 */

export function animateCounters() {
    const counters = document.querySelectorAll('.stat-number[data-count]');

    counters.forEach((counter) => {
        const target = parseInt(counter.dataset.count, 10);
        const duration = 1500;
        const start = performance.now();

        function tick(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
            counter.textContent = Math.round(eased * target);
            if (progress < 1) requestAnimationFrame(tick);
        }

        requestAnimationFrame(tick);
    });
}
