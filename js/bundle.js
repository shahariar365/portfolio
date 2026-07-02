(() => {
  // js/canvas.js
  function init() {
    const canvas = document.getElementById("dotCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let dots = [];
    let mouse = { x: -1e3, y: -1e3 };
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
            opacity: 0.15
          });
        }
      }
    }
    function getThemeColor() {
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      return isLight ? { r: 10, g: 10, b: 15 } : { r: 200, g: 255, b: 0 };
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
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });
    resize();
    animate();
  }

  // data/portfolio.js
  var roles = [
    "Data Analyst",
    "BI Developer",
    "Insights Engineer"
  ];
  var projects = [
    {
      title: "Vendor Performance Analytics",
      subtitle: "Supply Chain \xB7 Operations Analysis",
      tools: ["SQL", "Python", "Power BI"],
      insight: "Identified top 5 underperforming vendors causing 40% of supply delays",
      dataset: "Proprietary (YouTube project)",
      roles: ["Operations Analyst", "Supply Chain Analyst"],
      github: "https://github.com/shahariar365/Vendor-Performance-Analytics",
      image: "images/vendor_performance_dashboard.png"
    },
    {
      title: "Power BI End-to-End Finance Analysis",
      subtitle: "Finance \xB7 Business Intelligence",
      tools: ["SQL", "Power BI", "DAX"],
      insight: "Built an interactive finance dashboard tracking transactions, customer segments, fees, tax, and yearly performance",
      dataset: "Finance transaction dataset",
      roles: ["Financial Analyst", "BI Developer", "Data Analyst"],
      github: "https://github.com/shahariar365/PowerBI-End-to-End-Finance-Analysis",
      image: "images/Overview Analysis 2025.png"
    },
    {
      title: "Fish Detection with YOLOv11n",
      subtitle: "Computer Vision \xB7 Deep Learning",
      tools: ["Python", "YOLOv11n", "SSL"],
      insight: "Real-world fish detection using pseudo-labeling and self-supervised learning",
      dataset: "Image dataset",
      roles: ["Computer Vision Engineer"],
      github: "https://github.com/shahariar365/Advanced-Computer-Vision-for-Fresh-Water-Fish-Detection-with-YOLOv11n-SSL-and-Self-SL-Model",
      image: "images/fish-detection-with-yolov11n.jpg"
    },
    {
      title: "Ambufy-AI",
      subtitle: "Smart Ambulance Dispatch System",
      tools: ["JavaScript", "React", "Node.js"],
      insight: "Real-time dispatch mapping and routing for emergency vehicles",
      dataset: "Geospatial data",
      roles: ["Full Stack Developer"],
      github: "https://github.com/shahariar365/Ambufy-AI",
      image: "images/ambufy_ai_dashboard.png"
    },
    {
      title: "Anime Recommender System",
      subtitle: "Recommendation Engine",
      tools: ["Python", "Pandas", "Scikit-learn"],
      insight: "Personalized anime suggestions using collaborative filtering",
      dataset: "Anime Database",
      roles: ["Data Scientist"],
      github: "https://github.com/shahariar365/anime-recommender-system",
      image: "images/anime-recommender-system.png"
    },
    {
      title: "BD Election 2026 Predictive Analytics",
      subtitle: "Predictive Modeling",
      tools: ["Python", "Machine Learning"],
      insight: "Forecasting 2026 election outcomes using historical data trends",
      dataset: "Electoral Data",
      roles: ["Data Analyst"],
      github: "https://github.com/shahariar365/BD-Election-2026-Predictive-Analytics",
      image: "images/bd_election.png"
    },
    {
      title: "Titanic Survival Analysis",
      subtitle: "Exploratory Data Analysis",
      tools: ["Python", "Pandas", "Matplotlib"],
      insight: "Identifying key demographic factors influencing survival rates",
      dataset: "Titanic Dataset (Kaggle)",
      roles: ["Data Analyst"],
      github: "https://github.com/shahariar365/titanic_survival_analysis",
      image: "images/titanic_dashboard.png"
    },
    {
      title: "FileSafe",
      subtitle: "File Saving Web App",
      tools: ["JavaScript"],
      insight: "Secure file storage and management web interface",
      dataset: "None",
      roles: ["Frontend Developer"],
      github: "https://github.com/shahariar365/FileSafe",
      image: "images/filesafe_dashboard.png"
    },
    {
      title: "EnergyMon",
      subtitle: "IoT Energy Monitoring \xB7 Real-Time Control",
      tools: ["Python", "HTML5", "CSS3", "Tuya API"],
      insight: "Reduced energy overhead by 20% through live telemetry, anomaly detection, and remote appliance control",
      dataset: "Tuya Smart Plug telemetry",
      roles: ["IoT Developer", "Data Analyst", "Full Stack Developer"],
      github: "https://github.com/shahariar365/EnergyMon",
      image: "images/energymon_dashboard.png"
    }
  ];

  // js/typewriter.js
  function init2() {
    const el = document.getElementById("typewriter");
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
          setTimeout(type, 2e3);
          return;
        }
        setTimeout(type, 80);
      }
    }
    setTimeout(type, 1e3);
  }

  // js/navbar.js
  function init3() {
    const nav = document.getElementById("navbar");
    const mobileToggle = document.getElementById("mobileToggle");
    const mobileMenu = document.getElementById("mobileMenu");
    const mobileClose = document.getElementById("mobileClose");
    window.addEventListener("scroll", () => {
      if (window.scrollY > 80) {
        nav.classList.add("scrolled");
      } else {
        nav.classList.remove("scrolled");
      }
    });
    mobileToggle.addEventListener("click", () => {
      mobileMenu.classList.add("active");
    });
    mobileClose.addEventListener("click", () => {
      mobileMenu.classList.remove("active");
    });
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.remove("active");
      });
    });
  }

  // js/theme.js
  function init4() {
    const toggleButtons = document.querySelectorAll(".theme-toggle");
    const saved = localStorage.getItem("theme");
    if (saved === "light") {
      document.documentElement.setAttribute("data-theme", "light");
      updateIcons("\u263E");
    }
    toggleButtons.forEach((btn) => {
      btn.addEventListener("click", toggle);
    });
  }
  function toggle() {
    const html = document.documentElement;
    const isLight = html.getAttribute("data-theme") === "light";
    html.setAttribute("data-theme", isLight ? "dark" : "light");
    updateIcons(isLight ? "\u2600" : "\u263E");
    localStorage.setItem("theme", isLight ? "dark" : "light");
  }
  function updateIcons(symbol) {
    document.querySelectorAll(".theme-toggle").forEach((btn) => {
      btn.textContent = symbol;
    });
  }

  // js/observer.js
  function init5() {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        entry.target.querySelectorAll(".skill-fill").forEach((bar) => {
          const w = bar.getAttribute("data-width");
          setTimeout(() => {
            bar.style.width = w + "%";
          }, 200);
        });
      });
    }, { threshold: 0.15 });
    document.querySelectorAll(".reveal").forEach((el) => {
      revealObserver.observe(el);
    });
  }

  // js/tilt.js
  function init6() {
    document.querySelectorAll(".project-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / centerY * -4;
        const rotateY = (x - centerX) / centerX * 4;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "perspective(1000px) rotateX(0) rotateY(0) translateY(0)";
      });
    });
  }

  // js/animations.js
  function init7() {
    if (typeof gsap === "undefined") {
      console.warn("[animations] GSAP not loaded \u2014 skipping hero animation.");
      return;
    }
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.from(".hero-profile", { opacity: 0, scale: 0.8, duration: 0.8, ease: "back.out(1.7)" }).from(".hero-label", { opacity: 0, y: 20, duration: 0.6 }, "-=0.4").from(".hero-name", { opacity: 0, y: 40, duration: 0.8 }, "-=0.3").from(".hero-title-row", { opacity: 0, y: 20, duration: 0.6 }, "-=0.4").from(".hero-tagline", { opacity: 0, y: 20, duration: 0.6 }, "-=0.3").from(".hero-cta .btn", { opacity: 0, y: 20, duration: 0.5, stagger: 0.15 }, "-=0.3").from(".hero-highlights .highlight-item", { opacity: 0, y: 20, duration: 0.5, stagger: 0.1 }, "-=0.2").from(".hero-socials a", { opacity: 0, y: 20, duration: 0.5, stagger: 0.1 }, "-=0.2").from(".hero-competencies .competency-tag", { opacity: 0, y: 20, duration: 0.5, stagger: 0.1 }, "-=0.3").from(".ticker-tape", { opacity: 0, duration: 0.6 }, "-=0.2");
  }

  // js/projects.js
  function init8() {
    const container = document.getElementById("projectsContainer");
    const filterBtns = document.querySelectorAll(".filter-btn");
    const projectCountEl = document.getElementById("projectCount");
    const projectCountAboutEl = document.getElementById("projectCountAbout");
    if (!container) return;
    if (projectCountEl) {
      projectCountEl.textContent = `${projects.length}+`;
    }
    if (projectCountAboutEl) {
      projectCountAboutEl.textContent = `${projects.length}+`;
    }
    projects.forEach((project) => {
      const card = document.createElement("div");
      card.className = "project-card reveal";
      card.dataset.tools = project.tools.join(",");
      const toolsHtml = project.tools.map((tool) => `<span class="tool-tag">${tool}</span>`).join("");
      const rolesHtml = project.roles ? project.roles.map((role) => `<span class="role-tag">${role}</span>`).join("") : "";
      card.innerHTML = `
            <div class="project-image-wrapper">
                <img src="${project.image || "images/profile.jpeg"}" alt="${project.title}" class="project-img" onerror="this.src='images/profile.jpeg'">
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
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const filter = btn.getAttribute("data-filter");
        const allCards = container.querySelectorAll(".project-card");
        allCards.forEach((card) => {
          const tools = card.dataset.tools || "";
          let show = false;
          if (filter === "All") {
            show = true;
          } else if (filter === "Other") {
            show = !tools.includes("SQL") && !tools.includes("Python") && !tools.includes("Power BI");
          } else {
            show = tools.includes(filter);
          }
          if (show) {
            card.style.display = "flex";
            card.style.opacity = "0";
            card.style.transform = "translateY(10px)";
            setTimeout(() => {
              card.style.opacity = "1";
              card.style.transform = "translateY(0)";
            }, 50);
          } else {
            card.style.display = "none";
          }
        });
        if (window.ScrollTrigger) {
          window.ScrollTrigger.refresh();
        }
      });
    });
  }

  // js/main.js
  document.addEventListener("DOMContentLoaded", () => {
    init();
    init4();
    init3();
    init2();
    init8();
    init5();
    init6();
    init7();
  });
})();
