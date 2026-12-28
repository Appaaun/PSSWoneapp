/**
 * PSSW One App — Central Module Configuration
 * โรงพยาบาลโพธิ์ศรีสุวรรณ
 */
window.PSSW_ONEAPP_CONFIG = {
  appName: 'PSSW One App',
  hospitalName: 'โรงพยาบาลโพธิ์ศรีสุวรรณ',
  subtitle: 'ศูนย์รวมเครื่องมือเภสัชกรรมและตัวชี้วัด',

  categories: [
    {
      id: 'operations',
      label: 'งานประจำ & ตัวชี้วัด',
      description: 'บันทึกภาระงานประจำวันและติดตามตัวชี้วัดองค์กร'
    },
    {
      id: 'clinical',
      label: 'คลินิกเภสัชกรรม & คำนวณยา',
      description: 'เครื่องมือช่วยตัดสินใจทางคลินิก คำนวณขนาดยาเด็ก และ TDM'
    }
  ],

  modules: [
    {
      id: 'pharmacy-workload',
      name: 'ภาระงานเภสัชกรรายวัน',
      shortName: 'ภาระงานเภสัชกร',
      category: 'operations',
      path: 'modules/pharmacy-workload/index.html',
      badge: 'Google Sheets',
      icon: 'clipboard',
      description: 'ลงภาระงานประจำวันของเภสัชกร OPD, IPD, คลังยา และมินิธัญญารักษ์ พร้อมสรุปรายวันและรายเดือน',
      keywords: ['ภาระงาน', 'workload', 'opd', 'ipd', 'คลังยา', 'มินิธัญญารักษ์', 'รายงาน']
    },
    {
      id: 'kpi-pct-2570',
      name: 'KPI PCT ปีงบ 2570',
      shortName: 'KPI PCT 2570',
      category: 'operations',
      path: 'modules/kpi-pct-2570/index.html',
      badge: 'Google Sheets',
      icon: 'chart',
      description: 'บันทึกและติดตามตัวชี้วัดทีมนำทางคลินิก (PCT) ปีงบประมาณ 2570 พร้อมส่งออก Excel และแชร์ LINE',
      keywords: ['kpi', 'pct', '2570', 'ตัวชี้วัด', 'excel', 'line']
    },
    {
      id: 'pssw-psychi',
      name: 'Clinical Pharmacy จิตเวช',
      shortName: 'จิตเวชคลินิก',
      category: 'clinical',
      path: 'modules/pssw-psychi/index.html',
      badge: 'AI + Sheets',
      icon: 'brain',
      description: 'ผู้ช่วยเภสัชกรคลินิกจิตเวช วิเคราะห์อาการไม่พึงประสงค์ ปฏิกิริยาระหว่างยา และบันทึกข้อมูล',
      keywords: ['จิตเวช', 'psychi', 'clinical', 'ai', 'คลินิก']
    },
    {
      id: 'peddy',
      name: 'คำนวณขนาดยาเด็ก (Peddy)',
      shortName: 'ขนาดยาเด็ก',
      category: 'clinical',
      path: 'modules/peddy/index.html',
      badge: 'Firestore',
      icon: 'pediatric',
      description: 'โปรแกรมคำนวณขนาดยาสำหรับผู้ป่วยเด็กตามน้ำหนักตัว พร้อมฐานข้อมูลยาบน Firestore',
      keywords: ['เด็ก', 'peddy', 'pediatric', 'dose', 'ขนาดยา', 'น้ำหนัก']
    },
    {
      id: 'phenytoin-tdm',
      name: 'Phenytoin TDM Calculator',
      shortName: 'Phenytoin TDM',
      category: 'clinical',
      path: 'modules/phenytoin-tdm/index.html',
      badge: 'Offline',
      icon: 'flask',
      description: 'คำนวณระดับยา Phenytoin แก้ไขตาม Albumin/CrCl และปรับขนาดยาทางคลินิก (TDM)',
      keywords: ['phenytoin', 'tdm', 'ระดับยา', 'albumin', 'กันชัก']
    },
    {
      id: 'valproate-tdm',
      name: 'Sodium Valproate TDM',
      shortName: 'Valproate TDM',
      category: 'clinical',
      path: 'modules/valproate-tdm/index.html',
      badge: 'Offline',
      icon: 'activity',
      description: 'คำนวณคาดการณ์ระดับยา Sodium Valproate และการปรับขนาดยาตามเภสัชจลนศาสตร์',
      keywords: ['valproate', 'vpa', 'sodium', 'tdm', 'ระดับยา', 'กันชัก']
    }
  ],

  /**
   * ระบบใหญ่ที่มี Backend/Database แยก (สามารถใส่ URL จริงเมื่อ Deploy แล้วได้)
   */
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
