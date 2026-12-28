/**
 * PSSW One App — Navigation, Cached Module Viewport & Search
 */
(function () {
  'use strict';

  const CONFIG = window.PSSW_ONEAPP_CONFIG;
  if (!CONFIG) return;

  const STORAGE_RECENT = 'pssw_oneapp_recent_v1';
  const STORAGE_EXTERNAL = 'pssw_oneapp_external_urls_v1';

  const ICONS = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>',
    clipboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect><line x1="9" y1="12" x2="15" y2="12"></line><line x1="9" y1="16" x2="13" y2="16"></line></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>',
    brain: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 4.44-1.54"></path><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-4.44-1.54"></path></svg>',
    pediatric: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path><path d="M8 14s1.5 2 4 2 4-2 4-2"></path><line x1="9" y1="9" x2="9.01" y2="9"></line><line x1="15" y1="9" x2="15.01" y2="9"></line></svg>',
    flask: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6"></path><path d="M10 3v6.5L4.5 18A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-3L14 9.5V3"></path><line x1="7" y1="15" x2="17" y2="15"></line></svg>',
    activity: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>',
    external: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>'
  };

  // DOM References
  const appShell = document.getElementById('appShell');
  const sidebarNav = document.getElementById('sidebarNav');
  const sidebarBackdrop = document.getElementById('sidebarBackdrop');
  const toggleSidebarBtn = document.getElementById('toggleSidebarBtn');
  const moduleSearchInput = document.getElementById('moduleSearchInput');
  const topbarTitle = document.getElementById('topbarTitle');
  const topbarBadge = document.getElementById('topbarBadge');
  const reloadModuleBtn = document.getElementById('reloadModuleBtn');
  const openExternalTabBtn = document.getElementById('openExternalTabBtn');
  const backHomeBtn = document.getElementById('backHomeBtn');
  const homeView = document.getElementById('homeView');
  const homeCategories = document.getElementById('homeCategories');
  const recentSection = document.getElementById('recentSection');
  const recentStrip = document.getElementById('recentStrip');
  const externalSystemsList = document.getElementById('externalSystemsList');
  const frameStage = document.getElementById('frameStage');
  const frameLoader = document.getElementById('frameLoader');
  const frameLoaderText = document.getElementById('frameLoaderText');
  const thaiDateDisplay = document.getElementById('thaiDateDisplay');

  // Settings Modal
  const settingsModal = document.getElementById('settingsModal');
  const settingsFields = document.getElementById('settingsFields');
  const settingsForm = document.getElementById('settingsForm');
  const openSettingsBtn = document.getElementById('openSettingsBtn');
  const configureExternalBtn = document.getElementById('configureExternalBtn');
  const closeSettingsBtn = document.getElementById('closeSettingsBtn');
  const cancelSettingsBtn = document.getElementById('cancelSettingsBtn');

  // State
  const mountedFrames = new Map(); // moduleId -> HTMLIFrameElement
  let activeModuleId = null;
  let searchQuery = '';

  function getBadgeClass(badgeText) {
    const t = (badgeText || '').toLowerCase();
    if (t.includes('sheets') && !t.includes('ai')) return 'badge-sheets';
    if (t.includes('firestore')) return 'badge-firestore';
    if (t.includes('ai')) return 'badge-ai';
    return 'badge-offline';
  }

  function getRecentIds() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_RECENT) || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function recordRecent(moduleId) {
    const list = getRecentIds().filter((id) => id !== moduleId);
    list.unshift(moduleId);
    try {
      localStorage.setItem(STORAGE_RECENT, JSON.stringify(list.slice(0, 4)));
    } catch {
      // ignore storage errors
    }
    renderRecent();
  }

  function getSavedExternalUrls() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_EXTERNAL) || '{}') || {};
    } catch {
      return {};
    }
  }

  function saveExternalUrls(map) {
    try {
      localStorage.setItem(STORAGE_EXTERNAL, JSON.stringify(map));
    } catch {
      // ignore storage errors
    }
  }

  function getFilteredModules() {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return CONFIG.modules;
    return CONFIG.modules.filter((m) => {
      const hay = [m.name, m.shortName, m.description, m.badge, ...(m.keywords || [])]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }

  function renderThaiDate() {
    if (!thaiDateDisplay) return;
    try {
      const now = new Date();
      const formatted = new Intl.DateTimeFormat('th-TH-u-ca-buddhist', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      }).format(now);
      thaiDateDisplay.textContent = formatted;
    } catch {
      thaiDateDisplay.textContent = new Date().toLocaleDateString('th-TH');
    }
  }

  function renderSidebar() {
    const filtered = getFilteredModules();
    const frag = document.createDocumentFragment();

    // Home item
    const homeSection = document.createElement('div');
    homeSection.className = 'nav-section';
    const homeBtn = document.createElement('button');
    homeBtn.type = 'button';
    homeBtn.className = 'nav-item' + (activeModuleId === null ? ' active' : '');
    homeBtn.id = 'nav-home';
    homeBtn.innerHTML = `<span class="nav-item-icon">${ICONS.home}</span><span class="nav-item-label">หน้าหลัก</span>`;
    homeBtn.addEventListener('click', () => navigateTo(null));
    homeSection.appendChild(homeBtn);
    frag.appendChild(homeSection);

    // Categories
    CONFIG.categories.forEach((cat) => {
      const catModules = filtered.filter((m) => m.category === cat.id);
      if (catModules.length === 0) return;

      const sec = document.createElement('div');
      sec.className = 'nav-section';

      const label = document.createElement('div');
      label.className = 'nav-section-label';
      label.textContent = cat.label;
      sec.appendChild(label);

      catModules.forEach((mod) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        const isActive = activeModuleId === mod.id;
        const isLoaded = mountedFrames.has(mod.id);
        btn.className = `nav-item${isActive ? ' active' : ''}${isLoaded ? ' loaded' : ''}`;
        btn.id = `nav-${mod.id}`;
        btn.title = mod.name;
        btn.innerHTML = `
          <span class="nav-item-icon">${ICONS[mod.icon] || ICONS.clipboard}</span>
          <span class="nav-item-label">${mod.shortName}</span>
          <span class="nav-dot" aria-hidden="true"></span>
        `;
        btn.addEventListener('click', () => navigateTo(mod.id));
        sec.appendChild(btn);
      });

      frag.appendChild(sec);
    });

    sidebarNav.innerHTML = '';
    sidebarNav.appendChild(frag);
  }

  function renderRecent() {
    const recentIds = getRecentIds();
    const recentModules = recentIds
      .map((id) => CONFIG.modules.find((m) => m.id === id))
      .filter(Boolean);

    if (recentModules.length === 0) {
      recentSection.classList.add('hidden');
      return;
    }

    recentSection.classList.remove('hidden');
    recentStrip.innerHTML = '';
    recentModules.forEach((mod) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'recent-chip';
      chip.innerHTML = `${ICONS[mod.icon] || ICONS.clipboard}<span>${mod.shortName}</span>`;
      chip.addEventListener('click', () => navigateTo(mod.id));
      recentStrip.appendChild(chip);
    });
  }

  function renderHomeCategories() {
    const filtered = getFilteredModules();
    const frag = document.createDocumentFragment();

    CONFIG.categories.forEach((cat) => {
      const catModules = filtered.filter((m) => m.category === cat.id);
      if (catModules.length === 0) return;

      const block = document.createElement('div');
      block.className = 'category-block';

      const head = document.createElement('div');
      head.className = 'category-head';
      head.innerHTML = `<h2 class="category-title">${cat.label}</h2><p class="category-desc">${cat.description}</p>`;
      block.appendChild(head);

      const grid = document.createElement('div');
      grid.className = 'module-grid';

      catModules.forEach((mod) => {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'module-card';
        card.id = `card-${mod.id}`;
        card.innerHTML = `
          <div class="module-card-icon">${ICONS[mod.icon] || ICONS.clipboard}</div>
          <div class="module-card-body">
            <div class="module-card-top">
              <h3 class="module-card-name">${mod.name}</h3>
              <span class="badge ${getBadgeClass(mod.badge)}">${mod.badge}</span>
            </div>
            <p class="module-card-desc">${mod.description}</p>
          </div>
        `;
        card.addEventListener('click', () => navigateTo(mod.id));
        grid.appendChild(card);
      });

      block.appendChild(grid);
      frag.appendChild(block);
    });

    if (!frag.childNodes.length) {
      const empty = document.createElement('p');
      empty.style.color = 'var(--ink-muted)';
      empty.textContent = 'ไม่พบเครื่องมือที่ตรงกับคำค้นหา';
      frag.appendChild(empty);
    }

    homeCategories.innerHTML = '';
    homeCategories.appendChild(frag);
  }

  function renderExternalSystems() {
    const saved = getSavedExternalUrls();
    externalSystemsList.innerHTML = '';

    (CONFIG.externalSystems || []).forEach((sys) => {
      const customUrl = (saved[sys.id] || sys.url || '').trim();
      const targetUrl = customUrl || sys.repoUrl;
      const linkLabel = customUrl ? 'เปิดระบบ' : 'ดู Repo';

      const item = document.createElement('div');
      item.className = 'external-item';
      item.innerHTML = `
        <div class="external-item-info">
          <strong>${sys.name}</strong>
          <span>${customUrl ? customUrl : sys.description + ' (ยังไม่ได้กำหนด URL จริง)'}</span>
        </div>
        <a href="${targetUrl}" target="_blank" rel="noopener" class="external-open-link">
          ${linkLabel} ${ICONS.external}
        </a>
      `;
      externalSystemsList.appendChild(item);
    });
  }

  function closeMobileSidebar() {
    appShell.classList.remove('sidebar-open-mobile');
  }

  function showHome() {
    activeModuleId = null;
    topbarTitle.textContent = 'หน้าหลัก';
    topbarBadge.classList.add('hidden');
    reloadModuleBtn.classList.add('hidden');
    openExternalTabBtn.classList.add('hidden');
    backHomeBtn.classList.add('hidden');

    homeView.classList.remove('hidden');
    frameStage.classList.add('hidden');
    frameLoader.classList.add('hidden');
    document.title = `${CONFIG.appName} — ${CONFIG.hospitalName}`;

    renderSidebar();
    closeMobileSidebar();
  }

  function showModule(mod) {
    activeModuleId = mod.id;
    topbarTitle.textContent = mod.name;
    topbarBadge.textContent = mod.badge;
    topbarBadge.className = `badge ${getBadgeClass(mod.badge)}`;
    reloadModuleBtn.classList.remove('hidden');
    openExternalTabBtn.classList.remove('hidden');
    openExternalTabBtn.href = mod.path;
    backHomeBtn.classList.remove('hidden');

    homeView.classList.add('hidden');
    frameStage.classList.remove('hidden');
    document.title = `${mod.shortName} · ${CONFIG.appName}`;

    // Hide all mounted frames first
    mountedFrames.forEach((frame) => frame.classList.add('hidden'));

    let iframe = mountedFrames.get(mod.id);
    if (!iframe) {
      frameLoaderText.textContent = `กำลังโหลด ${mod.shortName}...`;
      frameLoader.classList.remove('hidden');

      iframe = document.createElement('iframe');
      iframe.className = 'module-frame';
      iframe.title = mod.name;
      iframe.src = mod.path;
      iframe.addEventListener('load', () => {
        if (activeModuleId === mod.id) {
          frameLoader.classList.add('hidden');
        }
      });

      frameStage.appendChild(iframe);
      mountedFrames.set(mod.id, iframe);
    } else {
      frameLoader.classList.add('hidden');
      iframe.classList.remove('hidden');
    }

    recordRecent(mod.id);
    renderSidebar();
    closeMobileSidebar();
  }

  function navigateTo(moduleId) {
    const targetHash = moduleId ? `#/${moduleId}` : '#/';
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      handleRoute();
    }
  }

  function handleRoute() {
    const raw = (window.location.hash || '').replace(/^#\/?/, '').trim();
    if (!raw) {
      showHome();
      return;
    }
    const mod = CONFIG.modules.find((m) => m.id === raw);
    if (mod) {
      showModule(mod);
    } else {
      showHome();
    }
  }

  function reloadActiveModule() {
    if (!activeModuleId) return;
    const mod = CONFIG.modules.find((m) => m.id === activeModuleId);
    const iframe = mountedFrames.get(activeModuleId);
    if (!mod || !iframe) return;

    frameLoaderText.textContent = `กำลังรีโหลด ${mod.shortName}...`;
    frameLoader.classList.remove('hidden');
    iframe.src = mod.path;
  }

  function openSettingsModal() {
    const saved = getSavedExternalUrls();
    settingsFields.innerHTML = '';

    (CONFIG.externalSystems || []).forEach((sys) => {
      const group = document.createElement('div');
      group.className = 'field-group';
      const val = saved[sys.id] || sys.url || '';
      group.innerHTML = `
        <label for="ext-url-${sys.id}">${sys.name}</label>
        <input type="url" id="ext-url-${sys.id}" name="${sys.id}" value="${val}" placeholder="https://...">
        <div class="field-hint">เว้นว่างไว้เพื่อเปิดลิงก์ GitHub repository แทน</div>
      `;
      settingsFields.appendChild(group);
    });

    settingsModal.classList.remove('hidden');
  }

  function closeSettingsModal() {
    settingsModal.classList.add('hidden');
  }

  // Event Listeners
  toggleSidebarBtn.addEventListener('click', () => {
    if (window.innerWidth <= 900) {
      appShell.classList.toggle('sidebar-open-mobile');
    } else {
      appShell.classList.toggle('sidebar-collapsed');
    }
  });

  sidebarBackdrop.addEventListener('click', closeMobileSidebar);
  backHomeBtn.addEventListener('click', () => navigateTo(null));
  reloadModuleBtn.addEventListener('click', reloadActiveModule);

  moduleSearchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value || '';
    renderSidebar();
    renderHomeCategories();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement !== moduleSearchInput && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const tag = (document.activeElement && document.activeElement.tagName || '').toLowerCase();
      if (tag !== 'input' && tag !== 'textarea') {
        e.preventDefault();
        moduleSearchInput.focus();
      }
    } else if (e.key === 'Escape') {
      if (!settingsModal.classList.contains('hidden')) {
        closeSettingsModal();
      } else if (document.activeElement === moduleSearchInput) {
        moduleSearchInput.blur();
      }
    }
  });

  openSettingsBtn.addEventListener('click', openSettingsModal);
  configureExternalBtn.addEventListener('click', openSettingsModal);
  closeSettingsBtn.addEventListener('click', closeSettingsModal);
  cancelSettingsBtn.addEventListener('click', closeSettingsModal);
  settingsModal.addEventListener('click', (e) => {
    if (e.target === settingsModal) closeSettingsModal();
  });

  settingsForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const next = {};
    (CONFIG.externalSystems || []).forEach((sys) => {
      const input = document.getElementById(`ext-url-${sys.id}`);
      if (input && input.value.trim()) {
        next[sys.id] = input.value.trim();
      }
    });
    saveExternalUrls(next);
    renderExternalSystems();
    closeSettingsModal();
  });

  window.addEventListener('hashchange', handleRoute);

  // Initial Render
  renderThaiDate();
  renderRecent();
  renderHomeCategories();
  renderExternalSystems();
  handleRoute();
})();
