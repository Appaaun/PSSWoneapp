/**
 * PSSW One App — Apple-Inspired Clinical Hub Configuration
 * โรงพยาบาลโพธิ์ศรีสุวรรณ
 */
window.PSSW_ONEAPP_CONFIG = {
  appName: 'PSSW One App',
  hospitalName: 'โรงพยาบาลโพธิ์ศรีสุวรรณ',
  hospitalNameEn: 'Pho Si Suwan Hospital',

  tabs: [
    { id: 'all', label: 'ทั้งหมด', labelEn: 'All' },
    { id: 'operations', label: 'งานประจำ & KPI', labelEn: 'Operations & KPI' },
    { id: 'clinical', label: 'คลินิก & คำนวณยา', labelEn: 'Clinical & Calculators' },
    { id: 'favorites', label: 'รายการโปรด', labelEn: 'Favorites' }
  ],

  modules: [
    {
      id: 'news-board',
      name: 'ข่าวสาร & แจ้งยาขาดแคลน',
      nameEn: 'News & Drug Shortages',
      shortName: 'ข่าวสาร/ยาขาด',
      shortNameEn: 'News & Shortages',
      category: 'operations',
      path: 'modules/news-board/index.html',
      badge: 'Live · Admin',
      badgeEn: 'Live · Admin',
      icon: 'megaphone',
      accent: 'rose',
      description: 'บอร์ดแจ้งรายการยาขาดคราว ยาใกล้หมด ยาทางเลือกทดแทน และประกาศ PTC พร้อมโหมด Admin อัปเดตเรียลไทม์',
      descriptionEn: 'Live hospital board for drug shortages, low-stock alerts, alternatives, and PTC news with Admin posting',
      keywords: ['ข่าว', 'ข่าวสาร', 'ประกาศ', 'ยาขาด', 'ยาขาดแคลน', 'ยาขาดคราว', 'ยาหมด', 'admin', 'ptc', 'news', 'shortage', 'bulletin']
    },
    {
      id: 'pharmacy-workload',
      name: 'ภาระงานเภสัชกรรายวัน',
      nameEn: 'Daily Pharmacy Workload',
      shortName: 'ภาระงาน',
      shortNameEn: 'Workload',
      category: 'operations',
      path: 'modules/pharmacy-workload/index.html',
      badge: 'Google Sheets',
      badgeEn: 'Google Sheets',
      icon: 'clipboard',
      accent: 'emerald',
      description: 'ลงภาระงาน OPD, IPD, คลังยา และมินิธัญญารักษ์ พร้อมสรุปรายวันและรายเดือน',
      descriptionEn: 'Log OPD, IPD, Drug Warehouse, and Mini-Thanyarak workloads with daily & monthly summaries',
      keywords: ['ภาระงาน', 'workload', 'opd', 'ipd', 'คลังยา', 'มินิธัญญารักษ์', 'sheets', 'pharmacy', 'daily']
    },
    {
      id: 'kpi-pct-2570',
      name: 'KPI PCT ปีงบ 2570',
      nameEn: 'PCT KPI Tracker FY 2027',
      shortName: 'KPI PCT',
      shortNameEn: 'PCT KPI',
      category: 'operations',
      path: 'modules/kpi-pct-2570/index.html',
      badge: 'Google Sheets',
      badgeEn: 'Google Sheets',
      icon: 'chart',
      accent: 'blue',
      description: 'บันทึกและติดตามตัวชี้วัดทีมนำทางคลินิก (PCT) พร้อมส่งออก Excel และแชร์ LINE',
      descriptionEn: 'Record and monitor Patient Care Team (PCT) clinical indicators with Excel export and LINE sharing',
      keywords: ['kpi', 'pct', '2570', '2027', 'ตัวชี้วัด', 'indicator', 'excel', 'line', 'sheets']
    },
    {
      id: 'drug-info-ai',
      name: 'Drug Info AI + Reference',
      nameEn: 'Drug Info AI + Reference',
      shortName: 'ถามยา AI + Ref',
      shortNameEn: 'Drug Info AI',
      category: 'clinical',
      path: 'modules/drug-info-ai/index.html',
      badge: 'AI + Ref',
      badgeEn: 'AI + Ref',
      icon: 'chatplus',
      accent: 'sapphire',
      description: 'แชตบอต AI ตอบคำถามเรื่องยา ขนาดยา ปฏิกิริยา และผลข้างเคียง พร้อมสืบค้นลิงก์อ้างอิงจริง',
      descriptionEn: 'AI clinical pharmacy chatbot for dosing, drug interactions, and adverse effects with verified references',
      keywords: ['ai', 'chatbot', 'ref', 'reference', 'ถามยา', 'เภสัชสนเทศ', 'drug info', 'interaction', 'dosing']
    },
    {
      id: 'pssw-injection-had',
      name: 'ยาฉีด & High Alert Drugs (HAD)',
      nameEn: 'Injectable & High Alert Drugs (HAD)',
      shortName: 'ยาฉีด / HAD',
      shortNameEn: 'Injectables / HAD',
      category: 'clinical',
      path: 'modules/pssw-injection-had/index.html',
      badge: 'Offline · 117 ยา',
      badgeEn: 'Offline · 117 Drugs',
      icon: 'syringe',
      accent: 'rose',
      description: 'ค้นหาแนวทางการบริหารยาฉีดและยาเสี่ยงสูง 117 รายการ พร้อมภาพเอกสารอ้างอิงต้นฉบับ',
      descriptionEn: 'Search administration guidelines for 117 injectable and High Alert Drugs with original reference scans',
      keywords: ['had', 'high alert', 'ยาฉีด', 'injection', 'injectable', 'ยาเสี่ยงสูง', 'บริหารยา', 'offline']
    },
    {
      id: 'iv-fluid-calc',
      name: 'IV Fluid Calculator',
      nameEn: 'IV Fluid Calculator',
      shortName: 'IV Fluid',
      shortNameEn: 'IV Fluid',
      category: 'clinical',
      path: 'modules/iv-fluid-calc/index.html',
      badge: 'Offline · บัญชียา 2568',
      badgeEn: 'Offline · Formulary 2025',
      icon: 'droplet',
      accent: 'sky',
      description: 'คำนวณสูตรผสม Alligation, Maintenance, Dehydration และ Na Correction ตามบัญชียา 2568',
      descriptionEn: 'Calculate Alligation, Maintenance, Dehydration, and Sodium Correction based on Hospital Formulary 2025',
      keywords: ['iv', 'fluid', 'alligation', 'maintenance', 'dehydration', 'sodium', 'na', 'น้ำเกลือ', 'สารน้ำ', 'offline']
    },
    {
      id: 'pssw-psychi',
      name: 'Clinical Pharmacy จิตเวช',
      nameEn: 'Psychiatric Clinical Pharmacy',
      shortName: 'จิตเวชคลินิก',
      shortNameEn: 'Psychiatry',
      category: 'clinical',
      path: 'modules/pssw-psychi/index.html',
      badge: 'AI + Sheets',
      badgeEn: 'AI + Sheets',
      icon: 'brain',
      accent: 'indigo',
      description: 'ผู้ช่วยวิเคราะห์เคสจิตเวช ตรวจสอบปฏิกิริยาระหว่างยาและบันทึกติดตามอาการ',
      descriptionEn: 'AI assistant for psychiatric case analysis, drug interaction screening, and clinical follow-up logs',
      keywords: ['จิตเวช', 'psychi', 'psychiatric', 'psychiatry', 'clinical', 'ai', 'คลินิก', 'adr']
    },
    {
      id: 'peddy',
      name: 'คำนวณขนาดยาเด็ก (Peddy)',
      nameEn: 'Pediatric Dose Calculator (Peddy)',
      shortName: 'ยาเด็ก Peddy',
      shortNameEn: 'Peddy Dosing',
      category: 'clinical',
      path: 'modules/peddy/index.html',
      badge: 'Firestore',
      badgeEn: 'Firestore',
      icon: 'pediatric',
      accent: 'orange',
      description: 'คำนวณขนาดยาสำหรับผู้ป่วยเด็กตามน้ำหนักตัว พร้อมฐานข้อมูลยาบน Firestore',
      descriptionEn: 'Weight-based pediatric drug dosage calculator powered by a cloud Firestore medication database',
      keywords: ['เด็ก', 'peddy', 'pediatric', 'dose', 'dosage', 'ขนาดยา', 'น้ำหนัก', 'firestore']
    },
    {
      id: 'phenytoin-tdm',
      name: 'Phenytoin TDM Calculator',
      nameEn: 'Phenytoin TDM Calculator',
      shortName: 'Phenytoin TDM',
      shortNameEn: 'Phenytoin TDM',
      category: 'clinical',
      path: 'modules/phenytoin-tdm/index.html',
      badge: 'Offline',
      badgeEn: 'Offline',
      icon: 'flask',
      accent: 'teal',
      description: 'คำนวณระดับยา Phenytoin แก้ไขตาม Albumin/CrCl และปรับขนาดยาทางคลินิก',
      descriptionEn: 'Calculate albumin/CrCl-adjusted Phenytoin levels and clinical dosage adjustments',
      keywords: ['phenytoin', 'tdm', 'ระดับยา', 'albumin', 'กันชัก', 'anticonvulsant', 'offline']
    },
    {
      id: 'valproate-tdm',
      name: 'Sodium Valproate TDM',
      nameEn: 'Sodium Valproate TDM',
      shortName: 'Valproate TDM',
      shortNameEn: 'Valproate TDM',
      category: 'clinical',
      path: 'modules/valproate-tdm/index.html',
      badge: 'Offline',
      badgeEn: 'Offline',
      icon: 'activity',
      accent: 'mint',
      description: 'คำนวณคาดการณ์ระดับยา Sodium Valproate และการปรับขนาดยาตามเภสัชจลนศาสตร์',
      descriptionEn: 'Predict Sodium Valproate serum concentrations and pharmacokinetic dose adjustments',
      keywords: ['valproate', 'vpa', 'sodium', 'tdm', 'ระดับยา', 'กันชัก', 'pharmacokinetic', 'offline']
    },
    {
      id: 'rx-rush',
      name: 'PSSW Rx Rush 🎮 วิ่งเก็บยาคลายเครียด!',
      nameEn: 'PSSW Rx Rush 🎮 Fun Pharmacy Runner!',
      shortName: 'เกมเก็บยา 3D',
      shortNameEn: 'Rx Rush 3D',
      category: 'clinical',
      path: 'modules/rx-rush/index.html',
      badge: '🎉 เล่นง่าย · หัวใจ 3 ดวง',
      badgeEn: '🎉 Easy Mode · 3 Hearts',
      icon: 'gamepad',
      accent: 'sunset',
      description: 'ชวน Aun, Wang & Koong วิ่งเก็บยาชิลล์ๆ พักสมองคลายเครียด มีหัวใจ 3 ดวง เล่นเพลินบนมือถือ ✨',
      descriptionEn: 'Run & collect pills with Aun, Wang & Koong! Easy chill mode with 3 hearts — fun stress-relief on mobile ✨',
      keywords: ['game', 'เกม', 'เก็บยา', 'วิ่ง', 'rx rush', 'subway', 'runner', 'พักสมอง', 'aun', 'wang', 'koong', 'fun', 'offline']
    }
  ],

  externalSystems: [
    {
      id: 'kpi-phosri',
      name: 'KPIPHosri',
      subtitle: 'ระบบ KPI เต็มรูปแบบ (Next.js + PostgreSQL)',
      subtitleEn: 'Full KPI Platform (Next.js + PostgreSQL)',
      repoUrl: 'https://github.com/Appaaun/KPIPHosri',
      url: ''
    },
    {
      id: 'drug-inventory-ssk',
      name: 'Drug Inventory SSK',
      subtitle: 'ระบบคลังยา (Next.js + PostgreSQL)',
      subtitleEn: 'Drug Inventory System (Next.js + PostgreSQL)',
      repoUrl: 'https://github.com/Appaaun/drug-inventory-ssk',
      url: ''
    }
  ]
};
