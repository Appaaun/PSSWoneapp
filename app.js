/**
 * PSSW One App — Editorial Gallery Filtering, Favorites & Cached Module Workspace
 */
(function () {
  'use strict';

  const CONFIG = window.PSSW_ONEAPP_CONFIG;
  if (!CONFIG) return;

  const STORAGE_FAVS = 'pssw_oneapp_favorites_v1';
  const STORAGE_EXTERNAL = 'pssw_oneapp_external_urls_v1';
  const STORAGE_LAST = 'pssw_oneapp_last_module_v1';

  // DOM
  const galleryPage = document.getElementById('galleryPage');
  const moduleWorkspace = document.getElementById('moduleWorkspace');
  const thaiDateDisplay = document.getElementById('thaiDateDisplay');
  const typeFilterList = document.getElementById('typeFilterList');
  const topicFilterList = document.getElementById('topicFilterList');
  const favoritesToggleBtn = document.getElementById('favoritesToggleBtn');
  const favoritesLabel = document.getElementById('favoritesLabel');
  const moduleSearchInput = document.getElementById('moduleSearchInput');
  const gallerySectionTitle = document.getElementById('gallerySectionTitle');
  const galleryCount = document.getElementById('galleryCount');
  const galleryGrid = document.getElementById('galleryGrid');
  const externalSystemsList = document.getElementById('externalSystemsList');
  const heroQuickStartBtn = document.getElementById('heroQuickStartBtn');

  // Module Workspace DOM
  const backGalleryBtn = document.getElementById('backGalleryBtn');
  const moduleSwitcher = document.getElementById('moduleSwitcher');
  const reloadModuleBtn = document.getElementById('reloadModuleBtn');
  const openExternalTabBtn = document.getElementById('openExternalTabBtn');
  const frameStage = document.getElementById('frameStage');
  const frameLoader = document.getElementById('frameLoader');
  const frameLoaderText = document.getElementById('frameLoaderText');

  // Settings Modal DOM
  const settingsModal = document.getElementById('settingsModal');
  const settingsFields = document.getElementById('settingsFields');
  const settingsForm = document.getElementById('settingsForm');
  const openSettingsBtn = document.getElementById('openSettingsBtn');
  const configureExternalBtn = document.getElementById('configureExternalBtn');
  const closeSettingsBtn = document.getElementById('closeSettingsBtn');
  const cancelSettingsBtn = document.getElementById('cancelSettingsBtn');

  // State
  const selectedTypes = new Set(); // empty = all types
  let activeTopic = 'all';
  let favoritesOnly = false;
  let searchQuery = '';
  let activeModuleId = null;
  const mountedFrames = new Map();

  function getFavorites() {
    try {
      const arr = JSON.parse(localStorage.getItem(STORAGE_FAVS) || '[]');
      return new Set(Array.isArray(arr) ? arr : []);
    } catch {
      return new Set();
    }
  }

  let favoriteSet = getFavorites();

  function saveFavorites() {
    try {
      localStorage.setItem(STORAGE_FAVS, JSON.stringify([...favoriteSet]));
    } catch {
      // ignore
    }
  }

  function toggleFavorite(moduleId) {
    if (favoriteSet.has(moduleId)) {
      favoriteSet.delete(moduleId);
    } else {
      favoriteSet.add(moduleId);
    }
    saveFavorites();
    updateFavoritesButton();
    renderGallery();
  }

  function updateFavoritesButton() {
    favoritesLabel.textContent = `รายการโปรด (${favoriteSet.size})`;
    favoritesToggleBtn.classList.toggle('active', favoritesOnly);
    favoritesToggleBtn.setAttribute('aria-pressed', String(favoritesOnly));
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
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      }).format(new Date());
      thaiDateDisplay.textContent = formatted;
    } catch {
      thaiDateDisplay.textContent = new Date().toLocaleDateString('th-TH');
    }
  }

  function renderTypeFilters() {
    typeFilterList.innerHTML = '';
    CONFIG.types.forEach((t) => {
      const checked = selectedTypes.has(t.id);
      const label = document.createElement('label');
      label.className = `type-checkbox${checked ? ' checked' : ''}`;

      const input = document.createElement('input');
      input.type = 'checkbox';
      input.checked = checked;
      input.addEventListener('change', () => {
        if (input.checked) {
          selectedTypes.add(t.id);
        } else {
          selectedTypes.delete(t.id);
        }
        renderTypeFilters();
        renderGallery();
      });

      const span = document.createElement('span');
      span.textContent = t.label;

      label.appendChild(input);
      label.appendChild(span);
      typeFilterList.appendChild(label);
    });
  }

  function renderTopicFilters() {
    topicFilterList.innerHTML = '';
    CONFIG.topics.forEach((topic) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `topic-btn${activeTopic === topic.id ? ' active' : ''}`;
      btn.innerHTML = `<span class="topic-arrow">→</span><span>${topic.label}</span>`;
      btn.addEventListener('click', () => {
        activeTopic = topic.id;
        favoritesOnly = false;
        updateFavoritesButton();
        syncTopNavActive();
        renderTopicFilters();
        renderGallery();
      });
      topicFilterList.appendChild(btn);
    });
  }

  function syncTopNavActive() {
    document.querySelectorAll('[data-nav-topic]').forEach((el) => {
      el.classList.toggle('active', el.getAttribute('data-nav-topic') === activeTopic);
    });
  }

  function getFilteredModules() {
    const q = searchQuery.trim().toLowerCase();
    return CONFIG.modules.filter((mod) => {
      if (favoritesOnly && !favoriteSet.has(mod.id)) return false;
      if (selectedTypes.size > 0 && !selectedTypes.has(mod.type)) return false;
      if (activeTopic !== 'all' && mod.topic !== activeTopic) return false;
      if (q) {
        const hay = [mod.name, mod.shortName, mod.description, mod.badge, ...(mod.keywords || [])]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderGallery() {
    const list = getFilteredModules();

    if (favoritesOnly) {
      gallerySectionTitle.textContent = 'รายการโปรดของคุณ';
    } else if (activeTopic === 'all') {
      gallerySectionTitle.textContent = 'เครื่องมือที่พร้อมใช้งาน';
    } else {
      const topicObj = CONFIG.topics.find((t) => t.id === activeTopic);
      gallerySectionTitle.textContent = topicObj ? topicObj.label : 'เครื่องมือที่พร้อมใช้งาน';
    }

    galleryCount.textContent = `แสดง ${list.length} จาก ${CONFIG.modules.length} โมดูล`;
    galleryGrid.innerHTML = '';

    if (list.length === 0) {
      const empty = document.createElement('p');
      empty.style.color = 'var(--ink-muted)';
      empty.style.gridColumn = '1 / -1';
      empty.textContent = favoritesOnly
        ? 'ยังไม่มีรายการโปรด — กดไอคอนหัวใจที่การ์ดเครื่องมือเพื่อบันทึกไว้ใช้งานด่วน'
        : 'ไม่พบเครื่องมือที่ตรงกับตัวกรองที่เลือก';
      galleryGrid.appendChild(empty);
      return;
    }

    list.forEach((mod) => {
      const isFav = favoriteSet.has(mod.id);
      const card = document.createElement('article');
      card.className = 'template-card';
      card.id = `card-${mod.id}`;

      const chipsHtml = (mod.previewMetrics || [])
        .map((m) => `<span class="preview-chip">${m}</span>`)
        .join('');

      card.innerHTML = `
        <div class="template-preview" tabindex="0" role="button" aria-label="เปิดใช้งาน ${mod.name}">
          <div class="preview-canvas theme-${mod.theme}">
            <div class="preview-topbar">
              <span>${mod.previewHeader}</span>
              <div class="preview-dots" aria-hidden="true"><span></span><span></span><span></span></div>
            </div>
            <div class="preview-center">
              <div class="preview-title">${mod.previewTitle}</div>
              <p class="preview-sub">${mod.previewSubtitle}</p>
            </div>
            <div class="preview-bottom">${chipsHtml}</div>
          </div>
          <div class="preview-overlay">
            <button type="button" class="overlay-btn-primary" data-open-id="${mod.id}">เปิดใช้งาน</button>
            <a href="${mod.path}" target="_blank" rel="noopener" class="overlay-btn-secondary" data-external-link="true">เปิดแท็บใหม่</a>
          </div>
        </div>
        <div class="template-meta">
          <div class="template-meta-copy">
            <h3>${mod.name}</h3>
            <p>${mod.description}</p>
          </div>
          <div class="template-meta-right">
            <span class="meta-tag">${mod.badge}</span>
            <button type="button" class="fav-icon-btn${isFav ? ' is-fav' : ''}" data-fav-id="${mod.id}" aria-label="บันทึกรายการโปรด ${mod.name}" title="รายการโปรด">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </button>
          </div>
        </div>
      `;

      const previewEl = card.querySelector('.template-preview');
      previewEl.addEventListener('click', (e) => {
        if (e.target.closest('[data-external-link]')) return;
        navigateTo(mod.id);
      });
      previewEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          navigateTo(mod.id);
        }
      });

      const favBtn = card.querySelector('[data-fav-id]');
      favBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleFavorite(mod.id);
      });

      galleryGrid.appendChild(card);
    });
  }

  function renderExternalSystems() {
    const saved = getSavedExternalUrls();
    externalSystemsList.innerHTML = '';

    (CONFIG.externalSystems || []).forEach((sys) => {
      const customUrl = (saved[sys.id] || sys.url || '').trim();
      const targetUrl = customUrl || sys.repoUrl;
      const label = customUrl ? 'เปิดระบบ ↗' : 'ดู Repo ↗';

      const card = document.createElement('div');
      card.className = 'external-card';
      card.innerHTML = `
        <div>
          <strong>${sys.name}</strong>
          <span>${customUrl || sys.description + ' (ยังไม่ได้กำหนด URL จริง)'}</span>
        </div>
        <a href="${targetUrl}" target="_blank" rel="noopener" class="external-link">${label}</a>
      `;
      externalSystemsList.appendChild(card);
    });
  }

  function populateSwitcher() {
    moduleSwitcher.innerHTML = '';
    CONFIG.modules.forEach((mod) => {
      const opt = document.createElement('option');
      opt.value = mod.id;
      opt.textContent = `${mod.name} (${mod.badge})`;
      moduleSwitcher.appendChild(opt);
    });
  }

  function showGallery() {
    activeModuleId = null;
    document.body.classList.remove('module-open');
    galleryPage.classList.remove('hidden');
    moduleWorkspace.classList.add('hidden');
    document.title = `${CONFIG.appName} — ${CONFIG.hospitalName}`;
  }

  function showModule(mod) {
    activeModuleId = mod.id;
    try {
      localStorage.setItem(STORAGE_LAST, mod.id);
    } catch {
      // ignore
    }

    document.body.classList.add('module-open');
    galleryPage.classList.add('hidden');
    moduleWorkspace.classList.remove('hidden');

    moduleSwitcher.value = mod.id;
    openExternalTabBtn.href = mod.path;
    document.title = `${mod.shortName} · ${CONFIG.appName}`;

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
      showGallery();
      return;
    }
    const mod = CONFIG.modules.find((m) => m.id === raw);
    if (mod) {
      showModule(mod);
    } else {
      showGallery();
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

  // Event Listeners
  document.querySelectorAll('[data-nav-topic]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTopic = btn.getAttribute('data-nav-topic') || 'all';
      favoritesOnly = false;
      updateFavoritesButton();
      syncTopNavActive();
      renderTopicFilters();
      renderGallery();
      document.querySelector('.gallery-main').scrollIntoView({ behavior: 'smooth' });
    });
  });

  heroQuickStartBtn.addEventListener('click', () => {
    let lastId = null;
    try {
      lastId = localStorage.getItem(STORAGE_LAST);
    } catch {
      lastId = null;
    }
    const target = CONFIG.modules.find((m) => m.id === lastId) || CONFIG.modules[0];
    if (target) navigateTo(target.id);
  });

  favoritesToggleBtn.addEventListener('click', () => {
    favoritesOnly = !favoritesOnly;
    updateFavoritesButton();
    renderGallery();
  });

  moduleSearchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value || '';
    renderGallery();
  });

  backGalleryBtn.addEventListener('click', () => navigateTo(null));
  moduleSwitcher.addEventListener('change', (e) => navigateTo(e.target.value));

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
  });

  window.addEventListener('hashchange', handleRoute);

  // Init
  renderThaiDate();
  populateSwitcher();
  renderTypeFilters();
  renderTopicFilters();
  updateFavoritesButton();
  renderGallery();
  renderExternalSystems();
  handleRoute();
})();
