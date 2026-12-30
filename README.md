# PSSW One App — โรงพยาบาลโพธิ์ศรีสุวรรณ

ศูนย์รวมเว็บแอปและเครื่องมือกลุ่มงานเภสัชกรรมและตัวชี้วัด **โรงพยาบาลโพธิ์ศรีสุวรรณ** ไว้ในหน้าเดียว (Unified Web Portal) รองรับทั้งเดสก์ท็อป แท็บเล็ต และมือถือ โดยสามารถสลับใช้งานระหว่างโมดูลได้ทันทีโดยไม่เสียข้อมูลที่กำลังกรอกค้างไว้

## โมดูลที่รวมอยู่ในระบบ (8 โมดูล)

| กลุ่ม | โมดูล | โฟลเดอร์ | แหล่งที่มาเดิม | Backend / การทำงาน |
|---|---|---|---|---|
| งานประจำ & ตัวชี้วัด | ภาระงานเภสัชกรรายวัน | `modules/pharmacy-workload/` | `Appaaun/pharmacy-workload` | Google Sheets (Apps Script) |
| งานประจำ & ตัวชี้วัด | KPI PCT ปีงบ 2570 | `modules/kpi-pct-2570/` | `Appaaun/kpi-pct-2570` | Google Sheets (Apps Script) |
| คลินิกเภสัชกรรม & คำนวณยา | Drug Info AI + Reference | `modules/drug-info-ai/` | Built-in (`drug-chat.js`) | Gemini API + Google Search Grounding |
| คลินิกเภสัชกรรม & คำนวณยา | ยาฉีด & High Alert Drugs (HAD) | `modules/pssw-injection-had/` | `Appaaun/pssw-injection-had` | Offline (117 รายการยา + ภาพเอกสาร) |
| คลินิกเภสัชกรรม & คำนวณยา | Clinical Pharmacy จิตเวช | `modules/pssw-psychi/` | `Appaaun/pssw-psychi-v2` | Netlify Functions + Google Sheets |
| คลินิกเภสัชกรรม & คำนวณยา | คำนวณขนาดยาเด็ก (Peddy) | `modules/peddy/` | `Appaaun/Peddy` | Firebase Firestore |
| คลินิกเภสัชกรรม & คำนวณยา | Phenytoin TDM Calculator | `modules/phenytoin-tdm/` | `Appaaun/PhenytoinTDMAPPA` | Offline (Client-side) |
| คลินิกเภสัชกรรม & คำนวณยา | Sodium Valproate TDM | `modules/valproate-tdm/` | `Appaaun/VPAfinal` | Offline (Client-side) |

> สำหรับระบบที่มี Backend/PostgreSQL แยก (`KPIPHosri` และ `drug-inventory-ssk`) สามารถกดปุ่ม **กำหนด URL** ในหน้าหลักหรือเมนูด้านล่างซ้ายเพื่อผูกทางลัดได้ทันที

## การ Deploy ใช้งานจริง

### 1. Netlify (แนะนำ — รองรับครบทุกโมดูลรวม AI)
- โปรเจกต์นี้มี `netlify.toml` พร้อมฟังก์ชัน `netlify/functions/analyze.js` (Anthropic) และ `netlify/functions/drug-chat.js` (Gemini + Google Search Grounding)
- เชื่อมต่อ repository นี้กับ Netlify และตั้งค่า Environment Variables:
  - `ANTHROPIC_API_KEY` สำหรับโมดูล **Clinical Pharmacy จิตเวช**
  - `GEMINI_API_KEY` สำหรับโมดูล **Drug Info AI + Reference**

### 2. GitHub Pages (ฟรี สำหรับโมดูล Static)
1. ไปที่ **Settings → Pages** ของ repository นี้
2. เลือก Source: **Deploy from a branch** → Branch `main` / โฟลเดอร์ `/ (root)`
3. เปิดใช้งานได้ที่ `https://appaaun.github.io/PSSWoneapp/`

## การแก้ไขการตั้งค่า
- **เพิ่ม/แก้ไขโมดูลหรือ URL ระบบภายนอก**: แก้ที่ `config.js`
- **API URL ของภาระงานเภสัชกร**: แก้ที่ `modules/pharmacy-workload/config.js`
- **API URL ของ KPI PCT 2570**: แก้ที่ `modules/kpi-pct-2570/config.js`
