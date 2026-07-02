import { projects } from '../data/portfolio.js';

export function init() {
    const container = document.getElementById('projectsContainer');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCountEl = document.getElementById('projectCount');
    const projectCountAboutEl = document.getElementById('projectCountAbout');

    if (!container) return;

    // Set initial project count
    if (projectCountEl) {
        projectCountEl.textContent = `${projects.length}+`;
    }
    if (projectCountAboutEl) {
        projectCountAboutEl.textContent = `${projects.length}+`;
    }

    // Render all projects ONCE
    projects.forEach(project => {
        const card = document.createElement('div');
        card.className = 'project-card reveal';
        
        // Store tools for filtering
        card.dataset.tools = project.tools.join(',');
        
        const toolsHtml = project.tools.map(tool => `<span class="tool-tag">${tool}</span>`).join('');
        const rolesHtml = project.roles ? project.roles.map(role => `<span class="role-tag">${role}</span>`).join('') : '';

        const sanitizedTitle = project.title.replace(/[^\w\s-]/g, '').replace(/\s+/g, '-').toLowerCase();
        const imgSrc = project.image || `images/${sanitizedTitle}.jpg`;
        const imgFallback = `images/${sanitizedTitle}.png`;

        card.innerHTML = `
            <div class="project-image-wrapper">
                <img src="${imgSrc}" alt="${project.title}" class="project-img" onerror="this.onerror=null; this.src='${imgFallback}'; if(this.src.includes('png')){ this.src='images/profile.jpeg'; }" />
            </div>
            <div class="project-content">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-subtitle">${project.subtitle}</p>
                <div class="project-tools">
                    ${toolsHtml}
                </div>
                <div class="project-insight">
                    <span class="insight-label">Key Insight</span>
                    ${project.insight}
                </div>
                <div class="project-roles">
                    ${rolesHtml}
                </div>
                <a href="${project.github}" target="_blank" rel="noopener" class="project-link">
                    View Project
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                </a>
            </div>
        `;
        container.appendChild(card);
    });

    // Filter click handlers
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active class
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filter = btn.getAttribute('data-filter');
            const allCards = container.querySelectorAll('.project-card');
            
            allCards.forEach(card => {
                const tools = card.dataset.tools || '';
                let show = false;
                
                if (filter === 'All') {
                    show = true;
                } else if (filter === 'Other') {
                    show = !tools.includes('SQL') && !tools.includes('Python') && !tools.includes('Power BI');
                } else {
                    show = tools.includes(filter);
                }
                
                if (show) {
                    card.style.display = 'flex';
                    // Slight animation for filtered items
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(10px)';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.display = 'none';
                }
            });
            
            if (window.ScrollTrigger) {
                window.ScrollTrigger.refresh();
            }
        });
    });
}
