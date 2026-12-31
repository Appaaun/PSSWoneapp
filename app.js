/**
 * PSSW One App — Apple Interactive Hub (Sliding Tabs, Dark Mode, Specular Sheen, Toast & Cached Workspace)
 */
(function () {
  'use strict';

  const CONFIG = window.PSSW_ONEAPP_CONFIG;
  if (!CONFIG) return;

  const STORAGE_FAVS = 'pssw_oneapp_favorites_v1';
  const STORAGE_RECENT = 'pssw_oneapp_recent_v1';
  const STORAGE_EXTERNAL = 'pssw_oneapp_external_urls_v1';
  const STORAGE_THEME = 'pssw_oneapp_theme_v1';

  const ICONS = {
    clipboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect><line x1="9" y1="12" x2="15" y2="12"></line><line x1="9" y1="16" x2="13" y2="16"></line></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>',
    brain: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 4.44-1.54"></path><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-4.44-1.54"></path></svg>',
    pediatric: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M8.5 14.5s1.3 1.8 3.5 1.8 3.5-1.8 3.5-1.8"></path><line x1="9" y1="9.5" x2="9.01" y2="9.5"></line><line x1="15" y1="9.5" x2="15.01" y2="9.5"></line></svg>',
    flask: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6"></path><path d="M10 3v6.5L4.5 18A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-3L14 9.5V3"></path><line x1="7" y1="15" x2="17" y2="15"></line></svg>',
    activity: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>',
    syringe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m18 2 4 4"></path><path d="m17 7 3-3"></path><path d="M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5"></path><path d="m9 11 4 4"></path><path d="m5 19-3 3"></path><path d="m14 4 6 6"></path></svg>',
    chatplus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path><path d="M12 7v6"></path><path d="M9 10h6"></path></svg>',
    droplet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path></svg>',
    gamepad: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="12" x2="10" y2="12"></line><line x1="8" y1="10" x2="8" y2="14"></line><line x1="15" y1="13" x2="15.01" y2="13"></line><line x1="18" y1="11" x2="18.01" y2="11"></line><rect x="2" y="6" width="20" height="12" rx="4"></rect></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>'
  };

  // DOM
  const hubPage = document.getElementById('hubPage');
  const moduleWorkspace = document.getElementById('moduleWorkspace');
  const thaiDateDisplay = document.getElementById('thaiDateDisplay');
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const moduleSearchInput = document.getElementById('moduleSearchInput');
  const segmentedTabs = document.getElementById('segmentedTabs');
  const recentBlock = document.getElementById('recentBlock');
  const recentRow = document.getElementById('recentRow');
  const appsGrid = document.getElementById('appsGrid');
  const externalSystemsList = document.getElementById('externalSystemsList');
  const appToast = document.getElementById('appToast');

  // Workspace DOM
  const backHomeBtn = document.getElementById('backHomeBtn');
  const quickTabs = document.getElementById('quickTabs');
  const mobileSwitcher = document.getElementById('mobileSwitcher');
  const reloadModuleBtn = document.getElementById('reloadModuleBtn');
  const openExternalTabBtn = document.getElementById('openExternalTabBtn');
  const frameStage = document.getElementById('frameStage');
  const frameLoader = document.getElementById('frameLoader');
  const frameLoaderText = document.getElementById('frameLoaderText');

  // Modal DOM
  const settingsModal = document.getElementById('settingsModal');
  const settingsFields = document.getElementById('settingsFields');
  const settingsForm = document.getElementById('settingsForm');
  const openSettingsBtn = document.getElementById('openSettingsBtn');
  const configureExternalBtn = document.getElementById('configureExternalBtn');
  const closeSettingsBtn = document.getElementById('closeSettingsBtn');
  const cancelSettingsBtn = document.getElementById('cancelSettingsBtn');

  // State
  let activeTab = 'all';
  let searchQuery = '';
  let activeModuleId = null;
  let toastTimer = null;
  const mountedFrames = new Map();

  function loadSet(key) {
    try {
      const arr = JSON.parse(localStorage.getItem(key) || '[]');
      return new Set(Array.isArray(arr) ? arr : []);
    } catch {
      return new Set();
    }
  }

  let favoriteSet = loadSet(STORAGE_FAVS);

  function showToast(message) {
    if (!appToast) return;
    appToast.textContent = message;
    appToast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => appToast.classList.remove('show'), 2200);
  }

  function applyTheme(theme) {
    const isDark = theme === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    if (themeToggleBtn) {
      themeToggleBtn.innerHTML = isDark ? ICONS.sun : ICONS.moon;
      themeToggleBtn.title = isDark ? 'เปลี่ยนเป็นโหมดสว่าง' : 'เปลี่ยนเป็นโหมดมืด';
    }
    try {
      localStorage.setItem(STORAGE_THEME, isDark ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }

  function initTheme() {
    let saved = 'light';
    try {
      saved = localStorage.getItem(STORAGE_THEME) || 'light';
    } catch {
      saved = 'light';
    }
    applyTheme(saved);
  }

  function saveFavorites() {
    try {
      localStorage.setItem(STORAGE_FAVS, JSON.stringify([...favoriteSet]));
    } catch {
      // ignore
    }
  }

  function getRecentIds() {
    try {
      const arr = JSON.parse(localStorage.getItem(STORAGE_RECENT) || '[]');
      return Array.isArray(arr) ? arr : [];
    } catch {
      return [];
    }
  }

  function recordRecent(moduleId) {
    const next = getRecentIds().filter((id) => id !== moduleId);
    next.unshift(moduleId);
    try {
      localStorage.setItem(STORAGE_RECENT, JSON.stringify(next.slice(0, 4)));
    } catch {
      // ignore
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
      // ignore
    }
  }

  function renderThaiDate() {
    if (!thaiDateDisplay) return;
    try {
      const formatted = new Intl.DateTimeFormat('th-TH-u-ca-buddhist', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      }).format(new Date());
      thaiDateDisplay.textContent = formatted;
    } catch {
      thaiDateDisplay.textContent = new Date().toLocaleDateString('th-TH');
    }
  }

  function positionSegmentThumb() {
    const thumb = segmentedTabs.querySelector('.segment-thumb');
    const activeBtn = segmentedTabs.querySelector('.segment-btn.active');
    if (!thumb || !activeBtn) return;
    thumb.style.width = `${activeBtn.offsetWidth}px`;
    thumb.style.transform = `translateX(${activeBtn.offsetLeft}px)`;
  }

  function renderSegmentedTabs() {
    segmentedTabs.innerHTML = '<span class="segment-thumb" aria-hidden="true"></span>';
    CONFIG.tabs.forEach((tab) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.role = 'tab';
      const isActive = activeTab === tab.id;
      btn.className = `segment-btn${isActive ? ' active' : ''}`;
      btn.setAttribute('aria-selected', String(isActive));
      btn.textContent = tab.id === 'favorites' && favoriteSet.size > 0
        ? `${tab.label} (${favoriteSet.size})`
        : tab.label;
      btn.addEventListener('click', () => {
        if (activeTab === tab.id) return;
        activeTab = tab.id;
        segmentedTabs.querySelectorAll('.segment-btn').forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        positionSegmentThumb();
        renderApps();
      });
      segmentedTabs.appendChild(btn);
    });
    requestAnimationFrame(positionSegmentThumb);
  }

  function renderRecent() {
    const items = getRecentIds()
      .map((id) => CONFIG.modules.find((m) => m.id === id))
      .filter(Boolean);

    if (items.length === 0 || searchQuery.trim()) {
      recentBlock.classList.add('hidden');
      return;
    }

    recentBlock.classList.remove('hidden');
    recentRow.innerHTML = '';
    items.forEach((mod) => {
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = 'recent-pill';
      pill.innerHTML = `
        <span class="mini-squircle accent-${mod.accent}">${ICONS[mod.icon] || ICONS.clipboard}</span>
        <span>${mod.shortName}</span>
      `;
      pill.addEventListener('click', () => navigateTo(mod.id));
      recentRow.appendChild(pill);
    });
  }

  function getFilteredModules() {
    const q = searchQuery.trim().toLowerCase();
    return CONFIG.modules.filter((mod) => {
      if (activeTab === 'favorites' && !favoriteSet.has(mod.id)) return false;
      if (activeTab !== 'all' && activeTab !== 'favorites' && mod.category !== activeTab) return false;
      if (q) {
        const hay = [mod.name, mod.shortName, mod.description, mod.badge, ...(mod.keywords || [])]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function toggleFavorite(moduleId) {
    const mod = CONFIG.modules.find((m) => m.id === moduleId);
    if (favoriteSet.has(moduleId)) {
      favoriteSet.delete(moduleId);
      if (mod) showToast(`นำ "${mod.shortName}" ออกจากรายการโปรดแล้ว`);
    } else {
      favoriteSet.add(moduleId);
      if (mod) showToast(`เพิ่ม "${mod.shortName}" ในรายการโปรดแล้ว`);
    }
    saveFavorites();
    renderSegmentedTabs();
    renderApps();
  }

  function renderApps() {
    const list = getFilteredModules();
    appsGrid.innerHTML = '';

    if (list.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.textContent = activeTab === 'favorites'
        ? 'ยังไม่มีรายการโปรด — แตะไอคอนหัวใจที่การ์ดเครื่องมือเพื่อบันทึกไว้ใช้งานด่วน'
        : 'ไม่พบเครื่องมือที่ตรงกับคำค้นหา';
      appsGrid.appendChild(empty);
      return;
    }

    list.forEach((mod, index) => {
      const isFav = favoriteSet.has(mod.id);
      const isOpen = mountedFrames.has(mod.id);
      const card = document.createElement('article');
      card.className = 'app-card';
      card.id = `card-${mod.id}`;
      card.style.animationDelay = `${index * 35}ms`;
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `เปิด ${mod.name}`);

      card.innerHTML = `
        <div class="app-card-top">
          <div class="app-squircle accent-${mod.accent}" aria-hidden="true">
            ${ICONS[mod.icon] || ICONS.clipboard}
          </div>
          <div class="app-card-info">
            <div class="app-card-title-row">
              <h3 class="app-card-title">${mod.name}</h3>
              <button type="button" class="fav-btn${isFav ? ' is-fav' : ''}" data-fav-id="${mod.id}" aria-label="บันทึกรายการโปรด ${mod.name}" title="รายการโปรด">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
              </button>
            </div>
            <p class="app-card-desc">${mod.description}</p>
          </div>
        </div>
        <div class="app-card-footer">
          <div class="badge-group">
            <span class="app-badge">${mod.badge}</span>
            ${isOpen ? '<span class="live-session-tag">เปิดค้างอยู่</span>' : ''}
          </div>
          <div class="card-actions">
            <a href="${mod.path}" target="_blank" rel="noopener" class="open-tab-link" data-external="true">แท็บใหม่ ↗</a>
            <button type="button" class="open-pill-btn">เปิด</button>
          </div>
        </div>
      `;

      // Cursor-following subtle specular sheen
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      });

      card.addEventListener('click', (e) => {
        if (e.target.closest('[data-fav-id]') || e.target.closest('[data-external]')) return;
        navigateTo(mod.id);
      });

      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          navigateTo(mod.id);
        }
      });

      card.querySelector('[data-fav-id]').addEventListener('click', (e) => {
        e.stopPropagation();
        toggleFavorite(mod.id);
      });

      appsGrid.appendChild(card);
    });
  }

  function renderExternalSystems() {
    const saved = getSavedExternalUrls();
    externalSystemsList.innerHTML = '';

    (CONFIG.externalSystems || []).forEach((sys) => {
      const customUrl = (saved[sys.id] || sys.url || '').trim();
      const targetUrl = customUrl || sys.repoUrl;
      const label = customUrl ? 'เปิดระบบ ↗' : 'ดู Repo ↗';

      const row = document.createElement('div');
      row.className = 'grouped-row';
      row.innerHTML = `
        <div>
          <strong>${sys.name}</strong>
          <span>${customUrl || sys.subtitle}</span>
        </div>
        <a href="${targetUrl}" target="_blank" rel="noopener" class="grouped-link">${label}</a>
      `;
      externalSystemsList.appendChild(row);
    });
  }

  function renderWorkspaceSwitchers() {
    quickTabs.innerHTML = '';
    mobileSwitcher.innerHTML = '';

    CONFIG.modules.forEach((mod) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `quick-tab-btn${activeModuleId === mod.id ? ' active' : ''}`;
      btn.textContent = mod.shortName;
      btn.addEventListener('click', () => navigateTo(mod.id));
      quickTabs.appendChild(btn);

      const opt = document.createElement('option');
      opt.value = mod.id;
      opt.textContent = mod.name;
      mobileSwitcher.appendChild(opt);
    });

    if (activeModuleId) {
      mobileSwitcher.value = activeModuleId;
    }
  }

  function showHub() {
    activeModuleId = null;
    document.body.classList.remove('module-open');
    hubPage.classList.remove('hidden');
    moduleWorkspace.classList.add('hidden');
    document.title = `${CONFIG.appName} — ${CONFIG.hospitalName}`;
    renderRecent();
    renderApps();
    requestAnimationFrame(positionSegmentThumb);
  }

  function showModule(mod) {
    activeModuleId = mod.id;
    document.body.classList.add('module-open');
    hubPage.classList.add('hidden');
    moduleWorkspace.classList.remove('hidden');

    renderWorkspaceSwitchers();
    openExternalTabBtn.href = mod.path;
    document.title = `${mod.shortName} · ${CONFIG.appName}`;

    mountedFrames.forEach((frame) => frame.classList.add('hidden'));

    let iframe = mountedFrames.get(mod.id);
    if (!iframe) {
      frameLoaderText.textContent = `กำลังเปิด ${mod.shortName}...`;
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
      showHub();
      return;
    }
    const mod = CONFIG.modules.find((m) => m.id === raw);
    if (mod) {
      showModule(mod);
    } else {
      showHub();
    }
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
        <input type="url" id="ext-url-${sys.id}" value="${val}" placeholder="https://...">
        <div class="field-hint">เว้นว่างไว้เพื่อเปิดลิงก์ GitHub repository แทน</div>
      `;
      settingsFields.appendChild(group);
    });

    settingsModal.classList.remove('hidden');
  }

  function closeSettingsModal() {
    settingsModal.classList.add('hidden');
  }

  // Events
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      showToast(next === 'dark' ? 'เปลี่ยนเป็นโหมดมืดแล้ว' : 'เปลี่ยนเป็นโหมดสว่างแล้ว');
    });
  }

  moduleSearchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value || '';
    renderRecent();
    renderApps();
  });

  moduleSearchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      const matches = getFilteredModules();
      if (matches.length > 0) {
        navigateTo(matches[0].id);
      }
    }
  });

  document.addEventListener('keydown', (e) => {
    if ((e.key === '/' || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) && !activeModuleId) {
      const tag = (document.activeElement && document.activeElement.tagName || '').toLowerCase();
      if (e.key !== '/' || (tag !== 'input' && tag !== 'textarea')) {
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

  backHomeBtn.addEventListener('click', () => navigateTo(null));
  mobileSwitcher.addEventListener('change', (e) => navigateTo(e.target.value));

  reloadModuleBtn.addEventListener('click', () => {
    if (!activeModuleId) return;
    const mod = CONFIG.modules.find((m) => m.id === activeModuleId);
    const iframe = mountedFrames.get(activeModuleId);
    if (!mod || !iframe) return;
    frameLoaderText.textContent = `กำลังรีโหลด ${mod.shortName}...`;
    frameLoader.classList.remove('hidden');
    iframe.src = mod.path;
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
      if (input && input.value.trim()) next[sys.id] = input.value.trim();
    });
    saveExternalUrls(next);
    renderExternalSystems();
    closeSettingsModal();
    showToast('บันทึกการตั้งค่าลิงก์เรียบร้อยแล้ว');
  });

  // PWA Service Worker & Install Prompt
  const installAppBtn = document.getElementById('installAppBtn');
  const installModal = document.getElementById('installModal');
  const closeInstallBtn = document.getElementById('closeInstallBtn');
  const doneInstallBtn = document.getElementById('doneInstallBtn');
  let deferredInstallPrompt = null;

  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  if (isStandalone && installAppBtn) {
    installAppBtn.classList.add('hidden');
  }

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker
        .register('./sw.js', { updateViaCache: 'none' })
        .then((reg) => reg.update().catch(() => {}))
        .catch(() => {});
    });
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    if (installAppBtn) installAppBtn.classList.remove('hidden');
  });

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    if (installAppBtn) installAppBtn.classList.add('hidden');
    showToast('ติดตั้ง PSSW One App ลงเครื่องเรียบร้อยแล้ว');
  });

  function closeInstallModal() {
    if (installModal) installModal.classList.add('hidden');
  }

  if (installAppBtn) {
    installAppBtn.addEventListener('click', async () => {
      if (deferredInstallPrompt) {
        deferredInstallPrompt.prompt();
        const choice = await deferredInstallPrompt.userChoice;
        if (choice && choice.outcome === 'accepted') {
          showToast('กำลังติดตั้ง PSSW One App...');
        }
        deferredInstallPrompt = null;
      } else if (installModal) {
        installModal.classList.remove('hidden');
      }
    });
  }

  if (closeInstallBtn) closeInstallBtn.addEventListener('click', closeInstallModal);
  if (doneInstallBtn) doneInstallBtn.addEventListener('click', closeInstallModal);
  if (installModal) {
    installModal.addEventListener('click', (e) => {
      if (e.target === installModal) closeInstallModal();
    });
  }

  // Contact Developer Modal
  const contactModal = document.getElementById('contactModal');
  const openContactBtn = document.getElementById('openContactBtn');
  const footerContactBtn = document.getElementById('footerContactBtn');
  const footerSupportBtn = document.getElementById('footerSupportBtn');
  const closeContactBtn = document.getElementById('closeContactBtn');
  const doneContactBtn = document.getElementById('doneContactBtn');
  const copyEmailBtn = document.getElementById('copyEmailBtn');

  function openContactModal(scrollToSupport) {
    if (!contactModal) return;
    contactModal.classList.remove('hidden');
    if (scrollToSupport) {
      const box = document.getElementById('supportBox');
      if (box) setTimeout(() => box.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 50);
    }
  }

  function closeContactModal() {
    if (contactModal) contactModal.classList.add('hidden');
  }

  if (openContactBtn) openContactBtn.addEventListener('click', () => openContactModal(false));
  if (footerContactBtn) footerContactBtn.addEventListener('click', () => openContactModal(false));
  if (footerSupportBtn) footerSupportBtn.addEventListener('click', () => openContactModal(true));
  if (closeContactBtn) closeContactBtn.addEventListener('click', closeContactModal);
  if (doneContactBtn) doneContactBtn.addEventListener('click', closeContactModal);
  if (contactModal) {
    contactModal.addEventListener('click', (e) => {
      if (e.target === contactModal) closeContactModal();
    });
  }
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = 'm.saenkarun@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        showToast('คัดลอกอีเมล m.saenkarun@gmail.com แล้ว');
      } catch {
        showToast(email);
      }
    });
  }

  window.addEventListener('hashchange', handleRoute);
  window.addEventListener('resize', positionSegmentThumb);

  function renderMarquee() {
    const track = document.getElementById('marqueeTrack');
    if (!track) return;
    track.innerHTML = '';

    // Duplicate modules twice for a 100% seamless infinite loop
    const items = [...CONFIG.modules, ...CONFIG.modules];
    items.forEach((mod, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'marquee-item';
      if (idx >= CONFIG.modules.length) {
        btn.setAttribute('aria-hidden', 'true');
        btn.tabIndex = -1;
      }
      btn.innerHTML = `
        <span class="marquee-squircle accent-${mod.accent}">${ICONS[mod.icon] || ICONS.clipboard}</span>
        <span class="marquee-text">
          <strong>${mod.name}</strong>
          <span>${mod.badge}</span>
        </span>
      `;
      btn.addEventListener('click', () => navigateTo(mod.id));
      track.appendChild(btn);
    });
  }

  function initSplash() {
    const splash = document.getElementById('splashScreen');
    if (!splash) return;

    let dismissed = false;
    function dismissSplash() {
      if (dismissed) return;
      dismissed = true;
      splash.classList.add('splash-hide');
      setTimeout(() => {
        splash.remove();
      }, 560);
    }

    splash.addEventListener('click', dismissSplash);
    setTimeout(dismissSplash, 2500);
  }

  // Init
  initTheme();
  initSplash();
  renderThaiDate();
  renderMarquee();
  renderSegmentedTabs();
  renderRecent();
  renderApps();
  renderExternalSystems();
  handleRoute();
})();
