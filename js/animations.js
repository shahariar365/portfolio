/**
 * animations.js — GSAP hero entrance animation.
 * Requires GSAP to be loaded globally via CDN before this module runs.
 */

export function init() {
    // Ensure GSAP is available
    if (typeof gsap === 'undefined') {
        console.warn('[animations] GSAP not loaded — skipping hero animation.');
        return;
    }

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.from('.hero-profile', { opacity: 0, scale: 0.8, duration: 0.8, ease: 'back.out(1.7)' })
      .from('.hero-label', { opacity: 0, y: 20, duration: 0.6 }, '-=0.4')
      .from('.hero-name', { opacity: 0, y: 40, duration: 0.8 }, '-=0.3')
      .from('.hero-title-row', { opacity: 0, y: 20, duration: 0.6 }, '-=0.4')
      .from('.hero-tagline', { opacity: 0, y: 20, duration: 0.6 }, '-=0.3')
      .from('.hero-cta .btn', { opacity: 0, y: 20, duration: 0.5, stagger: 0.15 }, '-=0.3')
      .from('.hero-highlights .highlight-item', { opacity: 0, y: 20, duration: 0.5, stagger: 0.1 }, '-=0.2')
      .from('.hero-socials a', { opacity: 0, y: 20, duration: 0.5, stagger: 0.1 }, '-=0.2')
      .from('.hero-competencies .competency-tag', { opacity: 0, y: 20, duration: 0.5, stagger: 0.1 }, '-=0.3')
      .from('.ticker-tape', { opacity: 0, duration: 0.6 }, '-=0.2');
}
