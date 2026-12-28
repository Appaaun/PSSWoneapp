/**
 * PSSW One App — Editorial Gallery Module Configuration
 * โรงพยาบาลโพธิ์ศรีสุวรรณ
 */
window.PSSW_ONEAPP_CONFIG = {
  appName: 'PSSW ONE APP',
  hospitalName: 'โรงพยาบาลโพธิ์ศรีสุวรรณ',

  types: [
    { id: 'sheets', label: 'Google Sheets' },
    { id: 'ai', label: 'AI Assistant' },
    { id: 'firestore', label: 'Firestore' },
    { id: 'offline', label: 'Offline Calculator' }
  ],

  topics: [
    { id: 'all', label: 'ทั้งหมด (All Tools)' },
    { id: 'operations', label: 'งานประจำ & ภาระงาน' },
    { id: 'kpi', label: 'ตัวชี้วัด KPI PCT' },
    { id: 'psychiatry', label: 'จิตเวชคลินิก' },
    { id: 'pediatrics', label: 'ขนาดยาเด็ก (Peddy)' },
    { id: 'tdm', label: 'ติดตามระดับยา (TDM)' }
  ],

  modules: [
    {
      id: 'pharmacy-workload',
      name: 'ภาระงานเภสัชกรรายวัน',
      shortName: 'ภาระงานเภสัชกร',
      topic: 'operations',
      type: 'sheets',
      path: 'modules/pharmacy-workload/index.html',
      badge: 'Google Sheets',
      theme: 'emerald',
      previewHeader: 'PHARMACY WORKLOAD · PSSW',
      previewTitle: 'ระบบบันทึกภาระงานเภสัชกรรายวัน',
      previewSubtitle: 'OPD · IPD · คลังยา · มินิธัญญารักษ์ · สรุปประจำเดือน',
      previewMetrics: ['OPD / IPD', 'คลังยา', 'ส่งออก CSV'],
      description: 'ลงภาระงานประจำวันของเภสัชกรทุกจุดบริการ พร้อมรายงานรายวันและสรุปยอดประจำเดือนอัตโนมัติ',
      keywords: ['ภาระงาน', 'workload', 'opd', 'ipd', 'คลังยา', 'มินิธัญญารักษ์']
    },
    {
      id: 'kpi-pct-2570',
      name: 'KPI PCT ปีงบ 2570',
      shortName: 'KPI PCT 2570',
      topic: 'kpi',
      type: 'sheets',
      path: 'modules/kpi-pct-2570/index.html',
      badge: 'Google Sheets',
      theme: 'slate',
      previewHeader: 'KPI PCT · FISCAL YEAR 2570',
      previewTitle: 'ติดตามตัวชี้วัดทีมนำทางคลินิก (PCT)',
      previewSubtitle: 'บันทึกผลรายเดือน · ส่งออก Excel · แชร์สรุปเข้า LINE',
      previewMetrics: ['รายเดือน', 'Excel (.xlsx)', 'LINE Share'],
      description: 'บันทึกและติดตามตัวชี้วัดทีมนำทางคลินิก (PCT) ปีงบประมาณ 2570 พร้อมส่งออกไฟล์และแชร์รายงาน',
      keywords: ['kpi', 'pct', '2570', 'ตัวชี้วัด', 'excel', 'line']
    },
    {
      id: 'pssw-psychi',
      name: 'Clinical Pharmacy จิตเวช',
      shortName: 'จิตเวชคลินิก',
      topic: 'psychiatry',
      type: 'ai',
      path: 'modules/pssw-psychi/index.html',
      badge: 'AI + Sheets',
      theme: 'obsidian',
      previewHeader: 'CLINICAL PHARMACY · PSYCHIATRY',
      previewTitle: 'ผู้ช่วยเภสัชกรคลินิกจิตเวช (AI)',
      previewSubtitle: 'วิเคราะห์อาการไม่พึงประสงค์ · ปฏิกิริยาระหว่างยา · บันทึกเคส',
      previewMetrics: ['AI วิเคราะห์เคส', 'ADR / DI', 'Google Sheets'],
      description: 'ผู้ช่วยวิเคราะห์เคสผู้ป่วยจิตเวช ตรวจสอบปฏิกิริยาระหว่างยาและบันทึกข้อมูลติดตามอาการ',
      keywords: ['จิตเวช', 'psychi', 'clinical', 'ai', 'คลินิก']
    },
    {
      id: 'peddy',
      name: 'คำนวณขนาดยาเด็ก (Peddy)',
      shortName: 'ขนาดยาเด็ก',
      topic: 'pediatrics',
      type: 'firestore',
      path: 'modules/peddy/index.html',
      badge: 'Firestore',
      theme: 'warm',
      previewHeader: 'PEDIATRIC DOSING · PEDDY',
      previewTitle: 'โปรแกรมคำนวณขนาดยาผู้ป่วยเด็ก',
      previewSubtitle: 'คำนวณตามน้ำหนักตัว (mg/kg/day) · ฐานข้อมูลยา Firestore',
      previewMetrics: ['mg/kg/day', 'ยาน้ำ / ยาเม็ด', 'Firestore DB'],
      description: 'คำนวณขนาดยาสำหรับผู้ป่วยเด็กอย่างแม่นยำตามน้ำหนักตัว เชื่อมต่อฐานข้อมูลยาแบบเรียลไทม์',
      keywords: ['เด็ก', 'peddy', 'pediatric', 'dose', 'ขนาดยา', 'น้ำหนัก']
    },
    {
      id: 'phenytoin-tdm',
      name: 'Phenytoin TDM Calculator',
      shortName: 'Phenytoin TDM',
      topic: 'tdm',
      type: 'offline',
      path: 'modules/phenytoin-tdm/index.html',
      badge: 'Offline',
      theme: 'indigo',
      previewHeader: 'THERAPEUTIC DRUG MONITORING',
      previewTitle: 'Phenytoin TDM Calculator',
      previewSubtitle: 'Corrected Phenytoin · Albumin / CrCl · ปรับขนาดยา',
      previewMetrics: ['Start / Adjust', 'Corrected Level', 'Offline Ready'],
      description: 'คำนวณระดับยา Phenytoin แก้ไขตามค่า Albumin/CrCl และประเมินการปรับขนาดยาทางคลินิก',
      keywords: ['phenytoin', 'tdm', 'ระดับยา', 'albumin', 'กันชัก']
    },
    {
      id: 'valproate-tdm',
      name: 'Sodium Valproate TDM',
      shortName: 'Valproate TDM',
      topic: 'tdm',
      type: 'offline',
      path: 'modules/valproate-tdm/index.html',
      badge: 'Offline',
      theme: 'sage',
      previewHeader: 'PHARMACOKINETIC PREDICTION',
      previewTitle: 'Sodium Valproate TDM',
      previewSubtitle: 'คาดการณ์ระดับยาในเลือด · ปรับขนาดยาตามน้ำหนักและขนาดยา',
      previewMetrics: ['ระดับยาคาดการณ์', 'ปรับขนาดยา', 'Offline Ready'],
      description: 'คำนวณคาดการณ์ระดับยา Sodium Valproate และการปรับขนาดยาตามหลักเภสัชจลนศาสตร์',
      keywords: ['valproate', 'vpa', 'sodium', 'tdm', 'ระดับยา', 'กันชัก']
    }
  ],

  externalSystems: [
    {
      id: 'kpi-phosri',
      name: 'KPIPHosri (ระบบ KPI เต็มรูปแบบ)',
      description: 'Next.js + PostgreSQL',
      repoUrl: 'https://github.com/Appaaun/KPIPHosri',
      url: ''
    },
    {
      id: 'drug-inventory-ssk',
      name: 'Drug Inventory SSK (ระบบคลังยา)',
      description: 'Next.js + PostgreSQL',
      repoUrl: 'https://github.com/Appaaun/drug-inventory-ssk',
      url: ''
    }
  ]
};
