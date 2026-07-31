document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // Core Features
    initCyberCursor();
    initFigurine3DTiltAndShadow();
    initExpandableProfileModal();
    initCertificationsCategoryFilter();
    initScrollReveal();
    initCardTiltInteractions();
    initExecutiveDashboard();
    initMobileNav();
    initContactForm();
});

/* ==========================================================================
   3D RETICLE CURSOR
   ========================================================================== */
function initCyberCursor() {
    const cursor = document.getElementById('cyber-cursor');
    if (!cursor) return;

    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let targetX = mouseX;
    let targetY = mouseY;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function renderCursor() {
        targetX += (mouseX - targetX) * 0.25;
        targetY += (mouseY - targetY) * 0.25;

        cursor.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
        requestAnimationFrame(renderCursor);
    }
    renderCursor();

    const hoverElements = document.querySelectorAll('a, button, .tilt-card, .small-circular-avatar, .dash-tab, .cert-card-grid, .chip, .cert-filter-btn');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hovered'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hovered'));
    });
}

/* ==========================================================================
   3D EXECUTIVE FIGURINE TILT & FLOOR SHADOW PHYSICS
   ========================================================================== */
function initFigurine3DTiltAndShadow() {
    const figurineCard = document.getElementById('figurine-card');
    const shadow = document.getElementById('floor-shadow');

    if (!figurineCard || !shadow) return;

    window.addEventListener('mousemove', (e) => {
        const rect = figurineCard.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const deltaX = (e.clientX - centerX) / (window.innerWidth / 2);
        const deltaY = (e.clientY - centerY) / (window.innerHeight / 2);

        const rotateX = -deltaY * 16;
        const rotateY = deltaX * 16;

        figurineCard.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

        const shadowX = -rotateY * 3;
        const shadowScale = 1 - Math.abs(deltaY) * 0.15;
        shadow.style.transform = `translateX(calc(-50% + ${shadowX}px)) rotateX(80deg) scale(${shadowScale})`;
        shadow.style.opacity = `${0.85 - Math.abs(deltaY) * 0.25}`;
    });
}

/* ==========================================================================
   TOP-RIGHT EXPANDABLE PROFILE MODAL
   ========================================================================== */
function initExpandableProfileModal() {
    const trigger = document.getElementById('avatar-trigger');
    const modal = document.getElementById('profile-modal');
    const closeBtn = document.getElementById('modal-close');

    if (!trigger || !modal) return;

    trigger.addEventListener('click', () => {
        modal.classList.add('active');
    });

    closeBtn?.addEventListener('click', () => {
        modal.classList.remove('active');
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            modal.classList.remove('active');
        }
    });
}

/* ==========================================================================
   19 CERTIFICATIONS CATEGORY FILTER LOGIC
   ========================================================================== */
function initCertificationsCategoryFilter() {
    const filterBtns = document.querySelectorAll('.cert-filter-btn');
    const certCards = document.querySelectorAll('.cert-card-grid');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            certCards.forEach(card => {
                const cat = card.getAttribute('data-cat');
                if (filter === 'all' || cat === filter) {
                    card.style.display = 'flex';
                    setTimeout(() => { card.style.opacity = '1'; card.style.transform = 'scale(1)'; }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.9)';
                    setTimeout(() => { card.style.display = 'none'; }, 300);
                }
            });
        });
    });
}

/* ==========================================================================
   3D CARD TILT & OBSERVER
   ========================================================================== */
function initCardTiltInteractions() {
    const cards = document.querySelectorAll('.tilt-card');
    cards.forEach(card => {
        if (card.id === 'figurine-card') return;

        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = -((y - centerY) / centerY) * 12;
            const rotateY = ((x - centerX) / centerX) * 12;

            card.style.setProperty('--rx', `${rotateX}deg`);
            card.style.setProperty('--ry', `${rotateY}deg`);
        });

        card.addEventListener('mouseleave', () => {
            card.style.setProperty('--rx', '0deg');
            card.style.setProperty('--ry', '0deg');
        });
    });

    const chips = document.querySelectorAll('.spotlight-target');
    chips.forEach(chip => {
        chip.addEventListener('mouseenter', () => chip.classList.add('active-glow'));
        chip.addEventListener('mouseleave', () => chip.classList.remove('active-glow'));
    });
}

function initScrollReveal() {
    const reveals = document.querySelectorAll('.scroll-reveal');
    const navbar = document.querySelector('.navbar');

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    reveals.forEach(el => observer.observe(el));

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

/* ==========================================================================
   EXECUTIVE BI DASHBOARD & SVG RENDERER
   ========================================================================== */
const dashboardData = {
    automation: {
        title: "Process Automation &amp; Mapping",
        desc: "Analyzing workflows at United Pharma to identify bottlenecks, mapping optimal future-state processes, and producing functional BRD specifications.",
        gain: "+32%",
        scope: "8 Workflows",
        reduction: "15%",
        labels: { gain: "EFFICIENCY GAIN", scope: "AUTOMATION SCOPE", reduction: "COST REDUCTION" },
        chartType: "line",
        points: [
            { x: 50, y: 220, val: "10%" },
            { x: 150, y: 190, val: "15%" },
            { x: 250, y: 120, val: "22%" },
            { x: 350, y: 160, val: "18%" },
            { x: 450, y: 80, val: "28%" },
            { x: 550, y: 50, val: "32%" }
        ],
        xLabels: ["OCT 21", "DEC 21", "FEB 22", "APR 22", "JUN 22", "JUL 22"]
    },
    logistics: {
        title: "Warehouse Logistics &amp; Dispatch Speed",
        desc: "Analyzed operational inventory data from Co-operative (UK) to optimize stock rotation accuracy, picking speed, and warehouse dispatch cycle times.",
        gain: "+24%",
        scope: "99.9%",
        reduction: "-18%",
        labels: { gain: "PICKING SPEED", scope: "INVENTORY ACCURACY", reduction: "CYCLE DURATION" },
        chartType: "bar",
        bars: [
            { label: "RECEIVING", value: 75, max: 200 },
            { label: "PICKING", value: 160, max: 200 },
            { label: "PACKING", value: 135, max: 200 },
            { label: "DISPATCH", value: 185, max: 200 },
            { label: "INVENTORY", value: 95, max: 200 }
        ]
    },
    stakeholders: {
        title: "Requirements Alignment &amp; Liaison",
        desc: "Bridging execution gaps between executive stakeholders, end business users, and developers. Translating user goals into technical specifications.",
        gain: "96%",
        scope: "ZERO",
        reduction: "-40%",
        labels: { gain: "STAKEHOLDER APPROVAL", scope: "SCOPE CREEP", reduction: "LIAISON OVERHEAD" },
        chartType: "radar",
        points: [
            { x: 300, y: 50, label: "Business Value" },
            { x: 480, y: 120, label: "Tech Feasibility" },
            { x: 420, y: 250, label: "QA Standards" },
            { x: 180, y: 250, label: "User Alignment" },
            { x: 120, y: 120, label: "Timeline Match" }
        ],
        fillPercent: [0.95, 0.82, 0.90, 0.96, 0.78]
    }
};

function initExecutiveDashboard() {
    const tabs = document.querySelectorAll('.dash-tab');
    const title = document.getElementById('dash-title');
    const desc = document.getElementById('dash-desc');
    const statGain = document.getElementById('stat-gain');
    const statScope = document.getElementById('stat-scope');
    const statReduction = document.getElementById('stat-reduction');
    const labelGain = document.getElementById('label-gain');
    const labelScope = document.getElementById('label-scope');
    const labelReduction = document.getElementById('label-reduction');

    if (!title) return;

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const metric = tab.getAttribute('data-metric');
            const data = dashboardData[metric];

            if (data) {
                title.innerHTML = data.title;
                desc.innerHTML = data.desc;
                statGain.innerText = data.gain;
                statScope.innerText = data.scope;
                statReduction.innerText = data.reduction;

                labelGain.innerText = data.labels.gain;
                labelScope.innerText = data.labels.scope;
                labelReduction.innerText = data.labels.reduction;

                renderSVGChart(data);
            }
        });
    });

    renderSVGChart(dashboardData.automation);
}

function renderSVGChart(data) {
    const chart = document.getElementById('dashboard-chart');
    if (!chart) return;

    chart.innerHTML = '';
    const svgNS = "http://www.w3.org/2000/svg";

    if (data.chartType === 'line') {
        let d = `M ${data.points[0].x} ${data.points[0].y}`;
        for (let i = 1; i < data.points.length; i++) {
            const prev = data.points[i - 1];
            const curr = data.points[i];
            const cpX1 = prev.x + 40;
            const cpX2 = curr.x - 40;
            d += ` C ${cpX1} ${prev.y}, ${cpX2} ${curr.y}, ${curr.x} ${curr.y}`;
        }

        const path = document.createElementNS(svgNS, 'path');
        path.setAttribute('d', d);
        path.setAttribute('fill', 'none');
        path.setAttribute('stroke', '#00f5ff');
        path.setAttribute('stroke-width', '4');
        path.setAttribute('filter', 'drop-shadow(0 0 10px #00f5ff)');
        chart.appendChild(path);

        data.points.forEach((pt, idx) => {
            const circle = document.createElementNS(svgNS, 'circle');
            circle.setAttribute('cx', pt.x);
            circle.setAttribute('cy', pt.y);
            circle.setAttribute('r', '6');
            circle.setAttribute('fill', '#9d4edd');
            chart.appendChild(circle);

            const text = document.createElementNS(svgNS, 'text');
            text.setAttribute('x', pt.x);
            text.setAttribute('y', '270');
            text.setAttribute('text-anchor', 'middle');
            text.setAttribute('fill', '#9aa7d0');
            text.setAttribute('font-family', 'Share Tech Mono');
            text.textContent = data.xLabels[idx];
            chart.appendChild(text);
        });
    } else if (data.chartType === 'bar') {
        data.bars.forEach((bar, idx) => {
            const x = 70 + idx * 100;
            const h = (bar.value / bar.max) * 180;
            const y = 240 - h;

            const rect = document.createElementNS(svgNS, 'rect');
            rect.setAttribute('x', x);
            rect.setAttribute('y', y);
            rect.setAttribute('width', '40');
            rect.setAttribute('height', h);
            rect.setAttribute('fill', '#00f5ff');
            rect.setAttribute('rx', '4');
            rect.setAttribute('filter', 'drop-shadow(0 0 8px #00f5ff)');
            chart.appendChild(rect);

            const text = document.createElementNS(svgNS, 'text');
            text.setAttribute('x', x + 20);
            text.setAttribute('y', '265');
            text.setAttribute('text-anchor', 'middle');
            text.setAttribute('fill', '#9aa7d0');
            text.setAttribute('font-family', 'Share Tech Mono');
            text.setAttribute('font-size', '10');
            text.textContent = bar.label;
            chart.appendChild(text);
        });
    } else if (data.chartType === 'radar') {
        const centerX = 300, centerY = 150, radius = 100;
        let filledPoints = [];

        data.points.forEach((pt, i) => {
            const angle = (i * 2 * Math.PI / data.points.length) - Math.PI / 2;
            const pct = data.fillPercent[i];
            const x = centerX + Math.cos(angle) * radius * pct;
            const y = centerY + Math.sin(angle) * radius * pct;
            filledPoints.push(`${x},${y}`);

            const text = document.createElementNS(svgNS, 'text');
            text.setAttribute('x', centerX + Math.cos(angle) * (radius + 20));
            text.setAttribute('y', centerY + Math.sin(angle) * (radius + 15));
            text.setAttribute('text-anchor', 'middle');
            text.setAttribute('fill', '#ffffff');
            text.setAttribute('font-family', 'Share Tech Mono');
            text.setAttribute('font-size', '11');
            text.textContent = pt.label;
            chart.appendChild(text);
        });

        const poly = document.createElementNS(svgNS, 'polygon');
        poly.setAttribute('points', filledPoints.join(' '));
        poly.setAttribute('fill', 'rgba(0, 245, 255, 0.2)');
        poly.setAttribute('stroke', '#00f5ff');
        poly.setAttribute('stroke-width', '2');
        chart.appendChild(poly);
    }
}

function initMobileNav() {
    const toggle = document.getElementById('menu-toggle');
    const nav = document.getElementById('mobile-nav');
    const links = document.querySelectorAll('.mobile-link');

    toggle?.addEventListener('click', () => {
        toggle.classList.toggle('active');
        nav.classList.toggle('active');
    });

    links.forEach(l => l.addEventListener('click', () => {
        toggle.classList.remove('active');
        nav.classList.remove('active');
    }));
}

function initContactForm() {
    const form = document.getElementById('contact-form');
    form?.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('.btn-submit');
        btn.innerHTML = '<span>TRANSMITTING...</span>';
        setTimeout(() => {
            btn.innerHTML = '<span>MESSAGE SENT!</span>';
            btn.style.background = '#00f5ff';
            btn.style.color = '#080a14';
            form.reset();
            setTimeout(() => {
                btn.innerHTML = '<span>Send Message</span><i data-lucide="send"></i>';
                btn.style.background = '';
                btn.style.color = '';
                if (typeof lucide !== 'undefined') lucide.createIcons();
            }, 3000);
        }, 1200);
    });
}
