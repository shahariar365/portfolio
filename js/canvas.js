/**
 * canvas.js — Animated dot grid background with mouse interaction.
 */

export function init() {
    const canvas = document.getElementById('dotCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let dots = [];
    let mouse = { x: -1000, y: -1000 };

    const SPACING = 50;
    const DOT_SIZE = 1;
    const INTERACTION_RADIUS = 120;

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        buildDots();
    }

    function buildDots() {
        dots = [];
        const cols = Math.ceil(canvas.width / SPACING) + 1;
        const rows = Math.ceil(canvas.height / SPACING) + 1;

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                dots.push({
                    baseX: c * SPACING,
                    baseY: r * SPACING,
                    size: DOT_SIZE,
                    opacity: 0.15,
                });
            }
        }
    }

    function getThemeColor() {
        const isLight = document.documentElement.getAttribute('data-theme') === 'light';
        return isLight
            ? { r: 10, g: 10, b: 15 }
            : { r: 200, g: 255, b: 0 };
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const color = getThemeColor();

        for (const dot of dots) {
            const dx = mouse.x - dot.baseX;
            const dy = mouse.y - dot.baseY;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < INTERACTION_RADIUS) {
                const factor = 1 - dist / INTERACTION_RADIUS;
                dot.size = DOT_SIZE + factor * 2.5;
                dot.opacity = 0.15 + factor * 0.6;
            } else {
                dot.size += (DOT_SIZE - dot.size) * 0.08;
                dot.opacity += (0.15 - dot.opacity) * 0.08;
            }

            ctx.beginPath();
            ctx.arc(dot.baseX, dot.baseY, dot.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${color.r},${color.g},${color.b},${dot.opacity})`;
            ctx.fill();
        }

        requestAnimationFrame(animate);
    }

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });

    resize();
    animate();
}
