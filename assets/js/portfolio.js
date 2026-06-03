// ============================================================
//  portfolio.js — Public Portfolio Page Logic
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  const data = window.PortfolioData.getData();

  // ── Maintenance Mode ─────────────────────────────────────
  if (data.settings.maintenanceMode) {
    document.getElementById('maintenance-screen').style.display = 'flex';
    document.getElementById('main-site').style.display = 'none';
    return;
  }

  // ── Document Meta ─────────────────────────────────────────
  document.title = data.settings.siteTitle || `${data.profile.name} | Software Developer`;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', data.settings.metaDescription || '');

  // ── Render All Sections ───────────────────────────────────
  renderNav(data.profile);
  renderHero(data.profile);
  renderAbout(data.profile);
  renderSkills(data.skills);
  renderProjects(data.projects);
  renderExperience(data.experience);
  renderContact(data.profile);
  renderFooter(data.profile);

  // ── Interactions ──────────────────────────────────────────
  initNavScroll();
  initTypewriter(data.profile.roles || []);
  initSkillFilter();
  initProjectFilter();
  initRevealAnimations();
  initParticles();
  initContactForm(data);
  initSkillBars();
  initMobileMenu();
});

// ─────────────────────────────────────────────────────────────
//  NAV
// ─────────────────────────────────────────────────────────────
function renderNav(profile) {
  document.getElementById('nav-logo').textContent = profile.name;
}

function initNavScroll() {
  const navbar = document.getElementById('navbar');
  const links = document.querySelectorAll('.nav-links a[href^="#"]');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);

    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 100) current = sec.id;
    });
    links.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  });
}

function initMobileMenu() {
  const toggle = document.getElementById('nav-toggle');
  const links = document.getElementById('nav-links');
  toggle.addEventListener('click', () => links.classList.toggle('open'));
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => links.classList.remove('open'));
  });
}

// ─────────────────────────────────────────────────────────────
//  HERO
// ─────────────────────────────────────────────────────────────
function renderHero(profile) {
  document.getElementById('hero-name').textContent = profile.name;
  document.getElementById('hero-bio').textContent = profile.bio;
  document.getElementById('hero-avatar').src = profile.avatar;
  document.getElementById('hero-avatar').alt = profile.name;
  document.getElementById('hero-exp-years').textContent = profile.experience_years || '3+';
  document.getElementById('hero-projects-count').textContent = profile.projects_count || '20+';
  document.getElementById('hero-clients-count').textContent = profile.clients_count || '15+';
  document.getElementById('hero-cv-link').href = profile.cv_url || '#';
  document.getElementById('hero-github').href = profile.github || '#';
  document.getElementById('hero-linkedin').href = profile.linkedin || '#';
  document.getElementById('hero-twitter').href = profile.twitter || '#';
  // Keep "View My Work" pointing to #projects to match button label
}

function initTypewriter(roles) {
  if (!roles.length) return;
  const el = document.getElementById('typewriter');
  let ri = 0, ci = 0, deleting = false;

  function tick() {
    const word = roles[ri % roles.length];
    if (deleting) {
      ci--;
    } else {
      ci++;
    }
    el.textContent = word.slice(0, ci);

    let delay = deleting ? 60 : 110;
    if (!deleting && ci === word.length) { delay = 1800; deleting = true; }
    if (deleting && ci === 0) { deleting = false; ri++; delay = 300; }
    setTimeout(tick, delay);
  }
  tick();
}

// ─────────────────────────────────────────────────────────────
//  ABOUT
// ─────────────────────────────────────────────────────────────
function renderAbout(profile) {
  document.getElementById('about-avatar').src = profile.avatar;
  document.getElementById('about-avatar').alt = profile.name;
  document.getElementById('about-name').textContent = profile.name;
  document.getElementById('about-bio').textContent = profile.bio;
  document.getElementById('about-location').textContent = profile.location || '—';
  document.getElementById('about-email').textContent = profile.email || '—';
  document.getElementById('about-exp-years').textContent = profile.experience_years || '3+';
  const cvBtn = document.getElementById('about-cv-btn');
  if (cvBtn) cvBtn.href = profile.cv_url || '#';
}

// ─────────────────────────────────────────────────────────────
//  SKILLS
// ─────────────────────────────────────────────────────────────
function renderSkills(skills) {
  const grid = document.getElementById('skills-grid');
  const catWrap = document.getElementById('skills-categories');
  const categories = ['All', ...new Set(skills.map(s => s.category))];

  catWrap.innerHTML = categories.map(c =>
    `<button class="cat-btn ${c === 'All' ? 'active' : ''}" data-cat="${c}">${c}</button>`
  ).join('');

  renderSkillCards(skills, grid, 'All');
}

function renderSkillCards(skills, grid, activeCategory) {
  const filtered = activeCategory === 'All' ? skills : skills.filter(s => s.category === activeCategory);
  grid.innerHTML = filtered.map((s, i) => `
    <div class="skill-card reveal" style="animation-delay:${i * 0.05}s">
      <div class="skill-header">
        <div class="skill-name-wrap">
          <i class="${s.icon} colored skill-icon"></i>
          <span class="skill-name">${s.name}</span>
        </div>
        <span class="skill-level">${s.level}%</span>
      </div>
      <div class="skill-bar">
        <div class="skill-fill" data-level="${s.level}" style="width:0"></div>
      </div>
      <div class="skill-cat-label">${s.category}</div>
    </div>
  `).join('');
  setTimeout(() => initSkillBars(), 50);
  initRevealAnimations();
}

function initSkillFilter() {
  document.getElementById('skills-categories').addEventListener('click', (e) => {
    const btn = e.target.closest('.cat-btn');
    if (!btn) return;
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const data = window.PortfolioData.getData();
    renderSkillCards(data.skills, document.getElementById('skills-grid'), btn.dataset.cat);
  });
}

function initSkillBars() {
  const fills = document.querySelectorAll('.skill-fill');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const level = entry.target.dataset.level;
        entry.target.style.width = `${level}%`;
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  fills.forEach(el => observer.observe(el));
}

// ─────────────────────────────────────────────────────────────
//  PROJECTS
// ─────────────────────────────────────────────────────────────
function renderProjects(projects) {
  const grid = document.getElementById('projects-grid');
  const filterWrap = document.getElementById('projects-filter');
  const categories = ['All', 'Featured', ...new Set(projects.map(p => p.category).filter(Boolean))];

  filterWrap.innerHTML = categories.map(c =>
    `<button class="filter-btn ${c === 'All' ? 'active' : ''}" data-filter="${c}">${c}</button>`
  ).join('');

  renderProjectCards(projects, grid, 'All');
}

function renderProjectCards(projects, grid, filter) {
  let filtered = projects;
  if (filter === 'Featured') filtered = projects.filter(p => p.featured);
  else if (filter !== 'All') filtered = projects.filter(p => p.category === filter);

  if (!filtered.length) {
    grid.innerHTML = '<p style="color:var(--text-muted);text-align:center;grid-column:1/-1;padding:40px">No projects found.</p>';
    return;
  }

  grid.innerHTML = filtered.map((p, i) => `
    <div class="project-card ${p.featured ? 'featured' : ''} reveal" style="animation-delay:${i * 0.07}s">
      <div class="project-image">
        <img src="${p.image}" alt="${p.title}" loading="lazy">
        <div class="project-overlay">
          ${p.github ? `<a href="${p.github}" target="_blank" class="overlay-btn" title="View Code"><i class="fab fa-github"></i></a>` : ''}
          ${p.live && p.live !== '#' ? `<a href="${p.live}" target="_blank" class="overlay-btn" title="Live Demo"><i class="fas fa-external-link-alt"></i></a>` : ''}
        </div>
      </div>
      <div class="project-body">
        <h3 class="project-title">${p.title}</h3>
        <p class="project-desc">${p.description}</p>
        <div class="project-tags">
          ${(p.tech || []).map(t => `<span class="tag">${t}</span>`).join('')}
        </div>
      </div>
    </div>
  `).join('');
  initRevealAnimations();
}

function initProjectFilter() {
  document.getElementById('projects-filter').addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const data = window.PortfolioData.getData();
    renderProjectCards(data.projects, document.getElementById('projects-grid'), btn.dataset.filter);
  });
}

// ─────────────────────────────────────────────────────────────
//  EXPERIENCE
// ─────────────────────────────────────────────────────────────
function renderExperience(experience) {
  const timeline = document.getElementById('timeline');
  timeline.innerHTML = experience.map((item, i) => `
    <div class="timeline-item reveal" style="animation-delay:${i * 0.1}s">
      ${i % 2 === 0 ? `
        <div class="timeline-content">
          <div class="timeline-period">${item.period}</div>
          <h3 class="timeline-title">${item.title}</h3>
          <div class="timeline-company"><i class="${item.type === 'work' ? 'fas fa-building' : 'fas fa-graduation-cap'}"></i> ${item.company} · ${item.location}</div>
          <p class="timeline-desc">${item.description}</p>
          <div class="timeline-skills">
            ${(item.skills || []).map(s => `<span class="tag">${s}</span>`).join('')}
          </div>
        </div>
        <div class="timeline-spacer"></div>
      ` : `
        <div class="timeline-spacer"></div>
        <div class="timeline-content">
          <div class="timeline-period">${item.period}</div>
          <h3 class="timeline-title">${item.title}</h3>
          <div class="timeline-company"><i class="${item.type === 'work' ? 'fas fa-building' : 'fas fa-graduation-cap'}"></i> ${item.company} · ${item.location}</div>
          <p class="timeline-desc">${item.description}</p>
          <div class="timeline-skills">
            ${(item.skills || []).map(s => `<span class="tag">${s}</span>`).join('')}
          </div>
        </div>
      `}
      <div class="timeline-dot ${item.type}"></div>
    </div>
  `).join('');
}

// ─────────────────────────────────────────────────────────────
//  CONTACT
// ─────────────────────────────────────────────────────────────
function renderContact(profile) {
  document.getElementById('contact-email').textContent = profile.email || '—';
  document.getElementById('contact-email').href = `mailto:${profile.email || ''}`;
  document.getElementById('contact-location').textContent = profile.location || '—';
  document.getElementById('contact-github-link').href = profile.github || '#';
  document.getElementById('contact-linkedin-link').href = profile.linkedin || '#';
  document.getElementById('contact-twitter-link').href = profile.twitter || '#';
}

function initContactForm(data) {
  const form = document.getElementById('contact-form');
  const success = document.getElementById('form-success');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = {
      id: window.PortfolioData.generateId('msg'),
      name: form.querySelector('#cf-name').value,
      email: form.querySelector('#cf-email').value,
      subject: form.querySelector('#cf-subject').value,
      message: form.querySelector('#cf-message').value,
      time: new Date().toISOString()
    };
    const freshData = window.PortfolioData.getData();
    freshData.messages.push(msg);
    window.PortfolioData.saveData(freshData);
    form.reset();
    success.style.display = 'block';
    setTimeout(() => success.style.display = 'none', 5000);
  });
}

// ─────────────────────────────────────────────────────────────
//  FOOTER
// ─────────────────────────────────────────────────────────────
function renderFooter(profile) {
  document.getElementById('footer-logo').textContent = profile.name;
  document.getElementById('footer-github').href = profile.github || '#';
  document.getElementById('footer-linkedin').href = profile.linkedin || '#';
  document.getElementById('footer-twitter').href = profile.twitter || '#';
  document.getElementById('footer-year').textContent = new Date().getFullYear();
  document.getElementById('footer-name').textContent = profile.name;
}

// ─────────────────────────────────────────────────────────────
//  SCROLL REVEAL
// ─────────────────────────────────────────────────────────────
function initRevealAnimations() {
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
  reveals.forEach(el => observer.observe(el));
}

// ─────────────────────────────────────────────────────────────
//  PARTICLES
// ─────────────────────────────────────────────────────────────
function initParticles() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function createParticles() {
    particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      r: Math.random() * 1.5 + 0.5,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      alpha: Math.random() * 0.4 + 0.1
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(99,179,237,${p.alpha})`;
      ctx.fill();
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
    });

    // Draw connecting lines
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(99,179,237,${0.08 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }

  resize();
  createParticles();
  draw();
  window.addEventListener('resize', () => { resize(); createParticles(); });
}
