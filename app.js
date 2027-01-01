/**
 * PSSW One App — Apple Interactive Hub (Bilingual TH/EN, Sliding Tabs, Dark Mode, Specular Sheen, Toast & Cached Workspace)
 */
(function () {
  'use strict';

  const CONFIG = window.PSSW_ONEAPP_CONFIG;
  if (!CONFIG) return;

  const STORAGE_FAVS = 'pssw_oneapp_favorites_v1';
  const STORAGE_RECENT = 'pssw_oneapp_recent_v1';
  const STORAGE_EXTERNAL = 'pssw_oneapp_external_urls_v1';
  const STORAGE_THEME = 'pssw_oneapp_theme_v1';
  const STORAGE_LANG = 'pssw_oneapp_lang_v1';

  const I18N = {
    th: {
      splashGreeting: '🎆 สวัสดีปีใหม่ 2570 · Happy New Year 2027 🥂',
      splashMotto: '“ใส่ใจบริการ ทำงานซื่อตรง ก้าวอย่างมั่นคง ประชาชนแข็งแรง”',
      splashTitle: 'แตะเพื่อเข้าสู่หน้าหลักทันที',
      hospitalName: CONFIG.hospitalName,
      installApp: 'ติดตั้งแอป',
      installAppTitle: 'ติดตั้งแอปลงหน้าจอมือถือ',
      contactDev: 'ติดต่อผู้พัฒนา',
      supportDev: 'สมทบทุนผู้พัฒนา',
      settingsLinks: 'ตั้งค่าลิงก์',
      ticker1: '🎆 สวัสดีปีใหม่ 2570 · Happy New Year 2027 🥂 ขอให้ทุกท่านมีสุขภาพแข็งแรง มีความสุข และประสบความสำเร็จตลอดปี · รพ.โพธิ์ศรีสุวรรณ',
      ticker2: '🎊 สวัสดีปีใหม่ 2570 · Happy New Year 2027 ✨ ใส่ใจบริการ ทำงานซื่อตรง ก้าวอย่างมั่นคง ประชาชนแข็งแรง · PSSW One App',
      heroNyBadge: 'สวัสดีปีใหม่ 2570 · แตะจุดพลุฉลอง',
      celebrateTitle: 'จุดพลุฉลองปีใหม่ 2570 🎆',
      nyWishes: [
        '🎆 สวัสดีปีใหม่ 2570! ขอให้ทุกท่านสุขภาพแข็งแรงและมีความสุขตลอดปี',
        '🥂 Happy New Year 2027! ใส่ใจบริการ ทำงานซื่อตรง ก้าวอย่างมั่นคง',
        '🎊 ขอให้ปี 2570 เต็มไปด้วยรอยยิ้ม พลังใจ และความสำเร็จ · รพ.โพธิ์ศรีสุวรรณ'
      ],
      heroTitle: 'เครื่องมือทั้งหมดในที่เดียว',
      heroSubtitle: 'โรงพยาบาลโพธิ์ศรีสุวรรณ — เลือกใช้งานระบบภาระงาน ตัวชี้วัด และคำนวณยาได้ทันทีโดยไม่เสียข้อมูลที่กรอกค้างไว้',
      searchPlaceholder: 'ค้นหา เช่น ภาระงาน, KPI, จิตเวช, ยาเด็ก, TDM...',
      searchAria: 'ค้นหาเครื่องมือ',
      recentlyUsed: 'ใช้งานล่าสุด',
      externalSystemsTitle: 'ระบบเชื่อมต่อภายนอก (Backend แยก)',
      configureUrl: 'กำหนด URL',
      footerCredit: 'จัดทำโดย <strong>ภก.เมธี แสนการุณ</strong> · โรงพยาบาลโพธิ์ศรีสุวรรณ',
      home: 'หน้าหลัก',
      reload: 'รีโหลด',
      reloadTitle: 'โหลดโมดูลนี้ใหม่',
      newTab: 'แท็บใหม่',
      newTabLink: 'แท็บใหม่ ↗',
      newTabTitle: 'เปิดในแท็บใหม่',
      openBtn: 'เปิด',
      liveSession: 'เปิดค้างอยู่',
      favTitle: 'รายการโปรด',
      openModuleAria: (name) => `เปิด ${name}`,
      favAria: (name) => `บันทึกรายการโปรด ${name}`,
      favAdded: (name) => `เพิ่ม "${name}" ในรายการโปรดแล้ว`,
      favRemoved: (name) => `นำ "${name}" ออกจากรายการโปรดแล้ว`,
      emptyFavs: 'ยังไม่มีรายการโปรด — แตะไอคอนหัวใจที่การ์ดเครื่องมือเพื่อบันทึกไว้ใช้งานด่วน',
      emptySearch: 'ไม่พบเครื่องมือที่ตรงกับคำค้นหา',
      openSystem: 'เปิดระบบ ↗',
      viewRepo: 'ดู Repo ↗',
      openingModule: (name) => `กำลังเปิด ${name}...`,
      reloadingModule: (name) => `กำลังรีโหลด ${name}...`,
      settingsModalTitle: 'ตั้งค่าลิงก์ระบบภายนอก',
      settingsHint: 'เว้นว่างไว้เพื่อเปิดลิงก์ GitHub repository แทน',
      cancel: 'ยกเลิก',
      save: 'บันทึก',
      settingsSaved: 'บันทึกการตั้งค่าลิงก์เรียบร้อยแล้ว',
      installModalTitle: 'ติดตั้ง PSSW One App ลงมือถือ',
      installIosSteps: '1. แตะปุ่ม <strong>แชร์ (Share ⬆︎)</strong> ด้านล่างของเบราว์เซอร์ Safari<br>2. เลื่อนลงแล้วเลือก <strong>เพิ่มไปยังหน้าจอโฮม (Add to Home Screen)</strong><br>3. กด <strong>เพิ่ม (Add)</strong> เพื่อสร้างไอคอนแอปบนหน้าจอ',
      installAndroidSteps: '1. แตะเมนู <strong>⋮</strong> มุมขวาบนของ Chrome<br>2. เลือก <strong>ติดตั้งแอป (Install app)</strong> หรือ <strong>เพิ่มลงหน้าจอหลัก</strong>',
      gotIt: 'เข้าใจแล้ว',
      installingToast: 'กำลังติดตั้ง PSSW One App...',
      installedToast: 'ติดตั้ง PSSW One App ลงเครื่องเรียบร้อยแล้ว',
      devName: 'เภสัชกรเมธี แสนการุณ',
      devRole: 'กลุ่มงานเภสัชกรรม · โรงพยาบาลโพธิ์ศรีสุวรรณ',
      openLinkedin: 'เปิด LinkedIn ↗',
      copy: 'คัดลอก',
      sendEmail: 'ส่งอีเมล',
      emailCopied: 'คัดลอกอีเมล m.saenkarun@gmail.com แล้ว',
      supportBoxTitle: '☕ สมทบทุนสนับสนุนผู้พัฒนา',
      supportBoxDesc: 'สแกน QR พร้อมเพย์เพื่อสนับสนุนค่าดูแลระบบและพัฒนาเครื่องมือเพิ่มเติม',
      saveQr: 'บันทึก QR Code',
      close: 'ปิด',
      themeToLight: 'เปลี่ยนเป็นโหมดสว่าง',
      themeToDark: 'เปลี่ยนเป็นโหมดมืด',
      themeDarkToast: 'เปลี่ยนเป็นโหมดมืดแล้ว',
      themeLightToast: 'เปลี่ยนเป็นโหมดสว่างแล้ว',
      langSwitched: 'เปลี่ยนเป็นภาษาไทยแล้ว'
    },
    en: {
      splashGreeting: '🎆 Happy New Year 2027 · สวัสดีปีใหม่ 2570 🥂',
      splashMotto: '“Caring Service, Honest Work, Steady Growth, Healthy Community”',
      splashTitle: 'Tap anywhere to enter immediately',
      hospitalName: CONFIG.hospitalNameEn || 'Pho Si Suwan Hospital',
      installApp: 'Install App',
      installAppTitle: 'Install PSSW One App to your home screen',
      contactDev: 'Developer',
      supportDev: 'Support Developer',
      settingsLinks: 'Links',
      ticker1: '🎆 Happy New Year 2027 🥂 Wishing everyone good health, happiness, and success all year round · Pho Si Suwan Hospital',
      ticker2: '🎊 Happy New Year 2027 ✨ Caring Service, Honest Work, Steady Growth, Healthy Community · PSSW One App',
      heroNyBadge: 'Happy New Year · Tap for Fireworks',
      celebrateTitle: 'Launch New Year 2027 Fireworks 🎆',
      nyWishes: [
        '🎆 Happy New Year 2027! Wishing you health, joy, and bright moments ahead',
        '🥂 Cheers to 2027! Caring Service, Honest Work, Steady Growth',
        '🎊 May 2027 bring prosperity and wellness to all · Pho Si Suwan Hospital'
      ],
      heroTitle: 'All Clinical Tools in One Place',
      heroSubtitle: 'Pho Si Suwan Hospital — Access workload, KPI, and drug calculators seamlessly without losing your active work',
      searchPlaceholder: 'Search e.g. Workload, KPI, Psychiatry, Pediatric, TDM...',
      searchAria: 'Search clinical tools',
      recentlyUsed: 'Recently Used',
      externalSystemsTitle: 'External Systems (Separate Backend)',
      configureUrl: 'Set URLs',
      footerCredit: 'Developed by <strong>Pharm. Metee Saenkarun</strong> · Pho Si Suwan Hospital',
      home: 'Home',
      reload: 'Reload',
      reloadTitle: 'Reload this module',
      newTab: 'New Tab',
      newTabLink: 'New Tab ↗',
      newTabTitle: 'Open in new tab',
      openBtn: 'Open',
      liveSession: 'Active',
      favTitle: 'Favorite',
      openModuleAria: (name) => `Open ${name}`,
      favAria: (name) => `Toggle favorite for ${name}`,
      favAdded: (name) => `Added "${name}" to Favorites`,
      favRemoved: (name) => `Removed "${name}" from Favorites`,
      emptyFavs: 'No favorites yet — tap the heart icon on any tool card to pin it here',
      emptySearch: 'No tools match your search query',
      openSystem: 'Open App ↗',
      viewRepo: 'View Repo ↗',
      openingModule: (name) => `Opening ${name}...`,
      reloadingModule: (name) => `Reloading ${name}...`,
      settingsModalTitle: 'External System Links',
      settingsHint: 'Leave blank to open the GitHub repository instead',
      cancel: 'Cancel',
      save: 'Save',
      settingsSaved: 'External link settings saved',
      installModalTitle: 'Install PSSW One App on Mobile',
      installIosSteps: '1. Tap the <strong>Share (⬆︎)</strong> button at the bottom of Safari<br>2. Scroll down and select <strong>Add to Home Screen</strong><br>3. Tap <strong>Add</strong> to place the app icon on your Home Screen',
      installAndroidSteps: '1. Tap the <strong>⋮</strong> menu in the top-right corner of Chrome<br>2. Select <strong>Install app</strong> or <strong>Add to Home screen</strong>',
      gotIt: 'Got It',
      installingToast: 'Installing PSSW One App...',
      installedToast: 'PSSW One App installed successfully',
      devName: 'Pharm. Metee Saenkarun',
      devRole: 'Pharmacy Department · Pho Si Suwan Hospital',
      openLinkedin: 'Open LinkedIn ↗',
      copy: 'Copy',
      sendEmail: 'Send Email',
      emailCopied: 'Copied m.saenkarun@gmail.com to clipboard',
      supportBoxTitle: '☕ Support the Developer',
      supportBoxDesc: 'Scan the PromptPay QR code to support hosting costs and future clinical tools',
      saveQr: 'Save QR Code',
      close: 'Close',
      themeToLight: 'Switch to Light Mode',
      themeToDark: 'Switch to Dark Mode',
      themeDarkToast: 'Switched to Dark Mode',
      themeLightToast: 'Switched to Light Mode',
      langSwitched: 'Switched to English'
    }
  };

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
    megaphone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l18-5v12L3 14v-3z"></path><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"></path></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>'
  };

  // DOM
  const hubPage = document.getElementById('hubPage');
  const moduleWorkspace = document.getElementById('moduleWorkspace');
  const thaiDateDisplay = document.getElementById('thaiDateDisplay');
  const langToggleBtn = document.getElementById('langToggleBtn');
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
  let currentLang = 'th';
  let activeTab = 'all';
  let searchQuery = '';
  let activeModuleId = null;
  let toastTimer = null;
  const mountedFrames = new Map();

  function t() {
    return I18N[currentLang] || I18N.th;
  }

  function modName(mod) {
    return currentLang === 'en' && mod.nameEn ? mod.nameEn : mod.name;
  }

  function modShortName(mod) {
    return currentLang === 'en' && mod.shortNameEn ? mod.shortNameEn : mod.shortName;
  }

  function modBadge(mod) {
    return currentLang === 'en' && mod.badgeEn ? mod.badgeEn : mod.badge;
  }

  function modDesc(mod) {
    return currentLang === 'en' && mod.descriptionEn ? mod.descriptionEn : mod.description;
  }

  function tabLabel(tab) {
    return currentLang === 'en' && tab.labelEn ? tab.labelEn : tab.label;
  }

  function sysSubtitle(sys) {
    return currentLang === 'en' && sys.subtitleEn ? sys.subtitleEn : sys.subtitle;
  }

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

  function updateDocumentTitle() {
    if (activeModuleId) {
      const mod = CONFIG.modules.find((m) => m.id === activeModuleId);
      if (mod) {
        document.title = `${modShortName(mod)} · ${CONFIG.appName}`;
        return;
      }
    }
    document.title = `${CONFIG.appName} — ${t().hospitalName}`;
  }

  function applyStaticTranslations() {
    const dict = t();
    document.documentElement.lang = currentLang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && typeof dict[key] === 'string') {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (key && typeof dict[key] === 'string') {
        el.innerHTML = dict[key];
      }
    });

    const splash = document.getElementById('splashScreen');
    if (splash) splash.title = dict.splashTitle;

    if (moduleSearchInput) {
      moduleSearchInput.placeholder = dict.searchPlaceholder;
      moduleSearchInput.setAttribute('aria-label', dict.searchAria);
    }

    const installBtn = document.getElementById('installAppBtn');
    if (installBtn) installBtn.title = dict.installAppTitle;

    if (reloadModuleBtn) reloadModuleBtn.title = dict.reloadTitle;
    if (openExternalTabBtn) openExternalTabBtn.title = dict.newTabTitle;
    if (backHomeBtn) backHomeBtn.setAttribute('aria-label', dict.home);

    if (langToggleBtn) {
      langToggleBtn.querySelectorAll('[data-lang-opt]').forEach((opt) => {
        opt.classList.toggle('active', opt.getAttribute('data-lang-opt') === currentLang);
      });
    }

    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (themeToggleBtn) {
      themeToggleBtn.title = isDark ? dict.themeToLight : dict.themeToDark;
    }

    updateDocumentTitle();
  }

  function setLanguage(lang, notify) {
    currentLang = lang === 'en' ? 'en' : 'th';
    try {
      localStorage.setItem(STORAGE_LANG, currentLang);
    } catch {
      // ignore
    }

    applyStaticTranslations();
    renderNewsBulletin();
    renderDate();
    renderMarquee();
    renderSegmentedTabs();
    renderRecent();
    renderApps();
    renderExternalSystems();
    renderWorkspaceSwitchers();

    // Notify any mounted module frames about language preference
    mountedFrames.forEach((iframe) => {
      try {
        if (iframe.contentWindow) {
          iframe.contentWindow.postMessage({ type: 'pssw-lang', lang: currentLang }, '*');
        }
      } catch {
        // ignore cross-origin frames
      }
    });

    if (notify) {
      showToast(t().langSwitched);
    }
  }

  function initLanguage() {
    let initial = 'th';
    try {
      const params = new URLSearchParams(window.location.search);
      const qLang = (params.get('lang') || '').toLowerCase();
      if (qLang === 'en' || qLang === 'th') {
        initial = qLang;
      } else {
        const saved = localStorage.getItem(STORAGE_LANG);
        if (saved === 'en' || saved === 'th') {
          initial = saved;
        }
      }
    } catch {
      initial = 'th';
    }
    currentLang = initial;
    applyStaticTranslations();
  }

  function applyTheme(theme) {
    const isDark = theme === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    if (themeToggleBtn) {
      themeToggleBtn.innerHTML = isDark ? ICONS.sun : ICONS.moon;
      themeToggleBtn.title = isDark ? t().themeToLight : t().themeToDark;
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

  function renderDate() {
    if (!thaiDateDisplay) return;
    try {
      const locale = currentLang === 'en' ? 'en-US' : 'th-TH-u-ca-buddhist';
      const formatted = new Intl.DateTimeFormat(locale, {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      }).format(new Date());
      thaiDateDisplay.textContent = formatted;
    } catch {
      thaiDateDisplay.textContent = new Date().toLocaleDateString(currentLang === 'en' ? 'en-US' : 'th-TH');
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
      const label = tabLabel(tab);
      btn.textContent = tab.id === 'favorites' && favoriteSet.size > 0
        ? `${label} (${favoriteSet.size})`
        : label;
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
        <span>${modShortName(mod)}</span>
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
        const hay = [
          mod.name,
          mod.nameEn,
          mod.shortName,
          mod.shortNameEn,
          mod.description,
          mod.descriptionEn,
          mod.badge,
          mod.badgeEn,
          ...(mod.keywords || [])
        ]
          .filter(Boolean)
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
      if (mod) showToast(t().favRemoved(modShortName(mod)));
    } else {
      favoriteSet.add(moduleId);
      if (mod) showToast(t().favAdded(modShortName(mod)));
    }
    saveFavorites();
    renderSegmentedTabs();
    renderApps();
  }

  function renderApps() {
    const dict = t();
    const list = getFilteredModules();
    appsGrid.innerHTML = '';

    if (list.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.textContent = activeTab === 'favorites' ? dict.emptyFavs : dict.emptySearch;
      appsGrid.appendChild(empty);
      return;
    }

    list.forEach((mod, index) => {
      const isFav = favoriteSet.has(mod.id);
      const isOpen = mountedFrames.has(mod.id);
      const name = modName(mod);
      const card = document.createElement('article');
      card.className = 'app-card';
      card.id = `card-${mod.id}`;
      card.style.animationDelay = `${index * 35}ms`;
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', dict.openModuleAria(name));

      card.innerHTML = `
        <div class="app-card-top">
          <div class="app-squircle accent-${mod.accent}" aria-hidden="true">
            ${ICONS[mod.icon] || ICONS.clipboard}
          </div>
          <div class="app-card-info">
            <div class="app-card-title-row">
              <h3 class="app-card-title">${name}</h3>
              <button type="button" class="fav-btn${isFav ? ' is-fav' : ''}" data-fav-id="${mod.id}" aria-label="${dict.favAria(name)}" title="${dict.favTitle}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
              </button>
            </div>
            <p class="app-card-desc">${modDesc(mod)}</p>
          </div>
        </div>
        <div class="app-card-footer">
          <div class="badge-group">
            <span class="app-badge">${modBadge(mod)}</span>
            ${isOpen ? `<span class="live-session-tag">${dict.liveSession}</span>` : ''}
          </div>
          <div class="card-actions">
            <a href="${mod.path}" target="_blank" rel="noopener" class="open-tab-link" data-external="true">${dict.newTabLink}</a>
            <button type="button" class="open-pill-btn">${dict.openBtn}</button>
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
    const dict = t();
    const saved = getSavedExternalUrls();
    externalSystemsList.innerHTML = '';

    (CONFIG.externalSystems || []).forEach((sys) => {
      const customUrl = (saved[sys.id] || sys.url || '').trim();
      const targetUrl = customUrl || sys.repoUrl;
      const label = customUrl ? dict.openSystem : dict.viewRepo;

      const row = document.createElement('div');
      row.className = 'grouped-row';
      row.innerHTML = `
        <div>
          <strong>${sys.name}</strong>
          <span>${customUrl || sysSubtitle(sys)}</span>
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
      btn.textContent = modShortName(mod);
      btn.addEventListener('click', () => navigateTo(mod.id));
      quickTabs.appendChild(btn);

      const opt = document.createElement('option');
      opt.value = mod.id;
      opt.textContent = modName(mod);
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
    updateDocumentTitle();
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
    updateDocumentTitle();

    mountedFrames.forEach((frame) => frame.classList.add('hidden'));

    let iframe = mountedFrames.get(mod.id);
    if (!iframe) {
      frameLoaderText.textContent = t().openingModule(modShortName(mod));
      frameLoader.classList.remove('hidden');

      iframe = document.createElement('iframe');
      iframe.className = 'module-frame';
      iframe.title = modName(mod);
      iframe.src = mod.path;
      iframe.addEventListener('load', () => {
        if (activeModuleId === mod.id) {
          frameLoader.classList.add('hidden');
        }
        try {
          if (iframe.contentWindow) {
            iframe.contentWindow.postMessage({ type: 'pssw-lang', lang: currentLang }, '*');
          }
        } catch {
          // ignore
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
    const dict = t();
    const saved = getSavedExternalUrls();
    settingsFields.innerHTML = '';

    (CONFIG.externalSystems || []).forEach((sys) => {
      const group = document.createElement('div');
      group.className = 'field-group';
      const val = saved[sys.id] || sys.url || '';
      group.innerHTML = `
        <label for="ext-url-${sys.id}">${sys.name}</label>
        <input type="url" id="ext-url-${sys.id}" value="${val}" placeholder="https://...">
        <div class="field-hint">${dict.settingsHint}</div>
      `;
      settingsFields.appendChild(group);
    });

    settingsModal.classList.remove('hidden');
  }

  function closeSettingsModal() {
    settingsModal.classList.add('hidden');
  }

  // Events
  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', () => {
      setLanguage(currentLang === 'th' ? 'en' : 'th', true);
    });
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      showToast(next === 'dark' ? t().themeDarkToast : t().themeLightToast);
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
    frameLoaderText.textContent = t().reloadingModule(modShortName(mod));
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
    showToast(t().settingsSaved);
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
    showToast(t().installedToast);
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
          showToast(t().installingToast);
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
  if (footerSupportBtn) footerContactBtn.addEventListener('click', () => openContactModal(true));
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
        showToast(t().emailCopied);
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
          <strong>${modName(mod)}</strong>
          <span>${modBadge(mod)}</span>
        </span>
      `;
      btn.addEventListener('click', () => navigateTo(mod.id));
      track.appendChild(btn);
    });
  }

  // =========================================================================
  // New Year 2570 / 2027 Celebratory Fireworks & Floating Golden Confetti
  // =========================================================================
  let launchCelebrationVolley = () => {};

  function initNewYearCelebration() {
    const canvas = document.getElementById('nyFireworksCanvas');
    if (!canvas) return;
    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const PALETTE = [
      '#fbbf24', // champagne gold
      '#f59e0b', // warm amber
      '#f43f5e', // festive rose
      '#10b981', // PSSW emerald
      '#38bdf8', // sky sparkle
      '#fde68a', // soft gold
      '#fb7185'  // coral pink
    ];

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    const sparks = [];
    const confetti = [];
    let wishIdx = 0;

    function createConfettiPiece(fromTop) {
      return {
        x: Math.random() * width,
        y: fromTop ? -12 - Math.random() * 60 : Math.random() * height,
        w: 5 + Math.random() * 5,
        h: 3 + Math.random() * 4,
        vx: (Math.random() - 0.5) * 0.55,
        vy: 0.45 + Math.random() * 0.85,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.08,
        wobble: Math.random() * Math.PI * 2,
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
        alpha: 0.55 + Math.random() * 0.35,
        isBurst: false
      };
    }

    const baseConfettiCount = width < 640 ? 14 : 24;
    for (let i = 0; i < baseConfettiCount; i++) {
      confetti.push(createConfettiPiece(false));
    }

    function spawnFireworkBurst(cx, cy, count, power) {
      const primary = PALETTE[Math.floor(Math.random() * PALETTE.length)];
      const secondary = PALETTE[Math.floor(Math.random() * PALETTE.length)];
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.16;
        const speed = (1.6 + Math.random() * power) * (0.72 + Math.random() * 0.45);
        sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          decay: 0.013 + Math.random() * 0.014,
          size: 1.8 + Math.random() * 2.4,
          color: i % 3 === 0 ? secondary : primary,
          trail: []
        });
      }
      // Subtle ring flash
      sparks.push({
        x: cx,
        y: cy,
        vx: 0,
        vy: 0,
        life: 0.75,
        decay: 0.045,
        size: 12,
        color: '#fef3c7',
        isFlash: true,
        trail: []
      });
    }

    function spawnConfettiPop(cx, cy, count) {
      for (let i = 0; i < count; i++) {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.9;
        const speed = 2.5 + Math.random() * 4.5;
        if (confetti.length < 95) {
          confetti.push({
            x: cx,
            y: cy,
            w: 6 + Math.random() * 5,
            h: 3.5 + Math.random() * 4,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            rot: Math.random() * Math.PI * 2,
            vrot: (Math.random() - 0.5) * 0.22,
            wobble: Math.random() * Math.PI * 2,
            color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
            alpha: 0.95,
            isBurst: true
          });
        }
      }
    }

    function spawnCursorSparkles(cx, cy) {
      if (sparks.length > 420) return;
      for (let i = 0; i < 3; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.5 + Math.random() * 1.9;
        sparks.push({
          x: cx + (Math.random() - 0.5) * 6,
          y: cy + (Math.random() - 0.5) * 6,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.35,
          life: 0.85,
          decay: 0.028 + Math.random() * 0.022,
          size: 1.5 + Math.random() * 1.9,
          color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
          trail: []
        });
      }
    }

    launchCelebrationVolley = () => {
      if (document.body.classList.contains('module-open')) return;
      const points = [
        [width * 0.18, height * 0.22],
        [width * 0.82, height * 0.21],
        [width * 0.5, height * 0.17],
        [width * 0.28, height * 0.3],
        [width * 0.72, height * 0.28]
      ];
      points.forEach(([x, y], idx) => {
        setTimeout(() => {
          spawnFireworkBurst(x, y, 36, 4.4);
          if (idx === 2) spawnConfettiPop(x, y + 20, 26);
        }, idx * 170);
      });
    };

    // Fireworks & glittering sparkle trail wherever the mouse / finger moves
    let lastMoveX = -999;
    let lastMoveY = -999;
    let lastMoveBurstTime = 0;
    let lastSparkleTime = 0;

    window.addEventListener('pointermove', (e) => {
      if (document.hidden || document.body.classList.contains('module-open')) return;
      const now = performance.now();
      const x = e.clientX;
      const y = e.clientY;
      const dist = Math.hypot(x - lastMoveX, y - lastMoveY);

      // Continuous glittering spark trail
      if (now - lastSparkleTime > 26 && dist > 6) {
        lastSparkleTime = now;
        spawnCursorSparkles(x, y);
      }

      // Pop a mini firework burst as the pointer glides across the page
      if (dist > 72 && now - lastMoveBurstTime > 150 && sparks.length < 380) {
        lastMoveX = x;
        lastMoveY = y;
        lastMoveBurstTime = now;
        spawnFireworkBurst(x, y, 16, 2.7);
      }
    }, { passive: true });

    // Bigger celebratory firework burst wherever the user clicks / taps
    window.addEventListener('pointerdown', (e) => {
      if (document.hidden || document.body.classList.contains('module-open')) return;
      if (sparks.length < 380) {
        spawnFireworkBurst(e.clientX, e.clientY, 26, 3.8);
        spawnConfettiPop(e.clientX, e.clientY, 10);
      }
    }, { passive: true });

    let lastAmbientBurst = performance.now();

    function tick(now) {
      requestAnimationFrame(tick);

      if (document.hidden || document.body.classList.contains('module-open')) {
        return;
      }

      ctx.clearRect(0, 0, width, height);

      // Periodic gentle ambient fireworks on left/right upper sky flanks
      if (now - lastAmbientBurst > 3800 && sparks.length < 320) {
        lastAmbientBurst = now;
        const onLeft = Math.random() < 0.5;
        const fx = onLeft
          ? width * (0.08 + Math.random() * 0.2)
          : width * (0.72 + Math.random() * 0.2);
        const fy = height * (0.14 + Math.random() * 0.2);
        spawnFireworkBurst(fx, fy, 24, 3.3);
      }

      // Draw & update confetti
      for (let i = confetti.length - 1; i >= 0; i--) {
        const c = confetti[i];
        c.wobble += 0.04;
        c.x += c.vx + Math.sin(c.wobble) * 0.35;
        c.y += c.vy;
        c.rot += c.vrot;

        if (c.isBurst) {
          c.vy += 0.085;
          c.vx *= 0.985;
          c.alpha -= 0.0065;
          if (c.alpha <= 0 || c.y > height + 24) {
            confetti.splice(i, 1);
            continue;
          }
        } else if (c.y > height + 16) {
          confetti[i] = createConfettiPiece(true);
          continue;
        }

        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rot);
        ctx.globalAlpha = c.alpha;
        ctx.fillStyle = c.color;
        ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
        ctx.restore();
      }

      // Draw & update firework sparks
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.life -= s.decay;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        if (s.isFlash) {
          ctx.save();
          ctx.globalAlpha = s.life * (isDark ? 0.55 : 0.38);
          const grad = ctx.createRadialGradient(s.x, s.y, 1, s.x, s.y, s.size * 4.5);
          grad.addColorStop(0, s.color);
          grad.addColorStop(1, 'rgba(251, 191, 36, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size * 4.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
          continue;
        }

        s.trail.push({ x: s.x, y: s.y });
        if (s.trail.length > 5) s.trail.shift();

        s.vx *= 0.968;
        s.vy = s.vy * 0.968 + 0.045;
        s.x += s.vx;
        s.y += s.vy;

        ctx.save();
        if (s.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(s.trail[0].x, s.trail[0].y);
          for (let j = 1; j < s.trail.length; j++) {
            ctx.lineTo(s.trail[j].x, s.trail[j].y);
          }
          ctx.strokeStyle = s.color;
          ctx.globalAlpha = Math.max(0, s.life * (isDark ? 0.65 : 0.52));
          ctx.lineWidth = s.size * 0.7;
          ctx.lineCap = 'round';
          ctx.stroke();
        }

        ctx.globalAlpha = Math.max(0, s.life * (isDark ? 0.95 : 0.85));
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * (0.45 + s.life * 0.55), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    requestAnimationFrame(tick);
  }

  function initSplash() {
    const splash = document.getElementById('splashScreen');
    if (!splash) {
      setTimeout(() => launchCelebrationVolley(false), 300);
      return;
    }

    let dismissed = false;
    function dismissSplash() {
      if (dismissed) return;
      dismissed = true;
      splash.classList.add('splash-hide');
      setTimeout(() => launchCelebrationVolley(false), 180);
      setTimeout(() => {
        splash.remove();
      }, 560);
    }

    splash.addEventListener('click', dismissSplash);
    setTimeout(dismissSplash, 2500);
  }

  // =========================================================================
  // Live Pharmacy News & Drug Shortage Bulletin Strip on Main Hub
  // =========================================================================
  let latestNewsPosts = [];

  function renderNewsBulletin() {
    const card = document.getElementById('newsAlertBanner');
    const pill = document.getElementById('newsBannerPill');
    const titleEl = document.getElementById('newsBannerTitle');
    const subEl = document.getElementById('newsBannerSub');
    const ctaEl = document.getElementById('newsBannerCta');
    if (!card || !pill || !titleEl || !subEl || !ctaEl) return;

    const isEn = currentLang === 'en';
    const shortages = latestNewsPosts.filter((p) => p.category === 'shortage');
    const lowStock = latestNewsPosts.filter((p) => p.category === 'low_stock');
    const urgent = shortages[0] || lowStock[0] || latestNewsPosts[0] || null;

    ctaEl.textContent = isEn ? 'View / Admin →' : 'ดูข่าว / Admin →';

    if (shortages.length > 0) {
      card.classList.add('has-shortage');
      pill.textContent = isEn
        ? `🚨 ${shortages.length} Drug Shortage${shortages.length > 1 ? 's' : ''}`
        : `🚨 ยาขาดคราว ${shortages.length} รายการ`;
      titleEl.textContent = urgent.title;
      subEl.textContent = urgent.alternativeDrug
        ? (isEn ? `Alternative: ${urgent.alternativeDrug}` : `ยาทางเลือก: ${urgent.alternativeDrug}`)
        : (lowStock.length > 0
          ? (isEn ? `Plus ${lowStock.length} low-stock alert(s) · Tap to view all` : `และยาใกล้หมดอีก ${lowStock.length} รายการ · แตะเพื่อดูทั้งหมด`)
          : (isEn ? 'Tap to view clinical details and alternatives' : 'แตะเพื่อดูรายละเอียดและแนวทางปฏิบัติ'));
    } else if (lowStock.length > 0) {
      card.classList.add('has-shortage');
      pill.textContent = isEn
        ? `⚠️ ${lowStock.length} Low Stock`
        : `⚠️ ยาใกล้หมด ${lowStock.length} รายการ`;
      titleEl.textContent = urgent.title;
      subEl.textContent = urgent.alternativeDrug
        ? (isEn ? `Alternative: ${urgent.alternativeDrug}` : `ยาทางเลือก: ${urgent.alternativeDrug}`)
        : (isEn ? 'Tap to view pharmacy inventory alerts' : 'แตะเพื่อดูรายละเอียดและเงื่อนไขการจ่ายยา');
    } else if (urgent) {
      card.classList.remove('has-shortage');
      pill.textContent = isEn ? '📢 Pharmacy News' : '📢 ข่าวสารล่าสุด';
      titleEl.textContent = urgent.title;
      subEl.textContent = isEn
        ? `${latestNewsPosts.length} announcement(s) · Tap to view or post as Admin`
        : `มีประกาศทั้งหมด ${latestNewsPosts.length} รายการ · แตะเพื่อดูข่าวหรือแจ้งยาขาดแคลน`;
    } else {
      card.classList.remove('has-shortage');
      pill.textContent = isEn ? '📢 News & Shortages' : '📢 ข่าวสาร & ยาขาดแคลน';
      titleEl.textContent = isEn
        ? 'Check Hospital Pharmacy Announcements & Drug Shortages'
        : 'ตรวจสอบประกาศกลุ่มงานเภสัชกรรมและรายการยาขาดแคลนล่าสุด';
      subEl.textContent = isEn
        ? 'Tap to open bulletin board or sign in as Admin to post updates'
        : 'คลิกเพื่อดูรายละเอียดทั้งหมด หรือเข้าสู่โหมด Admin เพื่ออัปเดตข่าว';
    }
  }

  async function refreshNewsBulletin() {
    try {
      const res = await fetch('/.netlify/functions/news', { cache: 'no-store' });
      const ct = res.headers.get('content-type') || '';
      if (res.ok && ct.includes('application/json')) {
        const data = await res.json();
        if (Array.isArray(data.posts)) {
          latestNewsPosts = data.posts;
          renderNewsBulletin();
          return;
        }
      }
    } catch {
      // fallback to local preview posts
    }
    try {
      const localRaw = localStorage.getItem('pssw_news_local_posts_v1');
      if (localRaw) {
        const parsed = JSON.parse(localRaw);
        if (Array.isArray(parsed)) latestNewsPosts = parsed;
      }
    } catch {
      // ignore
    }
    renderNewsBulletin();
  }

  function initNewsBulletin() {
    const card = document.getElementById('newsAlertBanner');
    if (card) {
      card.addEventListener('click', () => navigateTo('news-board'));
    }

    window.addEventListener('message', (e) => {
      if (e.data && e.data.type === 'pssw-news-updated' && Array.isArray(e.data.posts)) {
        latestNewsPosts = e.data.posts;
        renderNewsBulletin();
      }
    });

    refreshNewsBulletin();
  }

  // Init
  initLanguage();
  initTheme();
  initNewYearCelebration();
  initSplash();
  initNewsBulletin();
  renderDate();
  renderMarquee();
  renderSegmentedTabs();
  renderRecent();
  renderApps();
  renderExternalSystems();
  handleRoute();
})();
