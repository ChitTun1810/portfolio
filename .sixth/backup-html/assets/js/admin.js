// ============================================================
//  admin.js — Portfolio Admin Dashboard Logic
// ============================================================

// ── Helpers (always read live from window.PortfolioData) ──────
const getData    = () => window.PortfolioData.getData();
const saveData   = (d) => window.PortfolioData.saveData(d);
const resetData  = () => window.PortfolioData.resetData();
const generateId = (p) => window.PortfolioData.generateId(p);

// ── State ─────────────────────────────────────────────────────
let currentPanel = 'overview';
let editingItem = null;

// ── Init ──────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  if (!window.PortfolioData) {
    document.body.innerHTML = '<p style="color:red;padding:20px">ERROR: data.js failed to load. Check the console.</p>';
    return;
  }
  try {
    initSidebar();
    initModal();
    initTime();
    navigateTo('overview');
  } catch(e) {
    console.error('[Admin] Init error:', e);
  }
});


// ─────────────────────────────────────────────────────────────
//  SIDEBAR & NAVIGATION
// ─────────────────────────────────────────────────────────────
function initSidebar() {
  document.querySelectorAll('.sidebar-link[data-panel]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      navigateTo(link.dataset.panel);
      document.getElementById('sidebar').classList.remove('open');
    });
  });
  const previewBtn = document.getElementById('preview-btn');
  if (previewBtn) previewBtn.addEventListener('click', () => window.open('/', '_blank'));
  const toggleBtn = document.getElementById('sidebar-toggle');
  if (toggleBtn) toggleBtn.addEventListener('click', () => document.getElementById('sidebar').classList.toggle('open'));
  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) logoutBtn.style.display = 'none';
}

function navigateTo(panel) {
  currentPanel = panel;
  document.querySelectorAll('.sidebar-link').forEach(l => l.classList.toggle('active', l.dataset.panel === panel));
  document.querySelectorAll('.panel').forEach(p => p.classList.toggle('active', p.id === `panel-${panel}`));
  document.getElementById('page-title').textContent = panelTitle(panel);
  updateMessageBadge();

  switch (panel) {
    case 'overview': renderOverview(); break;
    case 'profile': renderProfilePanel(); break;
    case 'skills': renderSkillsPanel(); break;
    case 'projects': renderProjectsPanel(); break;
    case 'experience': renderExperiencePanel(); break;
    case 'messages': renderMessagesPanel(); break;
    case 'settings': renderSettingsPanel(); break;
  }
}

function panelTitle(p) {
  return { overview:'Overview', profile:'Profile', skills:'Skills', projects:'Projects', experience:'Experience', messages:'Messages', settings:'Settings' }[p] || p;
}

// ─────────────────────────────────────────────────────────────
//  TOPBAR TIME
// ─────────────────────────────────────────────────────────────
function initTime() {
  function update() {
    const now = new Date();
    document.getElementById('topbar-time').textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }
  update();
  setInterval(update, 1000);
}

// ─────────────────────────────────────────────────────────────
//  OVERVIEW PANEL
// ─────────────────────────────────────────────────────────────
function renderOverview() {
  const data = getData();
  document.getElementById('stat-projects').textContent = data.projects.length;
  document.getElementById('stat-skills').textContent = data.skills.length;
  document.getElementById('stat-experience').textContent = data.experience.length;
  document.getElementById('stat-messages').textContent = data.messages.length;

  // Recent projects
  const recent = document.getElementById('recent-projects');
  recent.innerHTML = data.projects.slice(0, 4).map(p => `
    <div class="data-item">
      <div class="data-item-main">
        <div class="data-item-title">${p.title}</div>
        <div class="data-item-sub">${(p.tech || []).join(', ')}</div>
      </div>
      <span class="data-item-badge ${p.featured ? 'badge-blue' : 'badge-gray'}">${p.featured ? 'Featured' : p.category || 'Project'}</span>
    </div>
  `).join('') || '<div class="empty-state"><i class="fas fa-folder-open"></i><p>No projects yet</p></div>';

  // Recent messages
  const msgs = document.getElementById('recent-messages');
  msgs.innerHTML = data.messages.slice(-4).reverse().map(m => `
    <div class="data-item">
      <div class="data-item-main">
        <div class="data-item-title">${m.name}</div>
        <div class="data-item-sub">${m.subject || 'No subject'}</div>
      </div>
      <span class="data-item-badge badge-blue">${timeAgo(m.time)}</span>
    </div>
  `).join('') || '<div class="empty-state"><i class="fas fa-inbox"></i><p>No messages yet</p></div>';
}

// ─────────────────────────────────────────────────────────────
//  PROFILE PANEL
// ─────────────────────────────────────────────────────────────
function renderProfilePanel() {
  const { profile } = getData();
  const fields = ['name','title','tagline','bio','location','email','phone','github','linkedin','twitter','website','experience_years','projects_count','clients_count','avatar','cv_url'];
  fields.forEach(f => {
    const el = document.getElementById(`pf-${f}`);
    if (el) el.value = profile[f] || '';
  });

  // roles
  document.getElementById('pf-roles').value = (profile.roles || []).join('\n');

  // avatar preview
  updateAvatarPreview(profile.avatar);
  document.getElementById('pf-avatar').addEventListener('input', e => updateAvatarPreview(e.target.value));
}

function updateAvatarPreview(url) {
  const img = document.getElementById('pf-avatar-preview');
  if (img) img.src = url || 'https://api.dicebear.com/7.x/avataaars/svg?seed=default';
}

function saveProfile() {
  const data = getData();
  const fields = ['name','title','tagline','bio','location','email','phone','github','linkedin','twitter','website','experience_years','projects_count','clients_count','avatar','cv_url'];
  fields.forEach(f => {
    const el = document.getElementById(`pf-${f}`);
    if (el) data.profile[f] = el.value.trim();
  });
  const rolesEl = document.getElementById('pf-roles');
  if (rolesEl) data.profile.roles = rolesEl.value.split('\n').map(r => r.trim()).filter(Boolean);
  saveData(data);
  toast('Profile saved successfully!', 'success');
}

// ─────────────────────────────────────────────────────────────
//  SKILLS PANEL
// ─────────────────────────────────────────────────────────────
function renderSkillsPanel() {
  const { skills } = getData();
  const list = document.getElementById('skills-list');
  list.innerHTML = skills.length ? skills.map(s => `
    <div class="data-item">
      <div class="data-item-main">
        <div class="data-item-title"><i class="${s.icon} colored" style="margin-right:6px"></i>${s.name}</div>
        <div class="data-item-sub">${s.category} · ${s.level}%</div>
        <div class="level-bar" style="width:140px;margin-top:6px"><div class="level-fill" style="width:${s.level}%"></div></div>
      </div>
      <span class="data-item-badge badge-blue">${s.category}</span>
      <div class="data-item-actions">
        <button class="btn btn-secondary btn-sm btn-icon" onclick="openSkillModal('${s.id}')"><i class="fas fa-edit"></i></button>
        <button class="btn btn-danger btn-sm btn-icon" onclick="deleteItem('skills','${s.id}')"><i class="fas fa-trash"></i></button>
      </div>
    </div>
  `).join('') : '<div class="empty-state"><i class="fas fa-code"></i><p>No skills yet. Add your first skill!</p></div>';
}

function openSkillModal(id = null) {
  const data = getData();
  editingItem = id ? data.skills.find(s => s.id === id) : null;
  const m = editingItem || {};

  openModal('Skill', `
    <div class="form-grid">
      <div class="form-group">
        <label class="form-label">Skill Name *</label>
        <input class="form-control" id="sk-name" value="${m.name || ''}" placeholder="e.g. JavaScript">
      </div>
      <div class="form-group">
        <label class="form-label">Category *</label>
        <select class="form-control" id="sk-category">
          ${['Language','Framework','Database','Tool','Other'].map(c => `<option ${m.category === c ? 'selected' : ''}>${c}</option>`).join('')}
        </select>
      </div>
    </div>
    <div class="form-group">
      <label class="form-label">DevIcon Class <span style="color:var(--text-3);font-weight:400">(from devicon.dev)</span></label>
      <input class="form-control" id="sk-icon" value="${m.icon || 'devicon-javascript-plain'}" placeholder="devicon-javascript-plain">
    </div>
    <div class="form-group">
      <label class="form-label" style="display:flex;justify-content:space-between">
        Proficiency Level <span class="range-value" id="sk-level-val">${m.level || 80}%</span>
      </label>
      <input type="range" class="form-range" id="sk-level" min="1" max="100" value="${m.level || 80}"
        oninput="document.getElementById('sk-level-val').textContent = this.value + '%'">
    </div>
  `, () => saveSkill(id));
}

function saveSkill(id) {
  const data = getData();
  const skill = {
    id: id || generateId('sk'),
    name: document.getElementById('sk-name').value.trim(),
    category: document.getElementById('sk-category').value,
    icon: document.getElementById('sk-icon').value.trim() || 'fas fa-code',
    level: parseInt(document.getElementById('sk-level').value)
  };
  if (!skill.name) return toast('Skill name is required.', 'error');
  if (id) {
    const idx = data.skills.findIndex(s => s.id === id);
    data.skills[idx] = skill;
  } else {
    data.skills.push(skill);
  }
  saveData(data);
  closeModal();
  renderSkillsPanel();
  toast(`Skill "${skill.name}" ${id ? 'updated' : 'added'}!`, 'success');
}

// ─────────────────────────────────────────────────────────────
//  PROJECTS PANEL
// ─────────────────────────────────────────────────────────────
function renderProjectsPanel() {
  const { projects } = getData();
  const list = document.getElementById('projects-list');
  list.innerHTML = projects.length ? projects.map(p => `
    <div class="data-item">
      <img src="${p.image}" alt="${p.title}" style="width:52px;height:40px;border-radius:8px;object-fit:cover;flex-shrink:0">
      <div class="data-item-main">
        <div class="data-item-title">${p.title}</div>
        <div class="data-item-sub">${(p.tech || []).slice(0,4).join(', ')}</div>
      </div>
      <span class="data-item-badge ${p.featured ? 'badge-blue' : 'badge-gray'}">${p.featured ? '★ Featured' : p.category || 'Project'}</span>
      <div class="data-item-actions">
        <button class="btn btn-secondary btn-sm btn-icon" onclick="openProjectModal('${p.id}')"><i class="fas fa-edit"></i></button>
        <button class="btn btn-danger btn-sm btn-icon" onclick="deleteItem('projects','${p.id}')"><i class="fas fa-trash"></i></button>
      </div>
    </div>
  `).join('') : '<div class="empty-state"><i class="fas fa-folder-open"></i><p>No projects yet. Add your first project!</p></div>';
}

function openProjectModal(id = null) {
  const data = getData();
  editingItem = id ? data.projects.find(p => p.id === id) : null;
  const p = editingItem || {};

  openModal(id ? 'Edit Project' : 'Add Project', `
    <div class="form-group">
      <label class="form-label">Project Title *</label>
      <input class="form-control" id="pr-title" value="${p.title || ''}" placeholder="My Awesome Project">
    </div>
    <div class="form-group">
      <label class="form-label">Description *</label>
      <textarea class="form-control" id="pr-desc" rows="3" placeholder="Describe your project...">${p.description || ''}</textarea>
    </div>
    <div class="form-grid">
      <div class="form-group">
        <label class="form-label">Category</label>
        <input class="form-control" id="pr-category" value="${p.category || ''}" placeholder="Full Stack, Web App, AI/ML…">
      </div>
      <div class="form-group">
        <label class="form-label">Image URL</label>
        <input class="form-control" id="pr-image" value="${p.image || ''}" placeholder="https://...">
      </div>
    </div>
    <div class="form-grid">
      <div class="form-group">
        <label class="form-label">GitHub URL</label>
        <input class="form-control" id="pr-github" value="${p.github || ''}" placeholder="https://github.com/...">
      </div>
      <div class="form-group">
        <label class="form-label">Live Demo URL</label>
        <input class="form-control" id="pr-live" value="${p.live || ''}" placeholder="https://...">
      </div>
    </div>
    <div class="form-group">
      <label class="form-label">Tech Stack <span style="color:var(--text-3);font-weight:400">(comma-separated)</span></label>
      <input class="form-control" id="pr-tech" value="${(p.tech || []).join(', ')}" placeholder="React, Node.js, MongoDB">
    </div>
    <div class="form-group">
      <div class="toggle-wrap">
        <label class="toggle">
          <input type="checkbox" id="pr-featured" ${p.featured ? 'checked' : ''}>
          <span class="toggle-slider"></span>
        </label>
        <span class="toggle-label">Mark as Featured</span>
      </div>
    </div>
  `, () => saveProject(id));
}

function saveProject(id) {
  const data = getData();
  const project = {
    id: id || generateId('pr'),
    title: document.getElementById('pr-title').value.trim(),
    description: document.getElementById('pr-desc').value.trim(),
    category: document.getElementById('pr-category').value.trim(),
    image: document.getElementById('pr-image').value.trim() || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop',
    github: document.getElementById('pr-github').value.trim(),
    live: document.getElementById('pr-live').value.trim(),
    tech: document.getElementById('pr-tech').value.split(',').map(t => t.trim()).filter(Boolean),
    featured: document.getElementById('pr-featured').checked
  };
  if (!project.title) return toast('Project title is required.', 'error');
  if (id) {
    const idx = data.projects.findIndex(p => p.id === id);
    data.projects[idx] = project;
  } else {
    data.projects.push(project);
  }
  saveData(data);
  closeModal();
  renderProjectsPanel();
  toast(`Project "${project.title}" ${id ? 'updated' : 'added'}!`, 'success');
}

// ─────────────────────────────────────────────────────────────
//  EXPERIENCE PANEL
// ─────────────────────────────────────────────────────────────
function renderExperiencePanel() {
  const { experience } = getData();
  const list = document.getElementById('experience-list');
  list.innerHTML = experience.length ? experience.map(e => `
    <div class="data-item">
      <div style="width:40px;height:40px;border-radius:10px;background:${e.type === 'work' ? 'rgba(99,179,237,0.12)' : 'rgba(183,148,244,0.12)'};display:flex;align-items:center;justify-content:center;flex-shrink:0">
        <i class="fas ${e.type === 'work' ? 'fa-briefcase' : 'fa-graduation-cap'}" style="color:${e.type === 'work' ? 'var(--accent)' : 'var(--purple)'}"></i>
      </div>
      <div class="data-item-main">
        <div class="data-item-title">${e.title}</div>
        <div class="data-item-sub">${e.company} · ${e.period}</div>
      </div>
      <span class="data-item-badge ${e.type === 'work' ? 'badge-blue' : 'badge-purple'}">${e.type}</span>
      <div class="data-item-actions">
        <button class="btn btn-secondary btn-sm btn-icon" onclick="openExperienceModal('${e.id}')"><i class="fas fa-edit"></i></button>
        <button class="btn btn-danger btn-sm btn-icon" onclick="deleteItem('experience','${e.id}')"><i class="fas fa-trash"></i></button>
      </div>
    </div>
  `).join('') : '<div class="empty-state"><i class="fas fa-briefcase"></i><p>No experience yet. Add your first entry!</p></div>';
}

function openExperienceModal(id = null) {
  const data = getData();
  editingItem = id ? data.experience.find(e => e.id === id) : null;
  const e = editingItem || {};

  openModal(id ? 'Edit Experience' : 'Add Experience', `
    <div class="form-grid">
      <div class="form-group">
        <label class="form-label">Title *</label>
        <input class="form-control" id="ex-title" value="${e.title || ''}" placeholder="Software Developer">
      </div>
      <div class="form-group">
        <label class="form-label">Type</label>
        <select class="form-control" id="ex-type">
          <option value="work" ${e.type === 'work' ? 'selected' : ''}>Work</option>
          <option value="education" ${e.type === 'education' ? 'selected' : ''}>Education</option>
        </select>
      </div>
    </div>
    <div class="form-grid">
      <div class="form-group">
        <label class="form-label">Company / Institution *</label>
        <input class="form-control" id="ex-company" value="${e.company || ''}" placeholder="Company Name">
      </div>
      <div class="form-group">
        <label class="form-label">Location</label>
        <input class="form-control" id="ex-location" value="${e.location || ''}" placeholder="Yangon, Myanmar">
      </div>
    </div>
    <div class="form-group">
      <label class="form-label">Period *</label>
      <input class="form-control" id="ex-period" value="${e.period || ''}" placeholder="2022 – 2024">
    </div>
    <div class="form-group">
      <label class="form-label">Description</label>
      <textarea class="form-control" id="ex-desc" rows="3" placeholder="Describe your role and achievements...">${e.description || ''}</textarea>
    </div>
    <div class="form-group">
      <label class="form-label">Skills Used <span style="color:var(--text-3);font-weight:400">(comma-separated)</span></label>
      <input class="form-control" id="ex-skills" value="${(e.skills || []).join(', ')}" placeholder="React, Node.js, Agile">
    </div>
  `, () => saveExperience(id));
}

function saveExperience(id) {
  const data = getData();
  const entry = {
    id: id || generateId('ex'),
    title: document.getElementById('ex-title').value.trim(),
    type: document.getElementById('ex-type').value,
    company: document.getElementById('ex-company').value.trim(),
    location: document.getElementById('ex-location').value.trim(),
    period: document.getElementById('ex-period').value.trim(),
    description: document.getElementById('ex-desc').value.trim(),
    skills: document.getElementById('ex-skills').value.split(',').map(s => s.trim()).filter(Boolean)
  };
  if (!entry.title || !entry.company) return toast('Title and company are required.', 'error');
  if (id) {
    const idx = data.experience.findIndex(e => e.id === id);
    data.experience[idx] = entry;
  } else {
    data.experience.push(entry);
  }
  saveData(data);
  closeModal();
  renderExperiencePanel();
  toast(`Experience "${entry.title}" ${id ? 'updated' : 'added'}!`, 'success');
}

// ─────────────────────────────────────────────────────────────
//  MESSAGES PANEL
// ─────────────────────────────────────────────────────────────
function renderMessagesPanel() {
  const { messages } = getData();
  const container = document.getElementById('messages-container');
  updateMessageBadge();

  if (!messages.length) {
    container.innerHTML = '<div class="empty-state"><i class="fas fa-inbox"></i><p>No messages yet. They will appear here when someone contacts you.</p></div>';
    return;
  }

  container.innerHTML = [...messages].reverse().map(m => `
    <div class="message-card">
      <div class="message-header">
        <span class="message-from">${m.name}</span>
        <span class="message-time">${timeAgo(m.time)}</span>
      </div>
      <div class="message-subject">${m.subject || 'No subject'}</div>
      <div class="message-body">${m.message}</div>
      <div class="message-email"><i class="fas fa-envelope" style="margin-right:4px"></i>${m.email}</div>
    </div>
  `).join('');
}

function clearMessages() {
  if (!confirm('Are you sure you want to delete all messages? This cannot be undone.')) return;
  const data = getData();
  data.messages = [];
  saveData(data);
  renderMessagesPanel();
  toast('All messages cleared.', 'success');
}

function updateMessageBadge() {
  const data = getData();
  const badge = document.getElementById('messages-badge');
  const count = data.messages.length;
  if (badge) {
    badge.textContent = count;
    badge.style.display = count > 0 ? 'flex' : 'none';
  }
}

// ─────────────────────────────────────────────────────────────
//  SETTINGS PANEL
// ─────────────────────────────────────────────────────────────
function renderSettingsPanel() {
  const { settings } = getData();
  document.getElementById('st-site-title').value = settings.siteTitle || '';
  document.getElementById('st-meta-desc').value = settings.metaDescription || '';
  document.getElementById('st-maintenance').checked = settings.maintenanceMode || false;
}

function saveSettings() {
  const data = getData();
  data.settings.siteTitle = document.getElementById('st-site-title').value.trim();
  data.settings.metaDescription = document.getElementById('st-meta-desc').value.trim();
  data.settings.maintenanceMode = document.getElementById('st-maintenance').checked;
  saveData(data);
  toast('Settings saved!', 'success');
}

function changePassword() {
  const current = document.getElementById('st-current-pw').value;
  const newPw = document.getElementById('st-new-pw').value;
  const confirm = document.getElementById('st-confirm-pw').value;
  const data = getData();

  if (current !== data.settings.adminPassword) return toast('Current password is incorrect.', 'error');
  if (!newPw || newPw.length < 6) return toast('New password must be at least 6 characters.', 'error');
  if (newPw !== confirm) return toast('Passwords do not match.', 'error');

  data.settings.adminPassword = newPw;
  saveData(data);
  document.getElementById('st-current-pw').value = '';
  document.getElementById('st-new-pw').value = '';
  document.getElementById('st-confirm-pw').value = '';
  toast('Password changed successfully!', 'success');
}

function resetAllData() {
  if (!confirm('⚠️ This will reset ALL portfolio data to defaults. This cannot be undone. Continue?')) return;
  resetData();
  toast('Data reset to defaults.', 'info');
  navigateTo('overview');
}

// ─────────────────────────────────────────────────────────────
//  GENERIC DELETE
// ─────────────────────────────────────────────────────────────
function deleteItem(collection, id) {
  if (!confirm('Are you sure you want to delete this item?')) return;
  const data = getData();
  data[collection] = data[collection].filter(item => item.id !== id);
  saveData(data);
  const renderMap = { skills: renderSkillsPanel, projects: renderProjectsPanel, experience: renderExperiencePanel };
  if (renderMap[collection]) renderMap[collection]();
  toast('Item deleted.', 'success');
  if (currentPanel === 'overview') renderOverview();
}

// ─────────────────────────────────────────────────────────────
//  MODAL
// ─────────────────────────────────────────────────────────────
function initModal() {
  document.getElementById('modal-overlay').addEventListener('click', (e) => {
    if (e.target === document.getElementById('modal-overlay')) closeModal();
  });
}

function openModal(title, bodyHTML, onSave) {
  const overlay = document.getElementById('modal-overlay');
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-body').innerHTML = bodyHTML;
  document.getElementById('modal-save-btn').onclick = onSave;
  overlay.classList.add('open');
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('open');
  editingItem = null;
}

// ─────────────────────────────────────────────────────────────
//  TOAST
// ─────────────────────────────────────────────────────────────
function toast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  const icons = { success: 'fa-check-circle', error: 'fa-times-circle', info: 'fa-info-circle' };
  const colors = { success: 'var(--green)', error: 'var(--red)', info: 'var(--accent)' };
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.innerHTML = `<i class="fas ${icons[type]} toast-icon" style="color:${colors[type]}"></i>${message}`;
  container.appendChild(el);
  setTimeout(() => el.remove(), 3500);
}

// ─────────────────────────────────────────────────────────────
//  UTILITIES
// ─────────────────────────────────────────────────────────────
function timeAgo(iso) {
  if (!iso) return '—';
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

// Expose global functions used in inline onclick handlers
window.openSkillModal = openSkillModal;
window.openProjectModal = openProjectModal;
window.openExperienceModal = openExperienceModal;
window.deleteItem = deleteItem;
window.closeModal = closeModal;
window.saveProfile = saveProfile;
window.saveSettings = saveSettings;
window.changePassword = changePassword;
window.resetAllData = resetAllData;
window.clearMessages = clearMessages;
window.navigateTo = navigateTo;
