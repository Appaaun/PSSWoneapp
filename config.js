/**
 * PSSW One App — Apple-Inspired Clinical Hub Configuration
 * โรงพยาบาลโพธิ์ศรีสุวรรณ
 */
window.PSSW_ONEAPP_CONFIG = {
  appName: 'PSSW One App',
  hospitalName: 'โรงพยาบาลโพธิ์ศรีสุวรรณ',

  tabs: [
    { id: 'all', label: 'ทั้งหมด' },
    { id: 'operations', label: 'งานประจำ & KPI' },
    { id: 'clinical', label: 'คลินิก & คำนวณยา' },
    { id: 'favorites', label: 'รายการโปรด' }
  ],

  modules: [
    {
      id: 'pharmacy-workload',
      name: 'ภาระงานเภสัชกรรายวัน',
      shortName: 'ภาระงาน',
      category: 'operations',
      path: 'modules/pharmacy-workload/index.html',
      badge: 'Google Sheets',
      icon: 'clipboard',
      accent: 'emerald',
      description: 'ลงภาระงาน OPD, IPD, คลังยา และมินิธัญญารักษ์ พร้อมสรุปรายวันและรายเดือน',
      keywords: ['ภาระงาน', 'workload', 'opd', 'ipd', 'คลังยา', 'มินิธัญญารักษ์', 'sheets']
    },
    {
      id: 'kpi-pct-2570',
      name: 'KPI PCT ปีงบ 2570',
      shortName: 'KPI PCT',
      category: 'operations',
      path: 'modules/kpi-pct-2570/index.html',
      badge: 'Google Sheets',
      icon: 'chart',
      accent: 'blue',
      description: 'บันทึกและติดตามตัวชี้วัดทีมนำทางคลินิก (PCT) พร้อมส่งออก Excel และแชร์ LINE',
      keywords: ['kpi', 'pct', '2570', 'ตัวชี้วัด', 'excel', 'line', 'sheets']
    },
    {
      id: 'drug-info-ai',
      name: 'Drug Info AI + Reference',
      shortName: 'ถามยา AI + Ref',
      category: 'clinical',
      path: 'modules/drug-info-ai/index.html',
      badge: 'AI + Ref',
      icon: 'chatplus',
      accent: 'sapphire',
      description: 'แชตบอต AI ตอบคำถามเรื่องยา ขนาดยา ปฏิกิริยา และผลข้างเคียง พร้อมสืบค้นลิงก์อ้างอิงจริง',
      keywords: ['ai', 'chatbot', 'ref', 'reference', 'ถามยา', 'เภสัชสนเทศ', 'drug info', 'interaction']
    },
    {
      id: 'pssw-injection-had',
      name: 'ยาฉีด & High Alert Drugs (HAD)',
      shortName: 'ยาฉีด / HAD',
      category: 'clinical',
      path: 'modules/pssw-injection-had/index.html',
      badge: 'Offline · 117 ยา',
      icon: 'syringe',
      accent: 'rose',
      description: 'ค้นหาแนวทางการบริหารยาฉีดและยาเสี่ยงสูง 117 รายการ พร้อมภาพเอกสารอ้างอิงต้นฉบับ',
      keywords: ['had', 'high alert', 'ยาฉีด', 'injection', 'ยาเสี่ยงสูง', 'บริหารยา', 'offline']
    },
    {
      id: 'iv-fluid-calc',
      name: 'IV Fluid Calculator',
      shortName: 'IV Fluid',
      category: 'clinical',
      path: 'modules/iv-fluid-calc/index.html',
      badge: 'Offline · บัญชียา 2568',
      icon: 'droplet',
      accent: 'sky',
      description: 'คำนวณสูตรผสม Alligation, Maintenance, Dehydration และ Na Correction ตามบัญชียา 2568',
      keywords: ['iv', 'fluid', 'alligation', 'maintenance', 'dehydration', 'sodium', 'na', 'น้ำเกลือ', 'สารน้ำ', 'offline']
    },
    {
      id: 'pssw-psychi',
      name: 'Clinical Pharmacy จิตเวช',
      shortName: 'จิตเวชคลินิก',
      category: 'clinical',
      path: 'modules/pssw-psychi/index.html',
      badge: 'AI + Sheets',
      icon: 'brain',
      accent: 'indigo',
      description: 'ผู้ช่วยวิเคราะห์เคสจิตเวช ตรวจสอบปฏิกิริยาระหว่างยาและบันทึกติดตามอาการ',
      keywords: ['จิตเวช', 'psychi', 'clinical', 'ai', 'คลินิก', 'adr']
    },
    {
      id: 'peddy',
      name: 'คำนวณขนาดยาเด็ก (Peddy)',
      shortName: 'ยาเด็ก Peddy',
      category: 'clinical',
      path: 'modules/peddy/index.html',
      badge: 'Firestore',
      icon: 'pediatric',
      accent: 'orange',
      description: 'คำนวณขนาดยาสำหรับผู้ป่วยเด็กตามน้ำหนักตัว พร้อมฐานข้อมูลยาบน Firestore',
      keywords: ['เด็ก', 'peddy', 'pediatric', 'dose', 'ขนาดยา', 'น้ำหนัก', 'firestore']
    },
    {
      id: 'phenytoin-tdm',
      name: 'Phenytoin TDM Calculator',
      shortName: 'Phenytoin TDM',
      category: 'clinical',
      path: 'modules/phenytoin-tdm/index.html',
      badge: 'Offline',
      icon: 'flask',
      accent: 'teal',
      description: 'คำนวณระดับยา Phenytoin แก้ไขตาม Albumin/CrCl และปรับขนาดยาทางคลินิก',
      keywords: ['phenytoin', 'tdm', 'ระดับยา', 'albumin', 'กันชัก', 'offline']
    },
    {
      id: 'valproate-tdm',
      name: 'Sodium Valproate TDM',
      shortName: 'Valproate TDM',
      category: 'clinical',
      path: 'modules/valproate-tdm/index.html',
      badge: 'Offline',
      icon: 'activity',
      accent: 'mint',
      description: 'คำนวณคาดการณ์ระดับยา Sodium Valproate และการปรับขนาดยาตามเภสัชจลนศาสตร์',
      keywords: ['valproate', 'vpa', 'sodium', 'tdm', 'ระดับยา', 'กันชัก', 'offline']
    },
    {
      id: 'rx-rush',
      name: 'PSSW Rx Rush (เกมวิ่งเก็บยา 3D)',
      shortName: 'เกมเก็บยา 3D',
      category: 'clinical',
      path: 'modules/rx-rush/index.html',
      badge: 'Mini Game · Offline',
      icon: 'gamepad',
      accent: 'sunset',
      description: 'เกมวิ่งเก็บยา 3 เลนสไตล์ Subway Surfers หลบสิ่งกีดขวาง สะสมเหรียญ Rx เล่นเพลินบนมือถือ',
      keywords: ['game', 'เกม', 'เก็บยา', 'วิ่ง', 'rx rush', 'subway', 'พักสมอง', 'offline']
    }
  ],

  externalSystems: [
    {
      id: 'kpi-phosri',
      name: 'KPIPHosri',
      subtitle: 'ระบบ KPI เต็มรูปแบบ (Next.js + PostgreSQL)',
      repoUrl: 'https://github.com/Appaaun/KPIPHosri',
      url: ''
    },
    {
      id: 'drug-inventory-ssk',
      name: 'Drug Inventory SSK',
      subtitle: 'ระบบคลังยา (Next.js + PostgreSQL)',
      repoUrl: 'https://github.com/Appaaun/drug-inventory-ssk',
      url: ''
    }
  ]
};
