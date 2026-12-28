(()=>{
/* ---------- content: breathing patterns, sounds, routines ---------- */

/* One phase of a breath. s = counts, to = how full the lungs are at the end (0 empty, 1 full),
   h = hint, side = nostril, q = part of a quick run that is counted instead of timed. */
const I = (s, o) => ({ k: 'in', s, to: 1, ...o }),
  H = (s, o) => ({ k: 'hold', s, ...o }),
  O = (s, o) => ({ k: 'out', s, to: 0, ...o }),
  E = (s, o) => ({ k: 'rest', s, ...o });
const times = (n, f) => Array.from({ length: n }, (_, i) => f(i)).flat();
const PHASE = { in: 'หายใจเข้า', hold: 'กลั้นไว้', out: 'หายใจออก', rest: 'พักลม', sip: 'สูดเพิ่ม' };
const LEVEL = ['', 'ยังไม่พอ', 'จำกัด', 'พอสมควร', 'แข็งแรง'];

const R = {
  lab: ['Laborde 2022: รวม 223 งานเรื่องหายใจช้ากับ HRV', 'https://doi.org/10.1016/j.neubiorev.2022.104711'],
  six: ['ทดลอง 84 คน 2025: 6 ครั้ง/นาที เทียบ Box และ 4-7-8', 'https://pubmed.ncbi.nlm.nih.gov/39864026/'],
  bp: ['เมตาอะนาไลซิส 15 งาน: ฝึกหายใจกับความดัน', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10765252/'],
  s478: ['Vierra 2022: 4-7-8 ในผู้ใหญ่ 43 คน', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9277512/'],
  weil: [
    'วิธีทำ 4-7-8 จาก Dr. Weil',
    'https://www.drweil.com/health-wellness/body-mind-spirit/stress-anxiety/three-breathing-exercises-and-techniques/',
  ],
  sigh: ['Balban 2023 (Stanford): ทดลองสุ่ม 111 คน', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9873947/'],
  water: [
    'Waterloo 2024: งานที่ทำผลด้านอารมณ์ซ้ำไม่ได้',
    'https://uwaterloo.ca/psychology-discovery-conference/sites/default/files/uploads/documents/boucher_pdc_2024.pdf',
  ],
  reso: ['จังหวะหายใจที่พอดีของแต่ละคน 4.5–6.5 ครั้ง/นาที', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7578229/'],
  coh: ['RCT 400 คน 2023: Coherent กับสุขภาพจิต', 'https://www.nature.com/articles/s41598-023-49279-8'],
  dia: ['Ma 2017: หายใจด้วยท้อง 8 สัปดาห์', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5455070/'],
  nadi: [
    'เมตาอะนาไลซิส 2024: หายใจสลับรูจมูก',
    'https://karger.com/cmr/article-abstract/31/5/449/910373/Effectiveness-of-Alternative-Nostril-Breathing-on',
  ],
  but: [
    'รัฐบาลออสเตรเลีย 2024: ทบทวนหลักฐาน Buteyko',
    'https://www.health.gov.au/sites/default/files/2025-03/natural-therapies-review-2024-buteyko-evidence-evaluation.pdf',
  ],
  qi: [
    'ทบทวนงานวิจัยไทชิ ชี่กง และ HRV',
    'https://karger.com/cmr/article/33/1/42/941856/Effect-of-Tai-Chi-and-Qigong-on-Heart-Rate',
  ],
  ujj: ['Mason 2013: Ujjayi กับการหายใจช้า 17 คน', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3655580/'],
  kap: ['Kapalabhati กับ HRV ผู้ชาย 38 คน', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3088536/'],
  tum: ['Tummo กับอุณหภูมิแกนกลางร่างกาย', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3612090/'],
  vaj: ['การฝึกสายวัชรยานกับระบบประสาทตื่นตัว', 'https://pubmed.ncbi.nlm.nih.gov/25051268/'],
  hv: ['ทบทวนงานวิจัยการหายใจแรงเร็ว 2023', 'https://doi.org/10.1016/j.neubiorev.2023.105453'],
  wim: ['ข้อควรระวังจาก Wim Hof Method', 'https://www.wimhofmethod.com/safety-warnings'],
  yn: ['เมตาอะนาไลซิส Yoga Nidra 2025', 'https://pubmed.ncbi.nlm.nih.gov/40840566/'],
  yl: ['Yoga Nidra ในห้องแล็บ 18 คน', 'https://pubmed.ncbi.nlm.nih.gov/36731199/'],
  med: ['Goyal 2014 (JAMA): 47 การทดลอง 3,515 คน', 'https://pubmed.ncbi.nlm.nih.gov/24395196/'],
  nat: ['เสียงธรรมชาติกับความเครียด 2021', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8040792/'],
  bin: ['Binaural beats กับคลื่นสมอง: ทบทวน 14 งาน', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10198548/'],
  bin2: ['Binaural beats: เมตาอะนาไลซิส 2019', 'https://pubmed.ncbi.nlm.nih.gov/30073406/'],
  bowl: ['ทบทวนงานวิจัยขันทิเบต 2020', 'https://pubmed.ncbi.nlm.nih.gov/32507429/'],
  pink: [
    'Penn Medicine 2026: เปิด pink noise ทั้งคืนลด REM',
    'https://www.pennmedicine.org/news/pink-noise-reduces-rem-sleep-and-may-harm-sleep-quality',
  ],
  noise: ['เสียงรบกวนสม่ำเสมอกับการนอน: ทบทวนงานวิจัย', 'https://pubmed.ncbi.nlm.nih.gov/33007706/'],
};

const dn = t => ({ d: 'down', t }),
  up = t => ({ d: 'up', t }),
  hot = t => ({ d: 'up', t, hot: 1 }),
  hotd = t => ({ d: 'down', t, hot: 1 });
const mn = (val, lo, hi, step = 1) => ({ unit: 'min', val, lo, hi, step }),
  rd = (val, lo, hi) => ({ unit: 'round', val, lo, hi, step: 1 });

const PROTO = [
  /* calm */
  {
    id: '478',
    g: 'calm',
    n: '4-7-8',
    d: 'ช่วยให้หลับ',
    fit: ['sleep', 'stress'],
    fx: [dn('ชีพจร'), dn('ความดัน')],
    ...rd(4, 1, 8),
    seq: () => [I(4, { h: 'ทางจมูก เงียบๆ' }), H(7, { h: 'ผ่อนไหล่และกราม' }), O(8, { h: 'ทางปาก มีเสียงฟู่เบาๆ' })],
    how: ['แตะปลายลิ้นที่เหงือกหลังฟันบนไว้ตลอด', 'หายใจเข้าทางจมูก นับ 4', 'กลั้นไว้ นับ 7', 'ผ่อนออกทางปากให้มีเสียงฟู่ นับ 8'],
    tip: 'กลั้นไม่ถึงให้ปรับจังหวะเร็วขึ้น สัดส่วน 4:7:8 สำคัญกว่าความยาว เดือนแรกทำครั้งละไม่เกิน 4 รอบ',
    ev: 2,
    why: 'ผู้ใหญ่สุขภาพดี 43 คน ชีพจรและความดันตัวบนลดลงหลังทำ แต่ HRV ขึ้นน้อยกว่าการหายใจ 6 ครั้งต่อนาที',
    refs: [R.s478, R.six, R.weil],
  },
  {
    id: 'sigh',
    g: 'calm',
    n: 'Cyclic Sighing',
    d: 'เครียดตอนนี้ อยากเบาลงเร็ว',
    fit: ['stress'],
    fx: [up('อารมณ์บวก'), dn('อัตราหายใจ')],
    ...mn(5, 1, 15),
    seq: () => [
      I(3, { to: 0.76, h: 'ทางจมูก เกือบเต็มปอด' }),
      { k: 'sip', s: 1, to: 1, h: 'สูดซ้ำสั้นๆ ให้เต็ม' },
      O(6, { h: 'ทางปาก ยาวและช้าที่สุด' }),
    ],
    how: ['หายใจเข้าทางจมูกจนเกือบเต็ม', 'สูดซ้ำอีกครั้งสั้นๆ ให้เต็มปอด', 'ถอนหายใจออกทางปาก ยาวและช้า'],
    ev: 2,
    why: 'ทดลองสุ่ม 111 คน วันละ 5 นาที นาน 1 เดือน อารมณ์ดีขึ้นและหายใจช้าลงมากกว่ากลุ่มนั่งสมาธิ แต่งานเล็กอีกชิ้นทำผลด้านอารมณ์ซ้ำไม่ได้',
    refs: [R.sigh, R.water],
  },
  {
    id: 'deep',
    g: 'calm',
    n: 'Deep Breathing',
    d: 'ลดเครียดได้ทุกเวลา',
    fit: ['stress', 'sleep', 'hrv'],
    fx: [dn('ชีพจร'), up('HRV'), dn('ความดัน')],
    ...mn(5, 1, 30),
    seq: () => [I(4, { h: 'ทางจมูก ลงถึงท้อง' }), O(6, { h: 'ออกยาวกว่าเข้า ไม่ต้องเบ่ง' })],
    how: ['หายใจเข้าทางจมูก นับ 4', 'หายใจออกช้าๆ นับ 6', 'ออกยาวกว่าเข้าเสมอ ถ้าอึดอัดให้ปรับจังหวะเร็วขึ้น'],
    ev: 4,
    why: 'รวม 223 งานวิจัย การหายใจช้าเพิ่ม HRV ทั้งระหว่างทำ หลังทำครั้งเดียว และเมื่อฝึกต่อเนื่อง การฝึกหายใจยังลดความดันตัวบนเฉลี่ยราว 7 mmHg',
    refs: [R.lab, R.bp],
  },
  {
    id: 'dia',
    g: 'calm',
    n: 'Diaphragmatic',
    d: 'ผ่อนคลายด้วยลมหายใจลงท้อง',
    fit: ['stress', 'sleep', 'focus'],
    fx: [dn('คอร์ติซอล'), up('สมาธิ')],
    ...mn(5, 1, 20),
    seq: () => [I(4, { h: 'มือที่ท้องยกขึ้น มือที่อกนิ่ง' }), O(6, { h: 'ท้องยุบลงช้าๆ' }), E(1, { h: 'ว่างไว้ครู่เดียว' })],
    how: ['วางมือหนึ่งที่อก อีกมือที่ท้อง', 'หายใจเข้าให้มือที่ท้องยกขึ้น มือที่อกอยู่นิ่ง', 'หายใจออกให้ท้องยุบลงเอง'],
    ev: 2,
    why: 'ทดลอง 40 คน ฝึก 20 ครั้งใน 8 สัปดาห์ คอร์ติซอลลดลงและทดสอบสมาธิได้ดีขึ้น',
    refs: [R.dia],
  },
  {
    id: 'nadi',
    g: 'calm',
    n: 'Alternate Nostril',
    d: 'ลดกังวล ใจกลับมาอยู่กับตัว',
    fit: ['stress', 'focus'],
    fx: [dn('ความดัน')],
    ...mn(5, 1, 15),
    seq: () => [
      I(4, { side: 'ซ้าย', h: 'นิ้วโป้งปิดรูจมูกขวา' }),
      O(6, { side: 'ขวา', h: 'นิ้วนางปิดซ้าย เปิดขวา' }),
      I(4, { side: 'ขวา', h: 'ยังปิดซ้ายไว้' }),
      O(6, { side: 'ซ้าย', h: 'นิ้วโป้งปิดขวา เปิดซ้าย' }),
    ],
    how: [
      'ยกมือขวา นิ้วโป้งไว้ปิดรูจมูกขวา นิ้วนางไว้ปิดซ้าย',
      'เข้าทางซ้าย นับ 4 แล้วออกทางขวา นับ 6',
      'เข้าทางขวา นับ 4 แล้วออกทางซ้าย นับ 6',
    ],
    tip: 'คัดจมูกอยู่ให้ใช้ Deep Breathing แทน',
    ev: 2,
    why: 'เมตาอะนาไลซิสปี 2024 พบว่าความดันลดลง ส่วนเรื่องความกังวลและ HRV หลักฐานยังน้อย',
    refs: [R.nadi],
  },
  {
    id: 'butr',
    g: 'calm',
    n: 'Buteyko Reduced',
    d: 'ลมหายใจเบาลงก่อนนอน',
    fit: ['sleep'],
    fx: [dn('ปริมาณลมหายใจ')],
    ...mn(10, 3, 20),
    amp: 0.5,
    seq: () => [
      I(3, { to: 0.5, h: 'ทางจมูก เบาจนแทบไม่ได้ยิน' }),
      O(4, { h: 'ปล่อยออกเอง' }),
      E(1, { h: 'หิวลมนิดๆ ได้ แต่ไม่อึดอัด' }),
    ],
    how: ['หายใจทางจมูกเท่านั้น', 'หายใจเข้าน้อยกว่าปกติเล็กน้อย', 'ปล่อยออกเอง แล้วว่างไว้ครู่หนึ่ง', 'ถ้าอึดอัดให้กลับไปหายใจปกติ'],
    ev: 1,
    why: 'งานวิจัย Buteyko ส่วนใหญ่ทำในผู้ป่วยหอบหืด ยังไม่พบการทดลองเรื่องการนอน ใช้เป็นวิธีให้ลมหายใจเบาและช้าลง',
    refs: [R.but],
  },
  /* hrv */
  {
    id: 'coh',
    g: 'hrv',
    n: 'Coherent',
    d: 'เพิ่ม HRV',
    fit: ['hrv', 'stress'],
    fx: [up('HRV'), dn('ชีพจร'), dn('ความดัน')],
    ...mn(10, 3, 30),
    bpm: 5.5,
    seq: () => [I(5.5, { h: 'เข้าและออกยาวเท่ากัน' }), O(5.5, { h: 'ลื่นต่อกัน ไม่หยุดค้าง' })],
    how: ['หายใจเข้าและออกยาวเท่ากัน ทางจมูก', 'ให้ลมต่อเนื่อง ไม่ค้างที่ปลายลม', 'ลองปรับ 4.5–6.5 ครั้งต่อนาที แล้วเลือกค่าที่สบายที่สุด'],
    ev: 4,
    why: 'การหายใจราว 6 ครั้งต่อนาทีเพิ่ม HRV ได้มากกว่า Box และ 4-7-8 แต่ละคนมีจังหวะที่พอดีต่างกัน ส่วนด้านสุขภาพจิต RCT 400 คนยังไม่พบว่าดีกว่าการหายใจ 12 ครั้งต่อนาที',
    refs: [R.lab, R.six, R.reso, R.coh],
  },
  {
    id: 'ujj',
    g: 'hrv',
    n: 'Ujjayi',
    d: 'สมาธิกับเสียงลมในลำคอ',
    fit: ['hrv', 'focus'],
    fx: [up('HRV'), dn('ความดัน')],
    ...mn(10, 3, 30),
    seq: () => [I(5, { h: 'บีบคอหอยเบาๆ ให้มีเสียงเหมือนคลื่น' }), O(5, { h: 'เสียงเดิม ยาวเท่ากัน' })],
    how: ['หายใจทางจมูก ปิดปาก', 'บีบคอหอยเล็กน้อย เหมือนเป่าไอใส่กระจกแต่ปิดปาก', 'เข้าและออกอย่างละ 5 ให้เสียงสม่ำเสมอ'],
    ev: 2,
    why: 'ทดลองผู้เริ่มต้น 17 คน การหายใจช้าช่วยระบบคุมความดัน แบบธรรมดาที่เข้าออกเท่ากันได้ผลดีที่สุด เสียง Ujjayi จึงเป็นตัวช่วยจับสมาธิมากกว่า',
    refs: [R.ujj, R.lab],
  },
  {
    id: 'qig',
    g: 'hrv',
    n: 'Qi Gong',
    d: 'เติมพลังแบบนุ่มนวล',
    fit: ['hrv', 'stress'],
    fx: [up('HRV')],
    ...mn(10, 5, 30),
    seq: () => [I(5, { h: 'ฝ่ามือลอยขึ้นระดับอก' }), O(7, { h: 'ฝ่ามือกดลงช้าๆ ถึงท้องน้อย' })],
    how: ['ยืนหรือนั่ง เข่างอเล็กน้อย ไหล่ผ่อน', 'หายใจเข้า ยกฝ่ามือขึ้นระดับอก', 'หายใจออก กดฝ่ามือลงถึงท้องน้อย'],
    ev: 2,
    why: 'งานทบทวนไทชิและชี่กงพบแนวโน้ม HRV ดีขึ้น แต่คุณภาพงานวิจัยยังต่างกันมาก',
    refs: [R.qi],
  },
  /* focus */
  {
    id: 'box',
    g: 'focus',
    n: 'Box',
    d: 'ตั้งหลักก่อนสอนหรือประชุม',
    fit: ['focus', 'stress'],
    fx: [up('อารมณ์บวก'), dn('ความกังวล')],
    ...mn(5, 1, 15),
    seq: () => [
      I(4, { h: 'ทางจมูก' }),
      H(4, { h: 'นิ่ง ไม่เกร็งคอ' }),
      O(4, { h: 'ออกจนหมด' }),
      E(4, { h: 'ว่างไว้ ก่อนรอบใหม่' }),
    ],
    how: ['หายใจเข้า นับ 4', 'กลั้นไว้ นับ 4', 'หายใจออก นับ 4', 'ว่างไว้ นับ 4'],
    ev: 2,
    why: 'อยู่ในการทดลอง 111 คนเดียวกับ Cyclic Sighing ทุกกลุ่มกังวลลดลง และกลุ่มฝึกหายใจอารมณ์ดีขึ้นมากกว่ากลุ่มนั่งสมาธิ ส่วน HRV เพิ่มน้อยกว่าการหายใจ 6 ครั้งต่อนาที',
    refs: [R.sigh, R.six],
  },
  {
    id: 'but',
    g: 'focus',
    n: 'Buteyko',
    d: 'ดึงลมหายใจกลับ เมื่อหายใจเร็วเกิน',
    fit: ['focus', 'stress'],
    fx: [dn('การหายใจเกิน')],
    ...mn(5, 3, 15),
    seq: () => [
      ...times(5, () => [
        I(3, { to: 0.55, r: 'เบาๆ', h: 'ทางจมูก เบากว่าปกติ' }),
        O(4, { r: 'เบาๆ', c: 1, h: 'ปล่อยออกเอง' }),
      ]),
      E(10, { h: 'ปิดจมูก ค้างหลังหายใจออก หยุดได้ทันทีถ้าอึดอัด' }),
      I(3, { to: 0.6, h: 'กลับมาทางจมูก เบาๆ' }),
      O(5, { h: 'ยาวและนิ่ม' }),
    ],
    how: ['หายใจทางจมูกเบาๆ 5 ครั้ง', 'หลังหายใจออก บีบจมูกค้างไว้ นับ 10', 'ปล่อยแล้วกลับมาหายใจเบาๆ ทางจมูก', 'ไม่ฝืนค้างจนต้องสูดแรง'],
    ev: 1,
    why: 'หลักฐานที่มีอยู่ในผู้ป่วยหอบหืดเป็นหลัก เรื่องอื่นยังไม่พอสรุป',
    refs: [R.but],
  },
  /* still */
  {
    id: 'sit',
    g: 'still',
    n: 'นั่งสมาธิ',
    d: 'ระฆังเริ่ม ระฆังเตือน ระฆังจบ',
    kind: 'sit',
    fit: ['stress', 'focus'],
    fx: [dn('ความกังวล')],
    ...mn(15, 5, 60, 5),
    how: ['นั่งหลังตรง สบาย วางมือบนตัก', 'รู้ลมหายใจเข้าออกตามจริง ไม่ต้องบังคับ', 'ใจลอยเมื่อไรก็กลับมาที่ลม เสียงระฆังช่วยเตือน'],
    ev: 3,
    why: 'รวม 47 การทดลอง 3,515 คน โปรแกรมฝึกสติราว 8 สัปดาห์ลดความกังวลได้ (effect size 0.38)',
    refs: [R.med],
  },
  {
    id: 'nsdr',
    g: 'still',
    n: 'NSDR',
    d: 'พักลึกโดยไม่หลับ',
    kind: 'scan',
    fit: ['stress', 'sleep'],
    fx: [dn('ความดัน'), dn('ชีพจร')],
    ...mn(10, 5, 30, 5),
    how: [
      'นอนหงาย หลับตา แขนวางข้างตัว',
      'ย้ายความรู้สึกไปทีละส่วน ใบหน้า คอและไหล่ แขน อก ท้อง สะโพก ขา แล้วทั้งตัว',
      'เสียงระฆังเบาบอกให้ย้ายไปส่วนถัดไป',
    ],
    ev: 2,
    why: 'เมตาอะนาไลซิส Yoga Nidra ปี 2025 พบความดัน ชีพจร และ HRV ดีขึ้น แต่การทดลองในแล็บ 18 คนไม่พบความต่างของ HRV',
    refs: [R.yn, R.yl],
  },
  /* energise */
  {
    id: 'kap',
    g: 'power',
    n: 'Kapalabhati',
    d: 'พ่นลมสั้นๆ ปลุกให้ตื่น',
    fit: ['power'],
    fx: [hot('ความตื่นตัว'), hotd('HRV')],
    ...rd(2, 1, 3),
    seq: () => [
      ...times(30, () => [
        O(0.3, { to: 0.25, q: 'พ่นลมสั้นๆ', h: 'แขม่วท้องพ่นทางจมูก' }),
        I(0.7, { to: 0.62, soft: 1, q: 'พ่นลมสั้นๆ', h: 'ลมเข้าเอง ไม่ต้องสูด', c: 1 }),
      ]),
      I(4, { h: 'ลึกๆ ทางจมูก' }),
      H(4),
      O(6, { h: 'ช้าๆ จนหมด' }),
      E(8, { h: 'หายใจตามปกติ', lab: 'พัก' }),
    ],
    how: ['นั่งหลังตรง', 'แขม่วท้องพ่นลมออกทางจมูกสั้นๆ วินาทีละครั้ง 30 ครั้ง ลมจะเข้าเอง', 'หายใจเข้าลึก กลั้น แล้วผ่อนออกช้าๆ'],
    ev: 2,
    why: 'ผู้ชาย 38 คน HRV ส่วนความถี่สูงลดลงหลังทำ แปลว่าร่างกายตื่นตัวขึ้น ไม่ได้ผ่อนคลาย',
    refs: [R.kap],
  },
  {
    id: 'tum',
    g: 'power',
    n: 'Tummo',
    d: 'เพิ่มความอุ่นและพลัง',
    fit: ['power'],
    fx: [hot('อุณหภูมิ'), hot('ความตื่นตัว')],
    ...mn(10, 3, 15),
    seq: () => [I(5, { h: 'ลึกลงท้องน้อย' }), H(8, { h: 'เกร็งท้องน้อยเบาๆ นึกถึงความอุ่น' }), O(7, { h: 'ปล่อยออกช้าๆ' })],
    how: [
      'นั่งหลังตรง หายใจเข้าลึกถึงท้องน้อย',
      'กลั้นไว้พร้อมเกร็งท้องน้อยและอุ้งเชิงกรานเบาๆ',
      'ผ่อนออกช้าๆ แบบนี้เป็นฉบับเบา ไม่ใช่ฉบับเต็มของทิเบต',
    ],
    ev: 2,
    why: 'ผู้ฝึก vase breathing ทำให้อุณหภูมิแกนกลางสูงขึ้นได้ และการฝึกสายวัชรยานกระตุ้นระบบประสาทตื่นตัว จึงไม่เหมาะก่อนนอน',
    refs: [R.tum, R.vaj],
  },
  {
    id: 'soma',
    g: 'power',
    n: 'Soma',
    d: 'หายใจเป็นจังหวะ สลับกลั้น',
    fit: ['power'],
    fx: [hot('ความตื่นตัว')],
    ...mn(5, 3, 15),
    seq: () => [
      ...times(20, () => [
        I(1.5, { q: 'หายใจตามจังหวะ', h: 'ทางจมูก ลึกปานกลาง' }),
        O(1.5, { q: 'หายใจตามจังหวะ', h: 'ปล่อยออก ไม่ต้องเบ่ง', c: 1 }),
      ]),
      O(3, { h: 'ออกจนหมด' }),
      E(15, { h: 'ค้างว่างเท่าที่สบาย หายใจก่อนได้' }),
      I(4, { h: 'เข้าลึกๆ' }),
      H(8, { h: 'กลั้นไว้ ไม่เกร็ง' }),
      O(5, { h: 'ปล่อยออกช้าๆ' }),
    ],
    how: ['หายใจเข้าออกตามจังหวะ 20 ครั้ง', 'หายใจออกจนหมด ค้างไว้เท่าที่สบาย', 'หายใจเข้าลึก กลั้น 8 แล้วปล่อย'],
    ev: 1,
    why: 'ยังไม่พบการทดลองของ Soma โดยตรง งานทบทวนเรื่องการหายใจแรงเร็วชี้ว่าทำให้ตื่นตัว และเวียนหัวหรือชาได้',
    refs: [R.hv, R.wim],
  },
  {
    id: 'sham',
    g: 'power',
    n: 'Shamanic',
    d: 'หายใจตามเสียงกลอง',
    fit: ['power'],
    fx: [hot('ความตื่นตัว'), hotd('HRV')],
    ...mn(5, 3, 15),
    drum: 1,
    seq: () => [
      I(1, { to: 0.6, q: 'ตามเสียงกลอง', h: 'เข้าท้อง เข้าอก ออก' }),
      { k: 'sip', s: 1, to: 1, q: 'ตามเสียงกลอง', h: 'เข้าท้อง เข้าอก ออก' },
      O(2, { q: 'ตามเสียงกลอง', h: 'เข้าท้อง เข้าอก ออก', c: 1 }),
    ],
    how: ['นอนหรือนั่งพิง ในที่ปลอดภัย', 'เข้าท้องหนึ่งจังหวะ เข้าอกอีกหนึ่งจังหวะ แล้วปล่อยออกสองจังหวะ', 'ทำเบาๆ หยุดได้ทุกเมื่อ'],
    ev: 1,
    why: 'ยังไม่พบการทดลองที่วัดผลของแบบนี้โดยตรง',
    refs: [R.hv],
  },
  {
    id: 'holo',
    g: 'power',
    n: 'Holotropic',
    d: 'หายใจต่อเนื่อง ฉบับเบา',
    fit: ['power'],
    fx: [hot('ความตื่นตัว')],
    ...mn(5, 3, 15),
    seq: () => [I(2, { q: 'ต่อเนื่อง ไม่หยุดพัก', h: 'ลึกปานกลาง' }), O(2, { q: 'ต่อเนื่อง ไม่หยุดพัก', h: 'ปล่อยออก', c: 1 })],
    how: [
      'นอนหงายในที่ปลอดภัย มีคนอยู่ใกล้',
      'หายใจเข้าออกต่อกันไม่หยุดพัก ลึกปานกลาง',
      'ฉบับเต็มใช้เวลาหลายชั่วโมงและต้องมีผู้ดูแลที่ผ่านการอบรม ที่นี่เป็นฉบับสั้นและเบา',
    ],
    ev: 1,
    why: 'หลักฐานยังไม่พอสรุปผล และการหายใจแรงต่อเนื่องทำให้เวียนหัวหรือมือชาได้',
    refs: [R.hv],
  },
];
const BY = Object.fromEntries(PROTO.map(p => [p.id, p]));

const GROUPS = [
  ['calm', 'ผ่อนคลายและเข้านอน', 'หายใจออกยาวกว่าเข้า ร่างกายช้าลงเอง'],
  ['hrv', 'เพิ่ม HRV', 'ราว 5–6 ครั้งต่อนาที ทำต่อเนื่อง 10 นาที'],
  ['focus', 'ตั้งหลัก', 'จังหวะชัด ใจอยู่กับการนับ'],
  ['still', 'นั่งนิ่งและพักลึก', 'ไม่ต้องคุมลมหายใจ มีระฆังบอกเวลา'],
  ['power', 'ปลุกพลัง', 'เร่งร่างกาย ไม่ควรทำก่อนนอน'],
];
const GOALS = [
  ['all', 'ทั้งหมด', ''],
  ['stress', 'ลดเครียด', 'เริ่มที่ Cyclic Sighing หรือ Deep Breathing วันละ 5 นาที ทำทุกวันได้ผลกว่าทำนานเป็นครั้งคราว'],
  ['hrv', 'เพิ่ม HRV', 'หลักฐานชัดที่สุดคือหายใจช้าราว 6 ครั้งต่อนาที แบบ Coherent'],
  ['sleep', 'ก่อนนอน', 'แบบที่หายใจออกยาวหรือเบาลง จบแล้วเสียงเล่นต่อและปิดเองได้'],
  ['focus', 'โฟกัส', 'ใช้ตั้งหลักก่อนงานที่ต้องนิ่ง 3–5 นาทีก็พอ'],
  ['power', 'ปลุกพลัง', 'แบบเร่งร่างกาย ใช้ตอนเช้าหรือบ่าย อ่านข้อควรระวังก่อนทุกครั้ง'],
];

/* body scan: title, hint, relative length */
const SCAN = [
  ['เตรียมตัว', 'นอนหงาย หลับตา หายใจออกยาวๆ สามครั้ง', 1.2],
  ['ใบหน้า', 'หน้าผาก เปลือกตา กราม ลิ้น ปล่อยให้หนัก', 1],
  ['คอและไหล่', 'ไหล่ทิ้งลงพื้น คอว่าง', 1],
  ['แขนขวา', 'ต้นแขน ข้อมือ ปลายนิ้วทีละนิ้ว', 1],
  ['แขนซ้าย', 'ต้นแขน ข้อมือ ปลายนิ้วทีละนิ้ว', 1],
  ['หน้าอก', 'ซี่โครงขยับเองตามลม', 1],
  ['ท้อง', 'ท้องนิ่ม พองและยุบเอง', 1],
  ['หลังและสะโพก', 'ทิ้งน้ำหนักทั้งหมดลงพื้น', 1],
  ['ขาขวา', 'ต้นขา เข่า น่อง ปลายเท้า', 1],
  ['ขาซ้าย', 'ต้นขา เข่า น่อง ปลายเท้า', 1],
  ['ทั้งตัว', 'รู้สึกทั้งตัวพร้อมกัน หนักและนิ่ง', 1.4],
  ['พักนิ่ง', 'ไม่ต้องทำอะไรเลย', 3],
  ['กลับมา', 'ขยับนิ้วมือ นิ้วเท้า หายใจลึกหนึ่งครั้ง', 0.8],
];

const NAT = [
  ['rain', 'ฝนตก'],
  ['ocean', 'คลื่นทะเล'],
  ['stream', 'ลำธาร'],
  ['wind', 'ลมผ่านป่า'],
  ['night', 'จิ้งหรีด'],
  ['fire', 'กองไฟ'],
  ['chimes', 'กระดิ่งลมวัด'],
  ['pink', 'Pink noise'],
  ['brown', 'Brown noise'],
];
const NATN = Object.fromEntries(NAT);
const BELL = [
  ['bowl', 'ขันทิเบต'],
  ['temple', 'ระฆังวัด'],
  ['gong', 'ฆ้อง'],
  ['crystal', 'ขันคริสตัล'],
  ['chime', 'กระดิ่ง'],
];
const BELLN = Object.fromEntries(BELL);
const EVERY = [
  [15, '15 วินาที'],
  [30, '30 วินาที'],
  [60, '1 นาที'],
  [120, '2 นาที'],
  [180, '3 นาที'],
  [300, '5 นาที'],
  [600, '10 นาที'],
];
const TONE = [
  ['drone', 'โทนต่อเนื่อง'],
  ['pulse', 'ดังเบาเป็นจังหวะ'],
  ['binaural', 'Binaural (หูฟัง)'],
];

const SOLF = 'อยู่ในชุด Solfeggio ซึ่งเป็นระบบที่ตั้งขึ้นสมัยใหม่ ยังไม่พบงานวิจัยที่ยืนยันผลเฉพาะของตัวเลขนี้';
const PRESET = [
  [110, 'ทุ้มแบบขันใบใหญ่ ใส่หูฟังหรือต่อลำโพงจะได้ยินเต็มกว่า'],
  [136.1, 'เสียง “โอม” ที่นิยมใช้กับขันทิเบต คิดจากรอบโคจรของโลกยกขึ้น 32 อ็อกเทฟ เป็นธรรมเนียม ไม่ใช่ผลวิจัย'],
  [174, SOLF],
  [256, 'โน้ต C กลางแบบ scientific pitch ฟังชัดผ่านลำโพงมือถือ'],
  [396, SOLF],
  [432, 'งานที่เทียบ 432 กับ 440 Hz ยังสรุปไม่ได้ว่าแบบไหนผ่อนคลายกว่า'],
  [528, 'อยู่ในชุด Solfeggio มีงานทดลองขนาดเล็ก ยังสรุปผลไม่ได้'],
  [639, SOLF],
  [852, SOLF],
  [963, SOLF],
];

const mix = (f, bell, tone, nature) => ({
  f,
  bell: { on: false, type: 'bowl', every: 60, vol: 0.6, soft: 0.5, ...bell },
  tone: { on: false, type: 'drone', oct: 0, beat: 6, vol: 0.45, warm: 0.45, ...tone },
  nature,
});
const SCENES = [
  { id: 'home', n: 'ฝนกับขันทิเบต', m: mix(136.1, { on: true }, {}, { rain: 0.6 }) },
  {
    id: 'temple',
    n: 'ฝนตกในวัด',
    m: mix(136.1, { on: true, type: 'temple', every: 120, vol: 0.55, soft: 0.6 }, {}, { rain: 0.55, chimes: 0.4 }),
  },
  { id: 'sea', n: 'ริมทะเลก่อนนอน', m: mix(136.1, {}, {}, { ocean: 0.65, brown: 0.35 }) },
  { id: 'field', n: 'ทุ่งนากลางคืน', m: mix(136.1, {}, {}, { night: 0.7, wind: 0.45 }) },
  { id: 'bowl', n: 'ขันทิเบตล้วน', m: mix(136.1, { on: true, every: 30, vol: 0.7 }, { on: true, vol: 0.35 }, {}) },
  { id: 'brown', n: 'Brown noise', m: mix(136.1, {}, {}, { brown: 0.65 }) },
  {
    id: 'theta',
    n: 'Binaural Theta',
    m: mix(200, {}, { on: true, type: 'binaural', beat: 6, vol: 0.5, warm: 0.1 }, { pink: 0.3 }),
  },
];

/* what to do at this time of day: [from hour, id, title, sentence, protocol, value, continue with sound] */
const MOMENTS = [
  { id: 'wake', from: 5, to: 9.5, n: 'ตื่นนอน', d: 'Coherent 10 นาที เริ่มวันด้วยลมหายใจช้า', p: 'coh', val: 10 },
  { id: 'work', from: 9.5, to: 12, n: 'ก่อนขึ้นสอน', d: 'Box 5 นาที ตั้งหลักก่อนสอนหรือเข้าประชุม', p: 'box', val: 5 },
  { id: 'now', from: 12, to: 17, n: 'เครียดตอนนี้', d: 'Cyclic Sighing 5 นาที ทำที่โต๊ะได้เลย', p: 'sigh', val: 5 },
  { id: 'eve', from: 17, to: 21, n: 'เลิกงาน', d: 'นั่งสมาธิ 15 นาที มีระฆังเตือนทุก 5 นาที', p: 'sit', val: 15, gap: 5 },
  { id: 'bed', from: 21, to: 29, n: 'ก่อนนอน', d: '4-7-8 สี่รอบ', p: '478', val: 4, chain: true },
];

/* Sound synthesis. Runs inside a Web Worker (or on the page if workers are blocked).
   Every texture is built N-periodic: events wrap around the end and filters are
   warmed up on the tail of the same loop, so it repeats without a seam. */
function DSP() {
  const SR = 32000,
    TAU = Math.PI * 2;
  const rng = s => () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const buf = n => new Float32Array(n);
  const white = (n, r) => {
    const a = buf(n);
    for (let i = 0; i < n; i++) a[i] = r() * 2 - 1;
    return a;
  };
  const lerp = (a, b, x) => a + (b - a) * x;
  const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);

  function pink(n, r) {
    const w = white(n, r),
      y = buf(n);
    let a = 0,
      b = 0,
      c = 0,
      d = 0,
      e = 0,
      f = 0,
      g = 0;
    const step = x => {
      a = 0.99886 * a + x * 0.0555179;
      b = 0.99332 * b + x * 0.0750759;
      c = 0.969 * c + x * 0.153852;
      d = 0.8665 * d + x * 0.3104856;
      e = 0.55 * e + x * 0.5329522;
      f = -0.7616 * f - x * 0.016898;
      const v = a + b + c + d + e + f + g + x * 0.5362;
      g = x * 0.115926;
      return v * 0.11;
    };
    for (let i = n - SR; i < n; i++) step(w[i]);
    for (let i = 0; i < n; i++) y[i] = step(w[i]);
    return y;
  }
  function brown(n, r) {
    const w = white(n, r),
      y = buf(n);
    let a = 0;
    for (let i = n - SR; i < n; i++) a = a * 0.9965 + w[i] * 0.06;
    for (let i = 0; i < n; i++) {
      a = a * 0.9965 + w[i] * 0.06;
      y[i] = a;
    }
    return filt(y, 'hp', 42);
  }
  function filt(x, type, f, q = 0.707, sr = SR) {
    const w = (TAU * f) / sr,
      c = Math.cos(w),
      al = Math.sin(w) / (2 * q),
      n = x.length;
    let b0, b1, b2;
    if (type === 'lp') {
      b0 = (1 - c) / 2;
      b1 = 1 - c;
      b2 = b0;
    } else if (type === 'hp') {
      b0 = (1 + c) / 2;
      b1 = -1 - c;
      b2 = b0;
    } else {
      b0 = al;
      b1 = 0;
      b2 = -al;
    }
    const a0 = 1 + al,
      a1 = (-2 * c) / a0,
      a2 = (1 - al) / a0;
    b0 /= a0;
    b1 /= a0;
    b2 /= a0;
    let x1 = 0,
      x2 = 0,
      y1 = 0,
      y2 = 0;
    for (let i = Math.max(0, n - sr); i < n; i++) {
      const v = x[i],
        y = b0 * v + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2;
      x2 = x1;
      x1 = v;
      y2 = y1;
      y1 = y;
    }
    for (let i = 0; i < n; i++) {
      const v = x[i],
        y = b0 * v + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2;
      x2 = x1;
      x1 = v;
      y2 = y1;
      y1 = y;
      x[i] = y;
    }
    return x;
  }
  /* slow periodic wander 0..1, evaluated every 64 samples */
  function wander(n, r, cycles) {
    const m = Math.ceil(n / 64) + 1,
      o = buf(m),
      ph = cycles.map(() => r() * TAU),
      am = cycles.map((_, i) => 1 / Math.sqrt(i + 1));
    let lo = 9,
      hi = -9;
    for (let j = 0; j < m; j++) {
      let v = 0;
      for (let k = 0; k < cycles.length; k++) v += am[k] * Math.sin((TAU * cycles[k] * (j * 64)) / n + ph[k]);
      o[j] = v;
      if (v < lo) lo = v;
      if (v > hi) hi = v;
    }
    for (let j = 0; j < m; j++) o[j] = (o[j] - lo) / (hi - lo);
    return o;
  }
  /* state-variable filter whose cutoff and gain follow control curves */
  function sweep(x, fc, gain, q, mode) {
    const n = x.length,
      y = buf(n);
    let s1 = 0,
      s2 = 0;
    const k = 1 / q;
    const pass = (from, to, write) => {
      for (let i = from; i < to;) {
        const j = i >> 6,
          e = Math.min(to, (j + 1) << 6),
          g = Math.tan((Math.PI * clamp(fc[j], 20, SR * 0.45)) / SR),
          a1 = 1 / (1 + g * (g + k)),
          a2 = g * a1,
          a3 = g * a2,
          g0 = gain[j],
          dg = ((gain[j + 1] ?? gain[j]) - g0) / 64;
        for (let u = i - (j << 6); i < e; i++, u++) {
          const v3 = x[i] - s2,
            v1 = a1 * s1 + a2 * v3,
            v2 = s2 + a2 * s1 + a3 * v3;
          s1 = 2 * v1 - s1;
          s2 = 2 * v2 - s2;
          if (write) y[i] = (mode === 'lp' ? v2 : v1 * k) * (g0 + dg * u);
        }
      }
    };
    pass(((n - SR) >> 6) << 6, n, false);
    pass(0, n, true);
    return y;
  }
  const add = (d, s, g) => {
    for (let i = 0; i < d.length; i++) d[i] += s[i] * g;
    return d;
  };
  const shape = (x, m, lo, hi) => {
    for (let i = 0; i < x.length; i++) {
      const j = i >> 6,
        u = (i & 63) / 64;
      x[i] *= lerp(lo, hi, lerp(m[j], m[j + 1] ?? m[j], u));
    }
    return x;
  };
  /* one decaying sine grain, wrapped */
  function grain(L, R, at, f, tau, a, pan) {
    const n = L.length,
      w = (TAU * f) / SR,
      p = Math.exp(-1 / (tau * SR)),
      c = 2 * p * Math.cos(w),
      p2 = p * p,
      len = Math.min(n, Math.round(tau * SR * 6));
    let y1 = 0,
      y0 = a * Math.sin(w) * p,
      gl = Math.cos(((pan + 1) * Math.PI) / 4),
      gr = Math.sin(((pan + 1) * Math.PI) / 4),
      i = at | 0;
    for (let k = 0; k < len; k++) {
      const y = y0;
      L[i] += y * gl;
      R[i] += y * gr;
      const nx = c * y0 - p2 * y1;
      y1 = y0;
      y0 = nx;
      if (++i >= n) i = 0;
    }
  }
  const poisson = (n, rate, r, fn) => {
    let t = 0;
    for (;;) {
      t += (-Math.log(1 - r()) / rate) * SR;
      if (t >= n) return;
      fn(t | 0);
    }
  };

  const nature = {
    rain() {
      const n = SR * 37,
        r = rng(11),
        L = buf(n),
        R = buf(n);
      for (const ch of [L, R]) {
        const w = filt(filt(white(n, r), 'hp', 500, 0.6), 'lp', 4600, 0.55);
        add(ch, shape(w, wander(n, r, [1, 2, 3, 5, 8]), 0.72, 1), 0.105);
        add(ch, filt(filt(pink(n, r), 'lp', 520, 0.6), 'hp', 80, 0.6), 0.17);
      }
      poisson(n, 820, r, t =>
        grain(
          L,
          R,
          t,
          1500 * Math.pow(2, r() * 2.4),
          0.0007 + 0.0016 * r(),
          Math.min(0.22, 0.018 * Math.pow(r() + 1e-4, -0.42)),
          r() * 1.8 - 0.9,
        ),
      );
      poisson(n, 46, r, t =>
        grain(
          L,
          R,
          t,
          820 * Math.pow(2, r() * 1.5),
          0.003 + 0.006 * r(),
          Math.min(0.17, 0.028 * Math.pow(r() + 1e-3, -0.35)),
          r() * 1.6 - 0.8,
        ),
      );
      poisson(n, 2.4, r, t => grain(L, R, t, 360 + 520 * r(), 0.014 + 0.018 * r(), 0.03 + 0.05 * r(), r() * 1.4 - 0.7));
      return [L, R];
    },

    ocean() {
      const n = SR * 71,
        r = rng(23),
        L = buf(n),
        R = buf(n),
        m = Math.ceil(n / 64) + 1,
        T = 71;
      const gaps = Array.from({ length: 7 }, () => 8.4 + r() * 3.6),
        sum = gaps.reduce((a, b) => a + b),
        waves = [];
      let t = 3;
      for (const g of gaps) {
        waves.push({ t, a: 0.68 + 0.32 * r(), pan: r() * 1.2 - 0.6, b: 2.9 + r() * 1.4, d: 2.3 + r() * 0.9 });
        t += (g * T) / sum;
      }
      [L, R].forEach((ch, s) => {
        const fc = buf(m),
          g1 = buf(m),
          fz = buf(m),
          lo = buf(m),
          flat = buf(m).fill(5200);
        for (let j = 0; j < m; j++) {
          const now = (j * 64) / SR;
          let sw = 0,
            fo = 0,
            de = 0;
          for (const v of waves) {
            let dt = (((now - v.t + (s ? -1 : 1) * v.pan * 0.22) % T) + T) % T;
            if (dt > T / 2) dt -= T;
            const side = 1 + (s ? 1 : -1) * v.pan * 0.35;
            if (dt < 0 && dt > -v.b * 1.6) {
              const u = 1 + dt / (v.b * 1.6);
              sw += v.a * side * u * u * u;
              de += v.a * Math.pow(u, 1.6);
            } else if (dt >= 0) {
              sw += v.a * side * Math.exp(-dt / v.d) * (1 - 0.12 * Math.min(1, dt));
              de += v.a * Math.exp(-dt / 2.1);
              fo += v.a * side * (1 - Math.exp(-dt / 0.45)) * Math.exp(-dt / (v.d * 1.25));
            }
          }
          const s1 = 1 - Math.exp(-1.7 * sw);
          fc[j] = 300 + 1250 * Math.pow(s1, 1.5) + 1000 * fo;
          g1[j] = 0.2 + 0.62 * s1;
          fz[j] = 0.035 + 0.5 * Math.pow(fo, 1.15);
          lo[j] = 0.3 + 0.4 * Math.min(1, de);
        }
        add(ch, sweep(pink(n, r), fc, g1, 0.72, 'lp'), 0.9);
        add(ch, sweep(filt(white(n, r), 'hp', 1700, 0.6), flat, fz, 0.7, 'lp'), 0.17);
        const b = filt(brown(n, r), 'lp', 150);
        for (let i = 0; i < n; i++) b[i] *= lo[i >> 6];
        add(ch, b, 0.34);
      });
      return [L, R];
    },

    stream() {
      const n = SR * 41,
        r = rng(37),
        L = buf(n),
        R = buf(n);
      for (const ch of [L, R]) {
        const f = wander(n, r, [2, 5, 9, 14]);
        add(ch, shape(filt(filt(pink(n, r), 'hp', 260, 0.6), 'lp', 1500, 0.5), f, 0.6, 1), 0.34);
        add(ch, filt(filt(white(n, r), 'hp', 1800, 0.6), 'lp', 5200, 0.5), 0.012);
      }
      const dens = wander(n, r, [3, 7, 12, 19]);
      poisson(n, 150, r, at => {
        if (r() > 0.35 + 0.65 * dens[at >> 6]) return;
        const f0 = 430 * Math.pow(2, Math.pow(r(), 1.15) * 2.35),
          rad = 3 / f0,
          d = 0.13 / rad + 0.0072 * Math.pow(rad, -1.5),
          sg = d * 0.09 * r(),
          a = 0.085 * Math.pow(700 / f0, 0.55) * Math.pow(r(), 1.6),
          pan = r() * 1.7 - 0.85;
        const gl = Math.cos(((pan + 1) * Math.PI) / 4) * a,
          gr = Math.sin(((pan + 1) * Math.PI) / 4) * a,
          len = Math.min(SR * 0.12, (4.6 / d) * SR) | 0;
        let i = at;
        for (let k = 0; k < len; k++) {
          const t = k / SR,
            e = Math.exp(-d * t) * Math.min(1, k / 24),
            v = e * Math.sin(TAU * f0 * (t + sg * t * t * 0.5));
          L[i] += v * gl;
          R[i] += v * gr;
          if (++i >= n) i = 0;
        }
      });
      return [L, R];
    },

    wind() {
      const n = SR * 61,
        r = rng(41),
        L = buf(n),
        R = buf(n),
        gust = wander(n, r, [1, 2, 3, 5, 7, 11]),
        m = gust.length;
      [L, R].forEach((ch, s) => {
        const d = wander(n, r, [2, 4, 7, 13]),
          f1 = buf(m),
          f2 = buf(m),
          g1 = buf(m),
          g2 = buf(m);
        for (let j = 0; j < m; j++) {
          const g = clamp(gust[j] * 0.8 + d[j] * 0.2, 0, 1);
          f1[j] = 280 * Math.pow(2, 1.45 * g);
          f2[j] = 560 * Math.pow(2, 0.95 * g + 0.12 * d[j]);
          g1[j] = 0.3 + 0.6 * g * g;
          g2[j] = 0.06 + 0.5 * g * g * g;
        }
        add(ch, sweep(pink(n, r), f1, g1, 0.8, 'lp'), 0.95);
        add(ch, sweep(pink(n, r), f2, g2, 2.6, 'bp'), 0.62);
        filt(ch, 'hp', 90, 0.6);
      });
      return [L, R];
    },

    night() {
      const n = SR * 53,
        r = rng(59),
        L = buf(n),
        R = buf(n);
      for (const ch of [L, R]) {
        add(ch, filt(filt(pink(n, r), 'lp', 800, 0.6), 'hp', 110, 0.6), 0.11);
        const c = filt(filt(white(n, r), 'bp', 3150, 9), 'bp', 3150, 9),
          sp = 43 + r() * 6,
          cyc = Math.round(sp * 53);
        for (let i = 0; i < n; i++) {
          const u = 0.5 + 0.5 * Math.sin((TAU * cyc * i) / n);
          c[i] *= u * u;
        }
        add(ch, shape(c, wander(n, r, [1, 3, 4, 7]), 0.4, 1), 0.085);
      }
      const bugs = [
        [2870, 1.75, 0.05, -0.7],
        [3120, 1.4, 0.036, 0.55],
        [3380, 2.1, 0.022, 0.85],
        [2690, 1.15, 0.03, -0.25],
        [3560, 2.4, 0.013, 0.2],
      ];
      for (const [f, rate, amp, pan] of bugs) {
        let t = r() * SR;
        const gl = Math.cos(((pan + 1) * Math.PI) / 4) * amp,
          gr = Math.sin(((pan + 1) * Math.PI) / 4) * amp;
        while (t < n - SR * 0.4) {
          const pulses = 3 + (r() < 0.4);
          for (let p = 0; p < pulses; p++) {
            const at = (t + p * SR * 0.0335) | 0,
              len = (SR * 0.021) | 0,
              ff = f * (1 + 0.004 * (r() - 0.5));
            for (let k = 0; k < len; k++) {
              const e = Math.sin((Math.PI * k) / len),
                i = at + k;
              if (i >= n) break;
              const v = e * e * Math.sin((TAU * ff * k) / SR) * (0.62 + 0.13 * p);
              L[i] += v * gl;
              R[i] += v * gr;
            }
          }
          t += (SR / rate) * (0.94 + 0.12 * r());
          if (r() < 0.045) t += SR * (1.5 + 3.5 * r());
        }
      }
      return [L, R];
    },

    fire() {
      const n = SR * 47,
        r = rng(67),
        L = buf(n),
        R = buf(n);
      for (const ch of [L, R]) {
        const fl = wander(n, r, [47 * 2, 47 * 3 + 5, 47 * 4 + 11, 47 * 6 + 3, 13, 29]);
        add(ch, shape(filt(filt(brown(n, r), 'lp', 520, 0.6), 'hp', 75, 0.6), fl, 0.4, 1), 0.62);
        add(
          ch,
          shape(filt(filt(pink(n, r), 'hp', 420, 0.6), 'lp', 2400, 0.5), wander(n, r, [5, 17, 47, 101]), 0.3, 1),
          0.2,
        );
      }
      const act = wander(n, r, [2, 5, 9, 17]);
      const crack = (at, a, f, tau, pan) => {
        const gl = Math.cos(((pan + 1) * Math.PI) / 4) * a,
          gr = Math.sin(((pan + 1) * Math.PI) / 4) * a,
          len = (tau * SR * 6) | 0;
        let i = at % n,
          s1 = 0,
          s2 = 0;
        const g = Math.tan((Math.PI * f) / SR),
          k = 0.9,
          a1 = 1 / (1 + g * (g + k)),
          a2 = g * a1,
          a3 = g * a2;
        for (let q = 0; q < len; q++) {
          const x = (r() * 2 - 1) * Math.exp(-q / (tau * SR)) * Math.min(1, q / 6),
            v3 = x - s2,
            v1 = a1 * s1 + a2 * v3,
            v2 = s2 + a2 * s1 + a3 * v3;
          s1 = 2 * v1 - s1;
          s2 = 2 * v2 - s2;
          L[i] += v1 * gl;
          R[i] += v1 * gr;
          if (++i >= n) i = 0;
        }
      };
      poisson(n, 17, r, at => {
        if (r() < 0.25 + 0.75 * act[at >> 6])
          crack(
            at,
            Math.min(0.3, 0.05 * Math.pow(r() + 1e-3, -0.38)),
            1300 * Math.pow(2, r() * 1.7),
            0.0009 + 0.0022 * r(),
            r() * 1.2 - 0.6,
          );
      });
      poisson(n, 0.42, r, at => {
        const pan = r() - 0.5;
        crack(at, 0.2 + 0.14 * r(), 520 + 700 * r(), 0.006 + 0.006 * r(), pan);
        const c = (2 + r() * 5) | 0;
        for (let q = 0; q < c; q++)
          crack((at + SR * (0.03 + 0.22 * r())) | 0, 0.05 + 0.1 * r(), 1600 + 2200 * r(), 0.0012, pan);
      });
      return [L, R];
    },

    chimes() {
      const n = SR * 67,
        r = rng(83),
        L = buf(n),
        R = buf(n),
        gust = wander(n, r, [3, 5, 8, 11]);
      for (const ch of [L, R]) {
        const m = gust.length,
          f = buf(m),
          g = buf(m);
        for (let j = 0; j < m; j++) {
          f[j] = 330 * Math.pow(2, 1.1 * gust[j]);
          g[j] = 0.5 + 0.5 * gust[j];
        }
        filt(add(ch, sweep(pink(n, r), f, g, 0.75, 'lp'), 0.17), 'hp', 120, 0.6);
      }
      const notes = [1046.5, 1174.7, 1318.5, 1568, 1760, 2093];
      poisson(n, 1.25, r, at => {
        const g = gust[at >> 6];
        if (r() > 0.1 + 0.75 * g * g) return;
        const b = (Math.pow(r(), 1.3) * notes.length) | 0,
          f = notes[b],
          a = (0.02 + 0.05 * r() * (0.4 + 0.6 * g)) * Math.pow(1100 / f, 0.35),
          pan = ((b / (notes.length - 1)) * 2 - 1) * 0.7;
        grain(L, R, at, f, 0.95 + 0.45 * r(), a, pan);
        grain(L, R, at, f * 1.0017, 0.85, a * 0.55, -pan * 0.4);
        grain(L, R, at, f * 2.756, 0.3, a * 0.3, pan);
        grain(L, R, at, f * 5.404, 0.07, a * 0.12, pan);
      });
      return [L, R];
    },

    pink() {
      const n = SR * 31,
        r = rng(97);
      return [0, 1].map(() => filt(filt(pink(n, r), 'hp', 45), 'lp', 9000, 0.5));
    },
    brown() {
      const n = SR * 29,
        r = rng(101);
      return [0, 1].map(() => filt(brown(n, r), 'lp', 3200, 0.5));
    },
  };

  /* Struck bronze and quartz: sums of slightly split mode pairs (the split is what makes a bowl waver).
     Bowl ratios sit near thin-ring theory 1 : 2.83 : 5.42 : 8.77, softened towards measured bowls. */
  const bells = {
    bowl: {
      atk: 0.012,
      thud: 0.05,
      rv: 0.2,
      p: [
        [1, 1, 30, 0.85],
        [2.76, 0.5, 17, 1.55],
        [5.12, 0.24, 9, 2.3],
        [7.95, 0.1, 5, 3.1],
        [11.2, 0.045, 3, 4.2],
      ],
    },
    temple: {
      atk: 0.005,
      thud: 0.12,
      rv: 0.26,
      p: [
        [0.5, 0.12, 18, 0.12],
        [1, 1, 26, 0.34],
        [2.02, 0.34, 15, 0.5],
        [2.63, 0.42, 13, 0.22],
        [3.95, 0.2, 8, 0.9],
        [5.6, 0.12, 5, 1.3],
        [6.9, 0.06, 3.4, 2],
        [8.3, 0.035, 2.2, 2.6],
      ],
    },
    gong: {
      atk: 0.045,
      thud: 0.07,
      rv: 0.24,
      p: [
        [1, 1, 20, 0.45],
        [2, 0.46, 13, 0.7],
        [2.98, 0.2, 8, 1.1],
        [4.03, 0.12, 5.5, 1.7],
        [5.12, 0.07, 4, 2.3],
        [6.31, 0.04, 3, 3.1],
        [7.7, 0.02, 2.2, 3.7],
      ],
    },
    crystal: {
      atk: 0.42,
      thud: 0,
      rv: 0.22,
      p: [
        [1, 1, 27, 0.28],
        [2.83, 0.075, 12, 0.6],
        [5.4, 0.014, 6, 1],
      ],
    },
    chime: {
      atk: 0.002,
      thud: 0.02,
      rv: 0.24,
      p: [
        [1, 1, 13, 2.6],
        [2.756, 0.4, 7.5, 3.6],
        [5.404, 0.17, 3.6, 5],
        [8.933, 0.06, 1.7, 6],
      ],
    },
  };
  const aw = f => {
    const q = f * f;
    return (
      20 *
        Math.log10(
          (148693636 * q * q) / ((q + 424.36) * Math.sqrt((q + 11599.29) * (q + 544496.41)) * (q + 148693636)),
        ) +
      2
    );
  };
  /* halfway to equal loudness, so tuning upward never gets harsh */
  const ease = f => clamp(Math.pow(10, (-0.5 * (aw(f) - aw(200))) / 20), 0.35, 2);

  function bell(type, f, soft, sr) {
    const b = bells[type],
      k = Math.sqrt(200 / f),
      t60 = Math.max(...b.p.map(p => p[2] * Math.pow(k, 0.8))),
      dur = clamp(t60 * 0.8, 6, 26),
      n = Math.round(dur * sr),
      L = new Float64Array(n),
      R = new Float64Array(n),
      r = rng(5);
    const bright = lerp(5200, 650, soft);
    const help = clamp((230 - f) / 130, 0, 1) * 0.34,
      parts = help ? [...b.p, [2, help, b.p[0][2] * 0.55, b.p[0][3] * 1.4]] : b.p;
    for (const [ratio, amp, dec, split] of parts) {
      const fp = f * ratio;
      if (fp > sr * 0.42 || fp < 20) continue;
      const tilt = 1 / (1 + Math.pow(fp / Math.max(bright, f * 1.4), 2)),
        a = amp * (ratio <= 1 ? 1 : tilt),
        tau = (dec * Math.pow(k, 0.8)) / 6.91,
        atk = Math.max(1, (b.atk * (1 + soft * 1.6) + 0.0015) * sr * (ratio > 1 ? 0.6 : 1)) | 0;
      [
        [fp, 1, 0, 0],
        [fp + split, ratio === 1 ? 0.34 : 0.45, Math.PI * 0.72, Math.PI * 1.28],
      ].forEach(([fq, g, pl, pr]) => {
        const w = (TAU * fq) / sr,
          p = Math.exp(-1 / (tau * sr)),
          c = 2 * p * Math.cos(w),
          p2 = p * p;
        for (const [ch, ph] of [
          [L, pl],
          [R, pr],
        ]) {
          let y1 = (a * g * Math.sin(ph - w)) / p,
            y0 = a * g * Math.sin(ph);
          for (let i = 0; i < n; i++) {
            const e = i < atk ? 0.5 - 0.5 * Math.cos((Math.PI * i) / atk) : 1;
            ch[i] += y0 * e;
            const nx = c * y0 - p2 * y1;
            y1 = y0;
            y0 = nx;
          }
        }
      });
    }
    if (b.thud) {
      let s = 0;
      const c = 1 - Math.exp((-TAU * lerp(900, 260, soft)) / sr);
      for (let i = 0, m = sr * 0.09; i < m; i++) {
        s += c * (r() * 2 - 1 - s);
        const v = s * b.thud * 4 * Math.exp(-i / (sr * 0.016)) * Math.min(1, i / (sr * 0.002));
        L[i] += v;
        R[i] += v;
      }
    }
    reverb(L, R, sr, b.rv);
    let pk = 0;
    for (let i = 0; i < n; i++) {
      pk = Math.max(pk, Math.abs(L[i]), Math.abs(R[i]));
    }
    const g = (0.5 * ease(f * 1.5)) / pk,
      fade = Math.min(n, sr * 3),
      l = buf(n),
      q = buf(n);
    for (let i = 0; i < n; i++) {
      const u = i > n - fade ? 0.5 + 0.5 * Math.cos((Math.PI * (i - n + fade)) / fade) : 1;
      l[i] = L[i] * g * u;
      q[i] = R[i] * g * u;
    }
    return [l, q];
  }
  /* small temple-hall tail: 8 damped combs into 4 allpasses */
  function reverb(L, R, sr, wet) {
    const n = L.length,
      s = sr / 44100,
      C = [1557, 1617, 1491, 1422, 1277, 1356, 1188, 1116],
      A = [225, 556, 441, 341],
      inp = new Float64Array(n);
    for (let i = 0; i < n; i++) inp[i] = (L[i] + R[i]) * 0.018;
    [
      [L, 0],
      [R, 23],
    ].forEach(([ch, off]) => {
      const o = new Float64Array(n);
      for (const c of C) {
        const m = Math.round((c + off) * s * 1.35),
          d = new Float64Array(m);
        let j = 0,
          lp = 0;
        for (let i = 0; i < n; i++) {
          const y = d[j];
          lp = y * 0.72 + lp * 0.28;
          d[j] = inp[i] + lp * 0.865;
          o[i] += y;
          if (++j >= m) j = 0;
        }
      }
      for (const c of A) {
        const m = Math.round((c + off) * s),
          d = new Float64Array(m);
        let j = 0;
        for (let i = 0; i < n; i++) {
          const y = d[j],
            x = o[i];
          o[i] = y - x * 0.5;
          d[j] = x + y * 0.5;
          if (++j >= m) j = 0;
        }
      }
      for (let i = 0; i < n; i++) ch[i] += o[i] * wet * 2.2;
    });
  }

  /* measured so that every texture is equally loud at the same slider position */
  const trim = {
    rain: 4,
    ocean: 3.6,
    stream: 8.3,
    wind: 7.4,
    night: 13,
    fire: 5.6,
    chimes: 9.5,
    pink: -6.9,
    brown: -4.7,
  };
  const texture = k => {
    const c = nature[k](),
      g = Math.pow(10, trim[k] / 20);
    for (const x of c) {
      filt(x, 'hp', 48, 0.6);
      for (let i = 0; i < x.length; i++) x[i] *= g;
    }
    return c;
  };

  /* ----- what the live mix and the sound file below have in common ----- */
  /* loudness of the harmonics of a tone, from pure to warm */
  const harm = w => [1, 0.52 * w, 0.3 * w, 0.17 * w, 0.1 * w, 0.06 * w];
  const fold = (f, lo) => {
    while (f < lo) f *= 2;
    while (f >= lo * 2) f /= 2;
    return f;
  };
  /* the air of a breath: 5 seconds of soft noise that repeat without a seam. Tuned by ear at 48 kHz */
  function breath(sr) {
    const n = sr * 5,
      m = 2000,
      d = buf(n),
      up = 48000 / sr,
      one = (a, g) => [a ** up, ((g * (1 - a ** up)) / (1 - a)) * Math.sqrt(1 / up)],
      [ka, ga] = one(0.997, 0.03),
      [kc, gc] = one(0.96, 0.12),
      [ke, ge] = one(0.72, 0.3);
    let a = 0,
      c = 0,
      e = 0;
    for (let i = 0; i < n; i++) {
      const w = Math.random() * 2 - 1;
      a = ka * a + w * ga;
      c = kc * c + w * gc;
      e = ke * e + w * ge;
      d[i] = (a + c + e) * 0.42;
    }
    for (let i = 0; i < m; i++) d[i] = (d[i] * i) / m + d[n - m + i] * (1 - i / m);
    return d.subarray(0, n - m);
  }
  function drum() {
    const d = buf(SR * 0.7);
    let ph = 0;
    for (let i = 0; i < d.length; i++) {
      const t = i / SR;
      ph += (TAU * (92 + 46 * Math.exp(-t * 26))) / SR;
      d[i] =
        (Math.sin(ph) * Math.exp(-t * 8) * 0.6 +
          Math.sin(ph * 1.59) * Math.exp(-t * 13) * 0.25 +
          (Math.random() * 2 - 1) * Math.exp(-t * 90) * 0.22) *
        Math.min(1, i / 60);
    }
    return d;
  }
  /* the guide sound for one phase of breath: the pitch glides from f[0] to f[1],
     the loudness goes in straight lines through g, [seconds, level]. v is the volume, hz the tuning */
  function guide(type, x, v, hz) {
    const d = x.len,
      inn = x.k === 'in' || x.k === 'sip';
    if (type === 'air') {
      const G = 1.9 * v * (x.soft ? 0.28 : 1);
      if (inn)
        return {
          f: x.k === 'sip' ? [1150, 2100] : [460, 1500],
          g: [
            [0, 0],
            [d * 0.62, G * 0.92],
            [d - 0.03, 0],
          ],
        };
      if (x.k === 'out')
        return {
          f: [1350, 340],
          g: [
            [0, 0],
            [Math.min(0.7, d * 0.24), G],
            [d * 0.6, G * 0.5],
            [d - 0.03, 0],
          ],
        };
    }
    if (type === 'tone') {
      const b = fold(hz, 150),
        G = 0.2 * v * ease(b * 1.2),
        pitch = lung => b * (1 + 0.5 * lung);
      if (inn)
        return {
          f: [pitch(x.from), pitch(x.end)],
          g: [
            [0, x.from > 0.05 ? G * 0.6 : 0],
            [d * 0.7, G],
            [d, G * 0.6],
          ],
        };
      if (x.k === 'hold')
        return {
          f: [pitch(x.from), pitch(x.from)],
          g: [
            [0, G * 0.6],
            [Math.min(1.2, d * 0.3), G * 0.28],
            [d, G * 0.28],
          ],
        };
      if (x.k === 'out')
        return {
          f: [pitch(x.from), b],
          g: [
            [0, G * 0.5],
            [Math.min(0.8, d * 0.2), G],
            [d - 0.03, 0],
          ],
        };
    }
    return null;
  }
  /* the strikes that go with one phase: [seconds, which, level] */
  function taps(type, x, v, hz, drums) {
    const l = [],
      soft = x.k === 'hold' || x.k === 'rest';
    if (drums) for (let b = 0; b < x.s; b++) l.push([(b * x.len) / x.s, 'drum', 1.5 * v * (b ? 0.6 : 1)]);
    if (type === 'bell' && x.len > 0.9) l.push([0, small(hz, x.k), 1.25 * v * (soft ? 0.4 : 1)]);
    return l;
  }
  const small = (hz, k) =>
    `bowl|${(fold(hz, 264) * (k === 'out' ? 2 / 3 : k === 'hold' || k === 'rest' ? 1.5 : 1)).toFixed(1)}|0.6`;
  /* a WAV file of n frames starts like this */
  function riff(n, rate, ch) {
    const d = new DataView(new ArrayBuffer(44)),
      size = n * ch * 2,
      w = (o, t) => [...t].forEach((c, i) => d.setUint8(o + i, c.charCodeAt(0)));
    w(0, 'RIFF');
    d.setUint32(4, 36 + size, true);
    w(8, 'WAVEfmt ');
    d.setUint32(16, 16, true);
    d.setUint16(20, 1, true);
    d.setUint16(22, ch, true);
    d.setUint32(24, rate, true);
    d.setUint32(28, rate * ch * 2, true);
    d.setUint16(32, ch * 2, true);
    d.setUint16(34, 16, true);
    w(36, 'data');
    d.setUint32(40, size, true);
    return d.buffer;
  }

  /* ----- the programme as a sound file -----
     Nothing plays on as steadily on an iPhone as a plain sound file, so there the app mixes a stretch of the programme
     ahead of time: the layers, the strikes, the guide sound of every breath and the fade of the sleep timer.
     Times are seconds on the programme's own clock. q, the programme:
       nat {name: gain}    tone {f, split, thick, warm, pulse, beat, g}    bell {k, every, from, g}
       lv [level, [when, level, time constant], ...], the volume of those three    end, fade: the sleep timer
       cue {type, v, f, drum, z, ev}, the breaths, which begin at z    hits [[when, which, level], ...]
     o, the stretch:
       from, to    own [a, b]: the breaths and strikes that begin in it; earlier strikes ring on
       all, inn, out [a, b]: the whole fades in, the layers fade in, the layers fade out
     Gives the file and its loudness without the nature sounds, a value for each STEP seconds. */
  const B = 2048,
    STEP = B / SR,
    loops = new Map(),
    strokes = new Map();
  const kept = (m, room, k, make) => {
    let v = m.get(k);
    if (v) m.delete(k);
    else v = make();
    m.set(k, v);
    for (const old of m.keys()) {
      if (m.size <= room) break;
      m.delete(old);
    }
    return v;
  };
  const loopOf = (k, room = 5) => kept(loops, Math.max(5, room), k, () => texture(k)),
    strokeOf = k =>
      kept(strokes, 12, k, () => {
        if (k === 'drum') {
          const d = drum();
          return [d, d];
        }
        const [t, f, s] = k.split('|');
        return bell(t, +f, +s, SR);
      });
  let air = null;
  /* get the slow parts ready */
  const warm = (nat, bells) => {
    for (const k of nat) loopOf(k, nat.length);
    for (const k of bells) strokeOf(k);
    air ||= breath(SR);
    return [];
  };
  const TN = 4096;
  const table = (a, f) => {
    const t = buf(TN + 1);
    a.forEach((g, h) => {
      if (f * (h + 1) < SR * 0.48) for (let i = 0; i <= TN; i++) t[i] += g * Math.sin((TAU * (h + 1) * i) / TN);
    });
    return t;
  };
  /* the same curve as the limiter of the live mix, a Web Audio compressor (-8 dB, knee 6, ratio 14), with its make-up gain */
  const curve = (() => {
    const db = x => 20 * Math.log10(x),
      lin = x => 10 ** (x / 20),
      t0 = lin(-8),
      t1 = lin(-2),
      knee = (x, k) => (x < t0 ? x : t0 + (1 - Math.exp(-k * (x - t0))) / k);
    let lo = 0.1,
      hi = 10000,
      k = 5;
    for (let i = 0; i < 15; i++) {
      const slope = (db(knee(t1 * 1.001, k)) - db(knee(t1, k))) / db(1.001);
      if (slope < 1 / 14) hi = k;
      else lo = k;
      k = Math.sqrt(lo * hi);
    }
    const y1 = db(knee(t1, k)),
      f = x => (x < t1 ? knee(x, k) : lin(y1 + (db(x) + 2) / 14)),
      up = (1 / f(1)) ** 0.6;
    return { t0, up, gain: x => (x < t0 ? 1 : f(x) / x) };
  })();

  function mix(q, o) {
    const { from, to } = o,
      n = Math.round((to - from) * SR),
      [c0, c1] = o.own,
      L = buf(B),
      R = buf(B),
      X = buf(B),
      Y = buf(B),
      part = B * 256,
      out = new Int16Array(part * 2),
      files = [riff(n, SR, 2)],
      loud = buf(Math.ceil(n / B)),
      ramp = (p, r) => clamp((p - r[0]) / (r[1] - r[0]), 0, 1);
    const names = Object.keys(q.nat),
      nat = names.map(k => {
        const [l, r] = loopOf(k, names.length);
        return { l, r, g: q.nat[k], i: Math.floor(Math.random() * l.length) };
      });
    const level = p => {
      let v = q.lv[0];
      for (let i = 1; i < q.lv.length && q.lv[i][0] <= p; i++) {
        const [t, w, tc] = q.lv[i],
          e = Math.min(p, q.lv[i + 1]?.[0] ?? p);
        v = w + (v - w) * Math.exp((t - e) / tc);
      }
      return v;
    };
    const timer = p => (q.end == null ? 1 : p >= q.end ? 0 : Math.min(1, (q.end - p) / q.fade) ** 1.8),
      rise = p => (o.inn ? Math.sin((Math.PI / 2) * ramp(p, o.inn)) : 1),
      fall = p => (o.out ? Math.cos((Math.PI / 2) * ramp(p, o.out)) : 1);

    /* strikes that begin in this stretch, and those still ringing */
    const strikes = [],
      hit = (t, k, g, mixed) => {
        if (t >= c1 - 0.01 || t >= to || t < from - 30) return;
        const [l, r] = strokeOf(k);
        if (t + l.length / SR > from)
          strikes.push({ i: Math.round((t - from) * SR), l, r, g, mixed, old: t < c0 - 0.01 });
      };
    for (const [t, k, g] of q.hits) hit(t, k, g);
    if (q.bell) {
      const { k, every, from: t0, g } = q.bell;
      for (let t = t0 + Math.max(0, Math.ceil((from - 30 - t0) / every)) * every; t < to; t += every)
        hit(t, k, g, true);
    }
    const cue = q.cue,
      voices = [];
    for (const { t, x } of cue ? cue.ev : []) {
      const s = cue.z + t;
      if (s >= to || s < from - 60) continue;
      for (const [dt, k, g] of taps(cue.type, x, cue.v, cue.f, cue.drum)) hit(s + dt, k, g);
      if (s < c0 - 0.01 || s >= c1 - 0.01 || s + x.len <= from) continue;
      const w = guide(cue.type, x, cue.v, cue.f);
      if (w) voices.push({ ...w, i: Math.round((s - from) * SR), n: Math.round(x.len * SR), d: x.len });
    }
    strikes.sort((a, b) => a.i - b.i);
    let s0 = 0,
      v0 = 0;

    const tn = q.tone,
      tt = tn && table(harm(tn.warm), tn.f),
      step = tn && [tn.f, tn.f + tn.split, tn.f + 0.11, tn.f - 0.13].map(f => f / SR),
      ph = tn && step.map(s => (s * SR * from) % 1),
      am = p =>
        (tn.pulse ? 0.56 + 0.42 * Math.sin(TAU * tn.beat * p) : 1) + (tn.thick ? 0.16 * Math.sin(TAU * 0.055 * p) : 0);

    air ||= breath(SR);
    const vt = cue && cue.type === 'tone' ? table(harm(0.35), 450) : null,
      along = (g, t) => {
        let i = 1;
        while (i < g.length - 1 && g[i][0] <= t) i++;
        const [a, x] = g[i - 1],
          [b, y] = g[i];
        return t >= b ? y : x + ((y - x) * (t - a)) / (b - a);
      };
    let ai = Math.floor(Math.random() * air.length),
      s1 = 0,
      s2 = 0,
      vp = 0;
    /* one breath, samples a to b of this block */
    const voice = (v, i0, a, b) => {
      const ln = Math.log(v.f[1] / v.f[0]) / v.d;
      let t = (i0 + a - v.i) / SR,
        g = along(v.g, t),
        f = v.f[0] * Math.exp(ln * t);
      for (let i = a; i < b;) {
        const m = Math.min(32, b - i);
        t += m / SR;
        const g1 = along(v.g, t),
          f1 = v.f[0] * Math.exp(ln * t),
          dg = (g1 - g) / m;
        if (vt) {
          let inc = f / SR;
          const di = (f1 - f) / SR / m;
          for (let e = i + m; i < e; i++) {
            const x = vp * TN,
              j = x | 0,
              y = (vt[j] + (vt[j + 1] - vt[j]) * (x - j)) * g;
            X[i] += y;
            Y[i] += y;
            g += dg;
            vp += inc;
            inc += di;
            if (vp >= 1) vp--;
          }
        } else {
          const w = Math.tan((Math.PI * f) / SR),
            k = 1 / 0.75,
            a1 = 1 / (1 + w * (w + k)),
            a2 = w * a1,
            a3 = w * a2;
          for (let e = i + m; i < e; i++) {
            const v3 = air[ai] - s2,
              v1 = a1 * s1 + a2 * v3,
              v2 = s2 + a2 * s1 + a3 * v3,
              y = v1 * k * g;
            s1 = 2 * v1 - s1;
            s2 = 2 * v2 - s2;
            X[i] += y;
            Y[i] += y;
            g += dg;
            if (++ai >= air.length) ai = 0;
          }
        }
        g = g1;
        f = f1;
      }
    };

    /* the limiter: quick to give way, slow to come back */
    let squeeze = 1;
    const fast = 1 - Math.exp(-64 / SR / 0.004),
      slow = 1 - Math.exp(-64 / SR / 0.3);

    let used = 0;
    for (let i0 = 0, j = 0; i0 < n; i0 += B, j++) {
      const m = Math.min(B, n - i0),
        p0 = from + i0 / SR,
        p1 = from + (i0 + m) / SR,
        r0 = rise(p0),
        r1 = rise(p1),
        f0 = fall(p0),
        f1 = fall(p1),
        m0 = level(p0) * timer(p0),
        m1 = level(p1) * timer(p1),
        g0 = m0 * r0 * f0,
        g1 = m1 * r1 * f1,
        still = g0 < 1e-5 && g1 < 1e-5;
      L.fill(0);
      R.fill(0);
      X.fill(0);
      Y.fill(0);
      for (const l of nat) {
        const len = l.l.length;
        if (still) {
          l.i = (l.i + m) % len;
          continue;
        }
        const dg = ((g1 - g0) * l.g) / m;
        let g = g0 * l.g;
        for (let i = 0; i < m;) {
          const e = Math.min(m, i + len - l.i),
            a = l.l,
            b = l.r;
          let k = l.i;
          for (; i < e; i++, k++) {
            L[i] += a[k] * g;
            R[i] += b[k] * g;
            g += dg;
          }
          l.i = k >= len ? 0 : k;
        }
      }
      if (tn && !still) {
        let a = am(p0) * g0 * tn.g;
        for (let i = 0; i < m;) {
          const e = Math.min(m, i + 64),
            u = e / m,
            z = am(p0 + e / SR) * (g0 + (g1 - g0) * u) * tn.g,
            da = (z - a) / (e - i);
          for (; i < e; i++) {
            let x = ph[0] * TN,
              k = x | 0,
              l = tt[k] + (tt[k + 1] - tt[k]) * (x - k);
            x = ph[1] * TN;
            k = x | 0;
            let r = tt[k] + (tt[k + 1] - tt[k]) * (x - k);
            if (tn.thick) {
              x = ph[2] * TN;
              k = x | 0;
              l += (tt[k] + (tt[k + 1] - tt[k]) * (x - k)) * tn.thick;
              x = ph[3] * TN;
              k = x | 0;
              r += (tt[k] + (tt[k + 1] - tt[k]) * (x - k)) * tn.thick;
              if ((ph[2] += step[2]) >= 1) ph[2]--;
              if ((ph[3] += step[3]) >= 1) ph[3]--;
            }
            X[i] += l * a;
            Y[i] += r * a;
            a += da;
            if ((ph[0] += step[0]) >= 1) ph[0]--;
            if ((ph[1] += step[1]) >= 1) ph[1]--;
          }
          a = z;
        }
      }
      while (s0 < strikes.length && strikes[s0].i + strikes[s0].l.length <= i0) s0++;
      for (let h = s0; h < strikes.length && strikes[h].i < i0 + m; h++) {
        const s = strikes[h],
          a = Math.max(0, s.i - i0),
          b = Math.min(m, s.i + s.l.length - i0);
        if (b <= a) continue;
        const h0 = s.g * (s.old ? r0 : 1) * f0 * (s.mixed ? m0 : 1),
          h1 = s.g * (s.old ? r1 : 1) * f1 * (s.mixed ? m1 : 1),
          dg = (h1 - h0) / m;
        let g = h0 + dg * a;
        for (let i = a, k = i0 + a - s.i; i < b; i++, k++) {
          X[i] += s.l[k] * g;
          Y[i] += s.r[k] * g;
          g += dg;
        }
      }
      while (v0 < voices.length && voices[v0].i + voices[v0].n <= i0) v0++;
      for (let h = v0; h < voices.length && voices[h].i < i0 + m; h++) {
        const v = voices[h];
        voice(v, i0, Math.max(0, v.i - i0), Math.min(m, v.i + v.n - i0));
      }
      let sum = 0;
      for (let i = 0; i < m; i += 4) sum += (X[i] + Y[i]) ** 2;
      loud[j] = Math.sqrt(sum / m);
      let a = o.all ? ramp(p0, o.all) : 1;
      const da = ((o.all ? ramp(p1, o.all) : 1) - a) / m;
      for (let i = 0; i < m;) {
        const e = Math.min(m, i + 64);
        let pk = 0;
        for (let k = i; k < e; k++) {
          const l = (L[k] += X[k]),
            r = (R[k] += Y[k]);
          if (l > pk) pk = l;
          else if (-l > pk) pk = -l;
          if (r > pk) pk = r;
          else if (-r > pk) pk = -r;
        }
        const want = curve.gain(pk * a),
          next = squeeze + (want - squeeze) * (want < squeeze ? fast : slow),
          ds = (next - squeeze) / (e - i);
        let s = squeeze;
        for (; i < e; i++) {
          const g = s * a * curve.up * 32767,
            l = L[i] * g,
            r = R[i] * g;
          out[used++] = l > 32767 ? 32767 : l < -32767 ? -32767 : l;
          out[used++] = r > 32767 ? 32767 : r < -32767 ? -32767 : r;
          s += ds;
          a += da;
        }
        squeeze = next;
      }
      if (used === out.length || i0 + B >= n) {
        files.push(new Blob([out.subarray(0, used)]));
        used = 0;
      }
    }
    return [new Blob(files, { type: 'audio/wav' }), loud];
  }
  return {
    SR,
    STEP,
    texture,
    textures: Object.keys(nature),
    bell,
    ease,
    bellKinds: Object.keys(bells),
    harm,
    breath,
    drum,
    guide,
    taps,
    small,
    riff,
    warm,
    mix,
  };
}

/* ---------- drawing ---------- */
const TAU = Math.PI * 2,
  lerp = (a, b, x) => a + (b - a) * x,
  clamp = (x, a, b) => (x < a ? a : x > b ? b : x),
  swell = x => 0.5 - 0.5 * Math.cos(Math.PI * clamp(x, 0, 1));

/* put a breathing sequence on a time line; k = seconds per count */
function lay(seq, k = 1) {
  let t = 0,
    lv = 0;
  for (let r = 0; r < 2; r++) {
    t = 0;
    for (const x of seq) {
      x.at = t;
      x.len = x.s * k;
      x.from = lv;
      lv = x.to ?? lv;
      x.end = lv;
      t += x.len;
    }
  }
  return { c: seq, len: t };
}
function at(pl, u) {
  let i = pl.c.length - 1;
  while (i && pl.c[i].at > u + 1e-6) i--;
  const x = pl.c[i],
    v = clamp((u - x.at) / x.len, 0, 1);
  return { i, x, v, level: lerp(x.from, x.end, swell(v)) };
}

/* one minute of breathing (or one full cycle if that is longer) bent into a circle */
const PROF = {};
function profile(p) {
  if (PROF[p.id]) return PROF[p.id];
  const N = 480,
    a = new Float32Array(N);
  if (!p.seq) return (PROF[p.id] = a);
  const pl = lay(p.seq()),
    n = pl.len > 45 ? 1 : Math.round(60 / pl.len);
  for (let i = 0; i < N; i++) {
    const u = ((i / N) * n * pl.len) % pl.len,
      s = at(pl, u);
    a[i] = s.level * (p.id === 'nadi' && u >= pl.len / 2 ? 0.62 : 1);
  }
  return (PROF[p.id] = a);
}

/* nested, slightly twisted copies of that curve */
function rose(
  g,
  cx,
  cy,
  r0,
  R,
  prof,
  { lines = 7, twist = 0.012, open = 1, rot = 0, lo = 0.4, hi = 1, step = 2 } = {},
) {
  const N = prof.length;
  for (let j = 0; j < lines; j++) {
    const q = (j + 1) / lines,
      off = ((Math.round(j * twist * N) % N) + N) % N;
    g.globalAlpha = lerp(lo, hi, q * q);
    g.beginPath();
    for (let i = 0; i < N; i += step) {
      const r = r0 + (R - r0) * q * open * (0.3 + 0.7 * prof[(i + off) % N]),
        a = (i / N) * TAU + rot,
        x = cx + r * Math.sin(a),
        y = cy - r * Math.cos(a);
      i ? g.lineTo(x, y) : g.moveTo(x, y);
    }
    g.closePath();
    g.stroke();
  }
  g.globalAlpha = 1;
}

const STYLE = {
  478: [8, 0.014, 0.12],
  sigh: [7, 0.01, 0.2],
  deep: [8, 0.016, 0.16],
  dia: [9, 0, 0.1],
  nadi: [7, -0.012, 0.14],
  butr: [7, 0.006, 0.42],
  coh: [10, 0.01, 0.08],
  ujj: [8, -0.02, 0.2],
  qig: [7, 0.03, 0.12],
  box: [8, 0.008, 0.14],
  but: [7, 0.006, 0.24],
  kap: [6, 0.004, 0.3],
  tum: [9, 0.022, 0.1],
  soma: [7, 0.004, 0.26],
  sham: [7, 0.006, 0.3],
  holo: [8, 0.012, 0.26],
};

function medal(cv, p) {
  const css = cv.clientWidth || 62,
    d = Math.min(3, devicePixelRatio || 1),
    n = Math.round(css * d);
  cv.width = cv.height = n;
  const g = cv.getContext('2d'),
    c = n / 2,
    R = c - 1 * d,
    pw = p.g === 'power';
  let f = g.createRadialGradient(c * 0.8, c * 0.62, 0, c, c, R);
  f.addColorStop(0, pw ? '#5a2416' : '#57204a');
  f.addColorStop(0.62, pw ? '#33120d' : '#331029');
  f.addColorStop(1, pw ? '#1f0a08' : '#1e0919');
  g.fillStyle = f;
  g.beginPath();
  g.arc(c, c, R, 0, TAU);
  g.fill();
  f = g.createLinearGradient(0, 0, n, n);
  if (pw) {
    f.addColorStop(0, '#ffc49a');
    f.addColorStop(0.5, '#ee8a5c');
    f.addColorStop(1, '#8d4425');
  } else {
    f.addColorStop(0, '#ffe9b8');
    f.addColorStop(0.48, '#ddb36c');
    f.addColorStop(1, '#8f6334');
  }
  g.strokeStyle = f;
  g.lineJoin = 'round';
  g.lineWidth = 1.5 * d;
  g.beginPath();
  g.arc(c, c, R - 0.8 * d, 0, TAU);
  g.stroke();
  g.lineWidth = 0.6 * d;
  g.globalAlpha = 0.55;
  g.beginPath();
  g.arc(c, c, R - 3.6 * d, 0, TAU);
  g.stroke();
  g.globalAlpha = 1;
  const M = R - 7 * d;
  g.lineWidth = Math.max(0.7, css / 84) * d;
  if (p.kind === 'sit') {
    for (let j = 0; j < 6; j++) {
      g.globalAlpha = 0.35 + 0.65 * (1 - j / 6);
      g.beginPath();
      g.arc(c, c, (M * (j + 0.55)) / 5.6, 0, TAU);
      g.stroke();
    }
    g.globalAlpha = 1;
  } else if (p.kind === 'scan') {
    for (let j = 0; j < 7; j++) {
      const r = (M * (j + 1)) / 7;
      g.globalAlpha = 0.4 + 0.6 * (1 - j / 7);
      g.beginPath();
      g.arc(c, c + M - r, r, 0, TAU);
      g.stroke();
    }
    g.globalAlpha = 1;
  } else {
    const [l, t, i] = STYLE[p.id];
    rose(g, c, c, M * i, M, profile(p), { lines: l, twist: t });
  }
}
const medals = (root = document) => {
  for (const c of root.querySelectorAll('canvas[data-med]'))
    if (!c.dataset.ok) {
      medal(c, BY[c.dataset.med]);
      c.dataset.ok = 1;
    }
};

const fit = (cv, max = 3) => {
  const d = Math.min(max, devicePixelRatio || 1),
    w = cv.clientWidth,
    h = cv.clientHeight,
    W = Math.round(w * d),
    H = Math.round(h * d);
  if (cv.width !== W || cv.height !== H) {
    cv.width = W;
    cv.height = H;
  }
  const g = cv.getContext('2d');
  g.setTransform(d, 0, 0, d, 0, 0);
  g.clearRect(0, 0, w, h);
  return [g, w, h];
};
const metal = (g, x, y, r, hot, a = 1) => {
  const f = g.createLinearGradient(x - r * 0.7, y - r * 0.7, x + r * 0.7, y + r * 0.7);
  if (hot) {
    f.addColorStop(0, '#ffc49a');
    f.addColorStop(0.5, '#ee8a5c');
    f.addColorStop(1, '#8d4425');
  } else {
    f.addColorStop(0, '#ffe9b8');
    f.addColorStop(0.5, '#ddb36c');
    f.addColorStop(1, '#8f6334');
  }
  g.globalAlpha = a;
  return f;
};
const halo = (g, x, y, r, rgb, a) => {
  const f = g.createRadialGradient(x, y, 0, x, y, r);
  f.addColorStop(0, `rgba(${rgb},${a})`);
  f.addColorStop(0.55, `rgba(${rgb},${a * 0.55})`);
  f.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = f;
  g.beginPath();
  g.arc(x, y, r, 0, TAU);
  g.fill();
};
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* neighbours that belong together (30 puffs, 5 light breaths) become one arc / one cell */
function parts(pl) {
  const o = [];
  for (const x of pl.c) {
    const tag = x.q || x.r || '',
      l = o[o.length - 1];
    if (tag && l && l.tag === tag) {
      l.len += x.len;
      l.n += x.c || 0;
    } else o.push({ tag, k: x.k, lab: x.lab, s: x.s, len: x.len, at: x.at, n: x.c || 0 });
  }
  return o;
}

/* the pacer: opens with the lungs, closes with them */
function drawBreath(cv, p, pl, u, level, t) {
  const [g, w, h] = fit(cv),
    x = w / 2,
    y = h / 2,
    Q = Math.min(w / 2 - 20, h / 2 - 16, 240),
    r0 = Math.min(78, Q * 0.44),
    R = Q - 20,
    hotp = p.g === 'power',
    rgb = hotp ? '112,42,22' : '104,34,86';
  halo(g, x, y, r0 + (Q + 34 - r0) * (0.35 + 0.65 * level), rgb, 0.95);
  g.fillStyle = '#0d070c';
  g.globalAlpha = 0.5;
  g.beginPath();
  g.arc(x, y, r0 - 4, 0, TAU);
  g.fill();
  g.globalAlpha = 1;
  g.strokeStyle = metal(g, x, y, R, hotp);
  g.globalAlpha = 1;
  g.lineWidth = 1.15;
  g.lineJoin = 'round';
  rose(g, x, y, r0, R, profile(p), {
    lines: 18,
    twist: (STYLE[p.id]?.[1] ?? 0.01) * 0.62,
    open: 0.09 + 0.91 * level,
    rot: still ? 0 : t * 0.018,
    lo: 0.3,
    hi: 0.95,
    step: 3,
  });
  const gap = pl.c.length > 1 ? 0.05 : 0,
    P = parts(pl),
    one = !P.some(a => a.tag) && !p.bpm;
  g.lineWidth = 5;
  g.lineCap = 'round';
  for (const a of P) {
    const s = (a.at / pl.len) * TAU - Math.PI / 2 + gap,
      e = ((a.at + a.len) / pl.len) * TAU - Math.PI / 2 - gap,
      now = (u / pl.len) * TAU - Math.PI / 2;
    g.strokeStyle = '#3b2833';
    g.beginPath();
    g.arc(x, y, Q, s, e);
    g.stroke();
    if (now > s) {
      g.strokeStyle = hotp ? '#f2956a' : '#e3bd78';
      g.globalAlpha = a.k === 'hold' || a.k === 'rest' ? 0.62 : 1;
      g.beginPath();
      g.arc(x, y, Q, s, Math.min(e, Math.max(now, s + 0.001)));
      g.stroke();
      g.globalAlpha = 1;
    }
  }
  if (one) {
    g.font = '700 13px "LINE Seed Sans TH",sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    for (const a of P) {
      const m = ((a.at + a.len / 2) / pl.len) * TAU,
        px = x + Q * Math.sin(m),
        py = y - Q * Math.cos(m);
      g.fillStyle = '#0d070c';
      g.beginPath();
      g.arc(px, py, 12, 0, TAU);
      g.fill();
      g.fillStyle = '#bda8b0';
      g.fillText(a.s, px, py + 1);
    }
  }
  const m = (u / pl.len) * TAU;
  g.fillStyle = '#f6ece1';
  g.beginPath();
  g.arc(x + Q * Math.sin(m), y - Q * Math.cos(m), 7, 0, TAU);
  g.fill();
}

/* sitting: still circles, and a ripple whenever a bell sounds */
function drawSit(cv, share, ring) {
  const [g, w, h] = fit(cv),
    x = w / 2,
    y = h / 2,
    Q = Math.min(w / 2 - 20, h / 2 - 16, 240),
    r0 = Math.min(78, Q * 0.44);
  halo(g, x, y, Q + 30, '104,34,86', 0.8);
  g.strokeStyle = metal(g, x, y, Q, false);
  g.lineWidth = 1.3;
  for (let j = 0; j < 8; j++) {
    const r = r0 + ((Q - 24 - r0) * j) / 7,
      wv = ring < 14 ? Math.exp(-Math.pow((r - r0 - ring * 34) / 24, 2)) * Math.exp(-ring / 6) * 3 : 0;
    g.globalAlpha = Math.min(1, 0.62 - 0.055 * j + wv);
    g.lineWidth = 1.2 + Math.min(1.6, wv);
    g.beginPath();
    g.arc(x, y, r, 0, TAU);
    g.stroke();
  }
  g.globalAlpha = 1;
  g.lineWidth = 5;
  g.lineCap = 'round';
  g.strokeStyle = '#3b2833';
  g.beginPath();
  g.arc(x, y, Q, 0, TAU);
  g.stroke();
  if (share > 0) {
    g.strokeStyle = '#e3bd78';
    g.beginPath();
    g.arc(x, y, Q, -Math.PI / 2, -Math.PI / 2 + TAU * Math.min(1, share));
    g.stroke();
  }
}

/* body scan: circles sinking to one resting point */
function drawScan(cv, share, step, n) {
  const [g, w, h] = fit(cv),
    x = w / 2,
    y = h / 2,
    Q = Math.min(w / 2 - 20, h / 2 - 16, 240);
  halo(g, x, y, Q + 30, '104,34,86', 0.8);
  g.strokeStyle = metal(g, x, y, Q, false);
  for (let j = 0; j < n; j++) {
    const r = ((Q - 14) * (n - j)) / n,
      on = j <= step;
    g.globalAlpha = j === step ? 1 : on ? 0.55 : 0.18;
    g.lineWidth = j === step ? 2.4 : 1.1;
    g.beginPath();
    g.arc(x, y + (Q - 14) - r, r, 0, TAU);
    g.stroke();
  }
  g.globalAlpha = 1;
  g.lineWidth = 5;
  g.lineCap = 'round';
  g.strokeStyle = '#3b2833';
  g.beginPath();
  g.arc(x, y, Q, 0, TAU);
  g.stroke();
  if (share > 0) {
    g.strokeStyle = '#e3bd78';
    g.beginPath();
    g.arc(x, y, Q, -Math.PI / 2, -Math.PI / 2 + TAU * Math.min(1, share));
    g.stroke();
  }
  halo(g, x, y, 104, '46,15,38', 1);
}

/* first screen */
function drawHero(cv, p, level, t) {
  const [g, w, h] = fit(cv, 2),
    wide = w > 700,
    x = wide ? w * 0.68 : w * 0.635,
    y = wide ? h * 0.5 : h * 0.285,
    R = wide ? Math.min(h * 0.6, w * 0.3) : Math.min(w * 0.56, h * 0.41),
    k = p.seq ? p : BY.coh;
  halo(g, x, y, R * (1.05 + 0.25 * level), '122,42,102', 0.9);
  g.strokeStyle = metal(g, x, y, R, false);
  g.lineWidth = 1.2;
  g.lineJoin = 'round';
  rose(g, x, y, R * 0.07, R, profile(k), {
    lines: 26,
    twist: STYLE[k.id][1] * 0.42,
    open: 0.5 + 0.5 * level,
    rot: still ? 0 : t * 0.012,
    lo: 0.16,
    hi: 0.95,
    step: 3,
  });
  g.globalAlpha = 1;
  if (wide) return;
  const f = g.createLinearGradient(0, h * 0.3, 0, h * 0.72);
  f.addColorStop(0, 'rgba(58,18,48,0)');
  f.addColorStop(0.42, 'rgba(58,18,48,.72)');
  f.addColorStop(1, 'rgba(58,18,48,1)');
  g.fillStyle = f;
  g.fillRect(0, h * 0.3, w, h * 0.7);
}

/* frequency dial, logarithmic so an octave is always the same distance */
const LO = 20,
  HI = 2000,
  OCT = 320,
  f2x = f => Math.log2(f / LO) * OCT,
  x2f = x => LO * 2 ** (x / OCT);
const TICKS = (() => {
  const a = [],
    big = new Set([
      20, 25, 30, 35, 40, 45, 50, 60, 70, 80, 90, 100, 120, 140, 160, 180, 200, 250, 300, 350, 400, 450, 500, 600, 700,
      800, 900, 1000, 1200, 1400, 1600, 1800, 2000,
    ]);
  for (let f = 20; f <= 2000; f += f < 100 ? 1 : f < 200 ? 2 : f < 500 ? 5 : f < 1000 ? 10 : 20)
    a.push([f, big.has(f) ? 2 : f % (f < 100 ? 5 : f < 200 ? 10 : f < 500 ? 25 : f < 1000 ? 50 : 100) === 0 ? 1 : 0]);
  return a;
})();
function drawRuler(cv, f) {
  const [g, w, h] = fit(cv),
    c = w / 2,
    o = f2x(f);
  g.textAlign = 'center';
  g.font = '400 13px "LINE Seed Sans TH",sans-serif';
  for (const [t, m] of TICKS) {
    const x = c + f2x(t) - o;
    if (x < -24 || x > w + 24) continue;
    const e = Math.max(0, 1 - Math.abs(x - c) / (Math.min(w, 680) * 0.54));
    g.globalAlpha = (m === 2 ? 1 : m ? 0.7 : 0.42) * Math.sqrt(e);
    g.fillStyle = m === 2 ? '#f6ece1' : '#bda8b0';
    g.fillRect(x - 0.6, 14, 1.2, [9, 14, 22][m]);
    if (m === 2) g.fillText(t, x, 56);
  }
  for (const [p] of PRESET) {
    const x = c + f2x(p) - o;
    if (x < 0 || x > w) continue;
    g.globalAlpha = Math.sqrt(Math.max(0, 1 - Math.abs(x - c) / (Math.min(w, 680) * 0.54)));
    g.fillStyle = '#e3bd78';
    g.beginPath();
    g.arc(x, 7, 2.6, 0, TAU);
    g.fill();
  }
  g.globalAlpha = 1;
  g.fillStyle = '#e3bd78';
  g.fillRect(c - 1.25, 2, 2.5, 38);
}

/* the bowl: a hammered brass rim round water whose ripples get finer and more
   many-sided as the frequency rises, and taller as the sound gets louder */
const FRAG = `precision highp float;varying vec2 p;uniform float t,a,k,m,px;
float h1(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}
vec2 dent(vec2 q){vec2 i=floor(q),f=q-i;float b=9.;vec2 d=vec2(0.);for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 c=vec2(float(x),float(y)),w=vec2(mod(i.x+c.x,64.),i.y+c.y);vec2 r=c+vec2(h1(w),h1(w+7.3))-f;float l=dot(r,r);if(l<b){b=l;d=r;}}return d*smoothstep(1.1,.0,b);}
void main(){float r=length(p);if(r>1.){gl_FragColor=vec4(0.);return;}
 vec2 n2=p/max(r,1e-4);float an=atan(p.y,p.x);vec3 L=normalize(vec3(-.45,.62,.64)),V=vec3(0.,0.,1.);vec3 col;
 float rim=smoothstep(.775,.79,r);
 float s=(r-.89)/.11;vec2 d=dent(vec2((an/6.2831853+.5)*64.,r*22.));vec3 N=normalize(vec3(n2*s*1.05-d*.55,sqrt(max(.04,1.-s*s*.9))));
 float df=max(dot(N,L),0.),sp=pow(max(dot(reflect(-L,N),V),0.),26.),bk=max(dot(N,normalize(vec3(.6,-.5,.35))),0.);
 vec3 brass=mix(vec3(.13,.055,.03),vec3(.86,.62,.33),pow(df,1.25))+vec3(1.,.86,.6)*sp*.75+vec3(.36,.1,.22)*bk*.35;
 brass*=.62+.38*smoothstep(1.,.965,r);
 float R=r/.78;vec2 g=vec2(0.);float hh=0.;float tot=0.;
 for(int i=0;i<11;i++){float fi=float(i),w=clamp(m-fi,0.,1.);if(w<=0.)break;float th=fi*3.14159265/m;vec2 q=vec2(cos(th),sin(th));float ph=k*dot(p,q);g-=w*q*sin(ph);hh+=w*cos(ph);tot+=w;}
 g/=sqrt(tot);hh/=sqrt(tot);float beat=cos(t*2.1)*.82+.18,edge=smoothstep(1.,.86,R);
 vec2 slope=g*a*beat*edge*.95+n2*.10*R*R;
 vec3 W=normalize(vec3(-slope,1.));float wd=max(dot(W,L),0.),ws=pow(max(dot(reflect(-L,W),V),0.),42.);
 float cau=smoothstep(.35,1.9,hh*sign(beat))*a*edge;
 vec3 deep=mix(vec3(.21,.06,.17),vec3(.06,.02,.055),smoothstep(0.,1.,R));
 vec3 water=deep+vec3(.92,.66,.36)*pow(wd,5.)*(.10+.62*a*length(g)*.5)+vec3(1.,.9,.68)*ws*(.35+.65*a)+vec3(.95,.62,.34)*cau*.34;
 float web=pow(1.-min(1.,abs(hh)*1.15),5.);water+=vec3(.93,.66,.40)*web*edge*(.17+.30*a);
 water+=vec3(.75,.5,.28)*pow(smoothstep(.72,1.,R),3.)*.32*max(0.,dot(n2,vec2(.45,-.62)))*1.4;
 water*=1.-.62*smoothstep(.86,1.,R)*max(0.,dot(n2,normalize(vec2(-.45,.62)))*.5+.5);
 col=mix(water,brass,rim);col=mix(col,vec3(.03,.012,.02),(1.-smoothstep(.0,.018,abs(r-.782)))*.8);
 gl_FragColor=vec4(col,1.)*smoothstep(1.,1.-px*2.5,r);}`;
function Bowl(cv) {
  let gl = null,
    u = null,
    lost = false,
    flat = '';
  try {
    gl = cv.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true });
  } catch (_) {}
  const setup = () => {
    const mk = (t, s) => {
      const o = gl.createShader(t);
      gl.shaderSource(o, s);
      gl.compileShader(o);
      if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(o));
      return o;
    };
    const pr = gl.createProgram();
    gl.attachShader(
      pr,
      mk(gl.VERTEX_SHADER, 'attribute vec2 v;varying vec2 p;void main(){p=v;gl_Position=vec4(v,0.,1.);}'),
    );
    gl.attachShader(pr, mk(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(pr);
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.bindAttribLocation(pr, 0, 'v');
    const l = gl.getAttribLocation(pr, 'v');
    gl.enableVertexAttribArray(l);
    gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
    u = Object.fromEntries(['t', 'a', 'k', 'm', 'px'].map(n => [n, gl.getUniformLocation(pr, n)]));
  };
  if (gl) {
    try {
      setup();
    } catch (e) {
      gl = null;
    }
    /* phones may drop the drawing context while the page is in the background */
    cv.addEventListener('webglcontextlost', e => {
      e.preventDefault();
      lost = true;
    });
    cv.addEventListener('webglcontextrestored', () => {
      try {
        setup();
        lost = false;
      } catch (_) {}
    });
  }
  if (!gl) {
    const c = cv.cloneNode();
    cv.replaceWith(c);
    cv = c;
  }
  return (f, amp, t) => {
    if (lost) return;
    if (!gl) {
      const key = cv.clientWidth + '';
      if (key !== flat) {
        flat = key;
        medal(cv, BY.sit);
      }
      return;
    }
    const d = Math.min(2.5, devicePixelRatio || 1),
      n = Math.round(cv.clientWidth * d);
    if (!n) return;
    if (cv.width !== n) {
      cv.width = cv.height = n;
    }
    gl.viewport(0, 0, n, n);
    const o = Math.log2(f / 40);
    gl.uniform1f(u.t, t);
    gl.uniform1f(u.a, amp);
    gl.uniform1f(u.k, 13 * 2 ** (o * 0.52));
    gl.uniform1f(u.m, Math.max(2.2, 3 + o * 1.25));
    gl.uniform1f(u.px, 2 / n);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}

/* ---------- helpers and saved state ---------- */
const $ = (s, r = document) => r.querySelector(s),
  $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ic = (n, s = 24) => `<svg class="i" width="${s}" height="${s}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const copy = o => JSON.parse(JSON.stringify(o));
const p2 = n => String(n).padStart(2, '0');
const mmss = s => {
  s = Math.max(0, Math.ceil(s - 1e-6));
  const h = (s / 3600) | 0;
  return (h ? h + ':' + p2(((s % 3600) / 60) | 0) : (s / 60) | 0) + ':' + p2(s % 60);
};
const span = s => {
  s = Math.round(s);
  const m = (s / 60) | 0,
    r = s % 60;
  return m ? m + ' นาที' + (r ? ' ' + r + ' วินาที' : '') : r + ' วินาที';
};
const clock = d => p2(d.getHours()) + ':' + p2(d.getMinutes());
const dayKey = (d = new Date()) => d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate());
const hzText = f => (Math.round(f * 10) / 10).toString();
const hourNow = () => {
  const d = new Date(),
    h = d.getHours() + d.getMinutes() / 60;
  return h < 5 ? h + 24 : h;
};
const isNight = () => hourNow() >= 21;

const KEY = 'ning.v1',
  num = (v, a, b, z) => (typeof v === 'number' && isFinite(v) ? clamp(v, a, b) : z),
  one = (v, l, z) => (l.includes(v) ? v : z),
  first = l => l.map(x => x[0]);
function cleanMix(m, z = SCENES[0].m) {
  m = m && typeof m === 'object' ? m : {};
  const b = m.bell || {},
    t = m.tone || {},
    n = {},
    src = m.nature && typeof m.nature === 'object' ? m.nature : z.nature;
  for (const [k] of NAT) {
    const v = num(src[k], 0, 1, 0);
    if (v > 0) n[k] = v;
  }
  return {
    f: num(m.f, LO, HI, z.f),
    bell: {
      on: !!(m.bell ? b.on : z.bell.on),
      type: one(b.type, first(BELL), z.bell.type),
      every: one(b.every, first(EVERY), z.bell.every),
      vol: num(b.vol, 0, 1, z.bell.vol),
      soft: num(b.soft, 0, 1, z.bell.soft),
    },
    tone: {
      on: !!t.on,
      type: one(t.type, first(TONE), z.tone.type),
      oct: num(t.oct, -1, 1, 0),
      beat: num(t.beat, 0.5, 40, z.tone.beat),
      vol: num(t.vol, 0, 1, z.tone.vol),
      warm: num(t.warm, 0, 1, z.tone.warm),
    },
    nature: n,
  };
}
const S = (() => {
  let d = {};
  try {
    d = JSON.parse(localStorage.getItem(KEY)) || {};
  } catch (_) {}
  const g = d.guide || {},
    log = {},
    opt = {};
  for (const k in d.log || {}) if (/^\d{4}-\d\d-\d\d$/.test(k) && d.log[k] > 0) log[k] = +d.log[k];
  for (const k in d.opt || {}) if (BY[k] && d.opt[k] && typeof d.opt[k] === 'object') opt[k] = d.opt[k];
  return {
    ...cleanMix(d),
    scene: typeof d.scene === 'string' ? d.scene : 'home',
    timer: num(d.timer, 0, 600, 30),
    fade: one(d.fade, [1, 3, 5, 10], 5),
    guide: { type: one(g.type, ['air', 'tone', 'bell', 'off'], 'air'), vol: num(g.vol, 0, 1, 0.6), voice: !!g.voice },
    bg: num(d.bg, 0, 1, 0.7),
    goal: one(d.goal, first(GOALS), 'all'),
    saved: Array.isArray(d.saved)
      ? d.saved
          .filter(x => x && x.n && x.m)
          .slice(0, 24)
          .map((x, i) => ({ id: String(x.id || 'my' + i), n: String(x.n).slice(0, 40), m: cleanMix(x.m) }))
      : [],
    ack: d.ack && typeof d.ack === 'object' ? d.ack : {},
    far: d.far === true /* the way out through a media element has played on with this iPhone's screen off */,
    way: one(d.way, [0, 1, 2], 0) /* the way out that this iPhone leaves alone, see the live engine */,
    file: d.file !== false /* an iPhone plays the programme as sound files, unless it has refused them */,
    miss: num(d.miss, 0, 9, 0) /* visits in which files got nowhere and the live engine had to stand in */,
    log,
    opt,
  };
})();
let saveT = 0;
const flush = () => {
    clearTimeout(saveT);
    try {
      localStorage.setItem(KEY, JSON.stringify(S));
    } catch (_) {}
  },
  save = () => {
    clearTimeout(saveT);
    saveT = setTimeout(flush, 250);
  };

const myMix = () => ({ f: S.f, bell: { ...S.bell }, tone: { ...S.tone }, nature: { ...S.nature } });
const setMix = m => {
  const c = cleanMix(m);
  S.f = c.f;
  S.bell = c.bell;
  S.tone = c.tone;
  S.nature = c.nature;
};
const sig = m =>
  [m.bell.on && m.bell.type + m.f, m.tone.on && m.tone.type + m.f, Object.keys(m.nature).sort()].join('|');
const scene = () => [...SCENES, ...S.saved].find(x => x.id === S.scene && sig(x.m) === sig(S));
const hasMix = () => S.bell.on || S.tone.on || Object.keys(S.nature).length > 0;
function mixName() {
  const c = scene();
  if (c) return c.n;
  const a = Object.keys(S.nature)
    .sort((x, y) => S.nature[y] - S.nature[x])
    .map(k => NATN[k]);
  if (S.bell.on) a.push(BELLN[S.bell.type] + ' ' + hzText(S.f) + ' Hz');
  if (S.tone.on) a.push('คลื่น ' + hzText(S.f * 2 ** S.tone.oct) + ' Hz');
  return a.length > 2 ? a.slice(0, 2).join(' + ') + ' และอีก ' + (a.length - 2) : a.join(' + ');
}
/* what the person last chose for one pattern */
function opts(p, over = {}) {
  const o = { ...(S.opt[p.id] || {}), ...over };
  return {
    val: clamp(num(o.val, 0, 999, p.val), p.lo, p.hi),
    pace: num(o.pace, 0.6, 1.5, 1),
    bpm: p.bpm ? num(o.bpm, 4.5, 6.5, p.bpm) : 0,
    gap: one(o.gap, [0, 1, 3, 5, 10], p.kind === 'sit' ? 5 : 0),
    chain: typeof o.chain === 'boolean' ? o.chain : isNight() && p.fit.includes('sleep'),
  };
}

/* ---------- a record of what happens to the sound ----------
   An iPhone can take the sound away without telling the page why. The latest events are kept on this device only,
   and shown from the guide, or when the page is opened with #log at the end of its address. */
const LOG = 'ning.log';
let lines = [],
  logT = 0;
try {
  const l = JSON.parse(localStorage.getItem(LOG));
  if (Array.isArray(l)) lines = l;
} catch (_) {}
const keepLog = () => {
    clearTimeout(logT);
    try {
      localStorage.setItem(LOG, JSON.stringify(lines));
    } catch (_) {}
  },
  jot = s => {
    const d = new Date();
    lines.push(d.toTimeString().slice(0, 8) + '.' + String(d.getMilliseconds()).padStart(3, '0') + ' ' + s);
    if (lines.length > 300) lines = lines.slice(-250);
    clearTimeout(logT);
    logT = setTimeout(keepLog, 500);
  };
jot(
  `page opened ${new Date().toDateString()}${matchMedia('(display-mode: standalone)').matches || navigator.standalone ? ' from the Home Screen' : ''}`,
);

/* ---------- audio ----------
   There are two engines behind one set of controls, A:
   Live mixes with Web Audio while it plays. Tape, for iPhone and iPad, plays the same programme as sound files. */
const E0 = DSP(),
  apple = 'GestureEvent' in window && navigator.maxTouchPoints > 1;

/* synthesis runs in workers, or on the page if the browser refuses them */
const helper = () => {
  let w = null,
    dead = false,
    n = 0;
  const jobs = new Map(),
    local = j => setTimeout(() => j.ok(E0[j.fn](...j.a)), 20),
    fail = () => {
      dead = true;
      w = null;
      for (const j of jobs.values()) local(j);
      jobs.clear();
    };
  return (fn, ...a) =>
    new Promise(ok => {
      const j = { fn, a, ok };
      if (!w && !dead)
        try {
          w = new Worker(
            URL.createObjectURL(
              new Blob(
                [
                  `const D=(${DSP})();onmessage=e=>{const{i,fn,a}=e.data,r=D[fn](...a);postMessage({i,r},r.map(x=>x.buffer).filter(Boolean))}`,
                ],
                { type: 'text/javascript' },
              ),
            ),
          );
          w.onmessage = e => {
            const q = jobs.get(e.data.i);
            jobs.delete(e.data.i);
            q && q.ok(e.data.r);
          };
          w.onerror = e => {
            e.preventDefault?.();
            fail();
          };
        } catch (_) {
          dead = true;
        }
      if (dead) return local(j);
      jobs.set(++n, j);
      w.postMessage({ i: n, fn, a });
    });
};
/* a small sound file made on the spot: f gives the level at each sample */
const wav = (sec, f) => {
  const R = 8000,
    d = new Int16Array(R * sec);
  for (let i = 0; i < d.length; i++) d[i] = f(i, i / R) * 32767;
  return URL.createObjectURL(new Blob([E0.riff(d.length, R, 1), d], { type: 'audio/wav' }));
};
/* next to nothing, to be looped: keeps the phone's sound switched on */
let faint = '';
const quiet = () => (faint ||= wav(12, i => (i % 97 ? 0 : 1 / 128)));

/* timers for the recovery of the sound. With the screen off those of a page are rounded up to whole seconds, a worker's are not */
const exact = (() => {
  const jobs = new Map();
  let w = null,
    n = 0;
  const clear = i => {
      clearTimeout(jobs.get(i)?.id);
      jobs.delete(i);
    },
    fire = i => {
      const j = jobs.get(i);
      clear(i);
      j?.f();
    };
  return {
    clear,
    /* while the screen is still on */
    ready() {
      if (w === null)
        try {
          const f = 'onmessage=e=>setTimeout(()=>postMessage(e.data[0]),e.data[1])';
          w = new Worker(URL.createObjectURL(new Blob([f], { type: 'text/javascript' })));
          w.onmessage = e => fire(e.data);
          w.onerror = e => {
            e.preventDefault?.();
            w = false;
          };
        } catch (_) {
          w = false;
        }
    },
    set(f, ms) {
      jobs.set(++n, { f, id: setTimeout(fire, ms, n) });
      if (w && document.hidden) w.postMessage([n, ms]);
      return n;
    },
  };
})();

const myBell = () => [S.bell.type, S.f.toFixed(1), S.bell.soft.toFixed(1)].join('|'),
  /* the level of the person's own bell inside a practice */
  bellIn = v => 1.1 * Math.max(0.35, S.bell.vol) ** 2 * v,
  /* the tone as it is set now */
  myTone = () => {
    const t = S.tone,
      f = S.f * 2 ** t.oct;
    return {
      f,
      split: t.type === 'binaural' ? t.beat : 0,
      thick: t.type === 'drone' ? 0.4 : 0,
      pulse: t.type === 'pulse',
      beat: t.beat,
      warm: t.warm,
      g: (0.2 * E0.ease(f) * t.vol ** 2) / (1 + 0.6 * t.warm),
    };
  };

/* the app is easily open in several tabs, and an iPhone may let them take the sound from each other: the last one plays */
const copies = window.BroadcastChannel ? new window.BroadcastChannel('ning') : null,
  claim = () => copies?.postMessage('plays');
if (copies)
  copies.onmessage = () => {
    A.note('plays in another tab');
    A.yield();
  };
/* the next tap beside the buttons, which see to the sound themselves, brings the sound back */
function bare(e) {
  if (e.target.closest?.('button, a, input')) return;
  removeEventListener('touchend', bare);
  if (A.wanted) A.unlock();
}
const byTap = () => addEventListener('touchend', bare, { passive: true });

/* ----- the live engine -----
   nature + tone + bell -> mixG (play / pause / level under a session) -> timerG (sleep fade) -> limiter
   session cues and test strikes go round the first two so the sleep timer never clips them. */
let standIn = false; /* the live engine plays because files got nowhere */
const Live = (() => {
  const AC = window.AudioContext || window.webkitAudioContext;
  let ctx = null,
    lim,
    out,
    mixG,
    timerG,
    natG,
    toneG,
    bellG,
    fx,
    an,
    wave,
    keep = null,
    sink = null,
    spk = null,
    aimed = null,
    dark = null,
    gen = 0,
    lvl = 1,
    busy = 0,
    watch = () => {};
  let playing = false,
    muteBell = false,
    bellKey = '',
    bellBuf = null,
    next = 0,
    tone = null,
    hum = null,
    strikes = [],
    preview = [];
  const layers = new Map();
  navigator.audioSession?.addEventListener?.('statechange', () => note('phone'));

  const texWork = helper(),
    bellWork = helper();
  const toBuf = c => {
    const b = new AudioBuffer({ numberOfChannels: 2, length: c[0].length, sampleRate: E0.SR });
    b.copyToChannel(c[0], 0);
    b.copyToChannel(c[1], 1);
    return b;
  };
  const cache = (max, make) => {
    const m = new Map();
    return k => {
      let p = m.get(k);
      if (p) m.delete(k);
      else p = make(k);
      m.set(k, p);
      while (m.size > max) m.delete(m.keys().next().value);
      return p;
    };
  };
  const tex = cache(5, k => texWork('texture', k).then(toBuf));
  const bell = cache(9, k => {
    const [t, f, s] = k.split('|');
    return bellWork('bell', t, +f, +s, E0.SR).then(toBuf);
  });

  const to = (p, v, tc = 0.06, when = ctx.currentTime) => {
    p.cancelScheduledValues(when);
    p.setTargetAtTime(v, when, tc);
  };
  const gain = (v, dest) => {
    const g = ctx.createGain();
    g.gain.value = v;
    dest && g.connect(dest);
    return g;
  };
  const harm = w =>
    ctx.createPeriodicWave(new Float32Array(7), Float32Array.of(0, ...E0.harm(w)), { disableNormalization: true });

  function init() {
    try {
      if (navigator.audioSession) navigator.audioSession.type = 'playback';
    } catch (_) {}
    ctx = new AC({ latencyHint: 'playback' });
    lim = ctx.createDynamicsCompressor();
    lim.threshold.value = -8;
    lim.knee.value = 6;
    lim.ratio.value = 14;
    lim.attack.value = 0.004;
    lim.release.value = 0.3;
    aimed = null;
    aim(ctx.destination);
    way ??= usual();
    born = stamp();
    out = gain(1, lim);
    timerG = gain(1, out);
    mixG = gain(0, timerG);
    fx = gain(1, out);
    natG = gain(1, mixG);
    toneG = gain(1, mixG);
    bellG = gain(0, mixG);
    an = ctx.createAnalyser();
    an.fftSize = 1024;
    wave = new Float32Array(1024);
    for (const n of [toneG, bellG, fx]) n.connect(an);
    let was = ctx.state;
    ctx.onstatechange = () => {
      const from = was;
      was = ctx.state;
      if (was !== 'running') cutAt = stamp();
      note('state');
      /* put to sleep by neither the app nor a call: pause was pressed outside the page, or the headphones came off */
      if (apple && from === 'running' && was === 'suspended' && !own && wanted() && !early()) {
        own = true;
        watch('pause');
      } else mind();
      watch();
    };
  }

  /* ----- when an iPhone takes the sound away -----
     It stops Web Audio once the screen is off, unless the page holds a playback session (iOS 17.5 and up, and Safari
     ignores the request inside another site's frame) or the sound leaves through a media element. It can also cut the
     sound at any other time, often right after a start, and may need seconds to switch its audio on.
     So the audio clock is watched. A start that is cut short is made again, each time by another way out:
     0 straight out with the quiet loop beside it, 1 straight out alone, 2 through a media element.
     Sound that played for a while and is then cut comes back by the next way at once, however often that happens.
     The way that plays on for a minute after that is kept for the next visits.
     All this is for a phone that refuses the sound files of the other engine. */
  let way = null,
    hit = -1e9 /* the last tap that asked for sound */,
    at = -1e9 /* the last start, by a tap or by the app */,
    rose = -1e9 /* its first sound */,
    hid = -1e9 /* the screen went off */,
    born = -1e9 /* this context was made */,
    cutAt = -1e9 /* it last stopped running */,
    seenC = 0 /* the audio clock, and when it was last seen moving */,
    seenT = 0,
    ran = false /* it has moved since the last start */,
    heard = false /* and the page knows */,
    lost = false /* the phone keeps the sound off, only a tap helps */,
    own = false /* put to sleep by the app or by a person */,
    beaten = false /* the way through a media element has failed too */,
    tries = 0 /* starts cut short in a row */,
    lates = 0 /* cuts after a good while, since the last tap */,
    night = 0 /* the same with the screen off */,
    patience = 0,
    pend = 0,
    quick = 0,
    due = 0;
  const stamp = () => performance.now(),
    wanted = () => playing || !!cue,
    /* too soon for a person to have pressed pause */
    early = () => stamp() - (document.hidden ? hid : Math.max(hit, rose)) < 1500,
    barred = () =>
      navigator.audioSession?.type !== 'playback' || !CSS.supports('text-wrap', 'balance') /* came with 17.5 */,
    usual = () => (!apple ? 0 : S.far || barred() ? 2 : S.way);
  const still = () => {
    const c = ctx.currentTime;
    if (c !== seenC) {
      seenC = c;
      seenT = stamp();
      if (!ran) rose = seenT;
      ran = true;
    }
    return stamp() - seenT;
  };
  const note = s =>
    jot(
      [
        s,
        ctx ? ctx.state + ' ' + ctx.currentTime.toFixed(1) : 'no context',
        'phone ' + (navigator.audioSession?.state || '?'),
        'loop ' + (!keep || keep.paused ? 'off' : keep.currentTime.toFixed(1)),
        'way ' + way + (aimed && aimed === sink ? (spk.paused ? ' el off' : ' el on') : ''),
        document.hidden ? 'dark' : '',
      ].join(' | '),
    );
  const aim = n => {
    if (n === aimed) return;
    lim.disconnect();
    lim.connect((aimed = n));
  };
  function detour() {
    if (!sink) {
      sink = ctx.createMediaStreamDestination();
      spk ||= new Audio();
      spk.srcObject = sink.stream;
    }
    const s = sink,
      plain = () => s === sink && aim(ctx.destination);
    aim(sink);
    spk.play().catch(e => {
      plain();
      if (e.name === 'NotAllowedError') byTap(); /* it wants a tap */
    });
    setTimeout(() => spk.readyState < 2 && plain(), 2000);
  }
  function start(ms = 4400) {
    at = seenT = stamp();
    seenC = ctx.currentTime;
    ran = heard = lost = own = false;
    patience = ms;
    if (way === 1) keep && keep.pause();
    if (way !== 2) spk && spk.pause();
    if (ctx.state !== 'running') ctx.resume().catch(() => {});
    if (way !== 1) anchor();
    if (!apple) return;
    way === 2 ? detour() : aim(ctx.destination);
    clearInterval(quick);
    quick = setInterval(() => {
      mind();
      if (stamp() - at > 15000) clearInterval(quick);
    }, 250);
  }
  /* is the sound that was asked for really there? */
  function mind() {
    const gone = still(),
      n = stamp();
    if (!apple || own || !wanted()) return;
    if (ctx.state === 'running' && gone < 900) {
      if (heard && (tries || lates || standIn) && !document.hidden && n - rose > 60000) {
        tries = lates = 0;
        S.way = way;
        if (standIn && ++S.miss > 1) S.file = false; /* once may have been a phone call. Twice is no accident */
        standIn = false;
        save();
        note('keeps this way');
      }
      if (!ran || heard) return;
      heard = true;
      lost = false;
      note('sound');
      watch();
      return;
    }
    if (lost || pend || (!ran && n - at < patience)) return;
    const late = heard && n - (document.hidden ? Math.max(rose, hid) : rose) > 4000;
    heard = false;
    if (late) {
      tries = 0;
      if (document.hidden) night++;
      else {
        lates++;
        turn();
      }
    }
    /* what the lock itself has cut gets one more chance: a way that ends with the screen off always does */
    if (document.hidden && !night ? !tries && n - hid < 3000 : tries < 3 && (night || lates || n - hit < 9000)) {
      pend = setTimeout(again, 350);
      watch();
    } else giveUp();
  }
  function giveUp() {
    if (tries && !document.hidden) way = usual();
    lost = true;
    note('gave up');
    watch('lost');
  }
  /* on to the next way out */
  function turn() {
    if (way === 2) {
      beaten = true;
      S.far = false;
    }
    if (S.way === way) S.way = 0;
    save();
    way = (way + 1) % 3;
  }
  function again() {
    pend = 0;
    const says = ctx.state === 'running',
      fresh = !document.hidden && navigator.userActivation?.isActive; /* a new context needs a recent tap */
    if (!wanted() || (says && still() < 300)) return;
    if (says && !fresh) return giveUp(); /* its clock stands still, and starting it again would do nothing */
    let anew = says || !ran || stamp() - hit > 2500; /* after a slow start this is the last chance for a new one */
    if ((tries++ || (way === 2 && !S.far && S.way !== 2 && !lates)) && !document.hidden) {
      turn();
      anew = true;
    }
    if (anew && fresh) renew();
    start(3000);
    note(`again ${tries}, late ${lates}`);
  }
  /* start over with a new context in place of the one the phone has let go of. Needs a recent tap */
  function renew() {
    const old = ctx,
      v = timerG.gain.value;
    old.onstatechange = null;
    sink = tone = hum = cue = bellBuf = null;
    bellKey = '';
    strikes = [];
    preview = [];
    layers.clear();
    busy = 4;
    init();
    old.close().catch(() => {});
    timerG.gain.value = v;
    if (playing) {
      to(mixG.gain, lvl, 0.3);
      apply();
    }
    if (T.end) T.book();
    note('new context');
  }
  /* a pause that came from outside the page: a person's, or the phone's own. Since WebKit 2.54 (iOS 27) the browser
     presses the page's pause button too whenever the phone takes the sound away */
  function asked(pause) {
    const n = stamp(),
      c = ctx && ctx.currentTime,
      soon = early();
    note('pause from outside');
    if (!apple || !wanted()) return pause();
    setTimeout(() => {
      if (!wanted()) return;
      if (cutAt >= n || ctx.state !== 'running' || ctx.currentTime - c < 0.1) mind();
      else if (!soon) pause();
    }, 300);
  }
  /* the screen went off: note where the audio clock stood */
  function away() {
    hid = stamp();
    tries = night = 0;
    due = 5000;
    if (!ctx) return;
    note('screen off');
    const on = ctx.state === 'running' || hid - cutAt < 1000;
    dark = apple && on && wanted() ? { at: ctx.currentTime, t: Date.now(), far: aimed === sink } : null;
  }
  /* the screen is back: start whatever the phone stopped, and tell if the sound had ended right when the screen went off */
  function home() {
    if (!ctx || !wanted()) return '';
    const d = dark,
      more = d ? ctx.currentTime - d.at : 0,
      cut = d && Date.now() - d.t > 5000 && more < 1;
    dark = null;
    night = 0;
    note('screen on');
    if (cut) {
      beaten ||= d.far;
      S.far = false;
      way = beaten && !barred() ? 0 : 2;
    } else if (d && d.far && more > 30) S.far = true;
    const over = T.end && !T.remain(); /* the timer ran out meanwhile */
    if (!over && (apple || ctx.state !== 'running')) {
      const off = ctx.state !== 'running'; /* elsewhere, leave another app's music alone */
      if (off) hit = stamp(); /* as good as a tap: made again if it is cut short */
      start(1200);
      lost = off;
    }
    return cut ? (beaten ? 'both' : 'first') : '';
  }

  /* a quiet looping media element: keeps older iPhones on the media channel and gives the lock screen something to control */
  function anchor() {
    if (!keep) {
      keep = new Audio(quiet());
      keep.loop = true;
      keep.setAttribute('playsinline', '');
    }
    keep.play()?.catch?.(() => {});
  }

  function hush() {
    own = true;
    ctx.suspend().catch(() => {});
    keep && keep.pause();
    spk && spk.pause();
  }

  /* must be called inside a tap */
  function unlock() {
    if (!AC) return false;
    if (!ctx) init();
    else if (
      apple &&
      !document.hidden &&
      stamp() - born > 1500 &&
      navigator.userActivation?.isActive !== false &&
      (lost || ctx.state === 'interrupted' || (ctx.state === 'running' && still() > 900))
    )
      renew();
    if (apple && !spk) (spk = new Audio()).load(); /* prepared inside a tap, it may start later on without one */
    busy = Math.max(busy, ctx.currentTime + 4);
    hit = stamp();
    tries = lates = 0;
    clearTimeout(pend);
    pend = 0;
    start();
    claim();
    return true;
  }

  /* a test for this very phone: play a soft tone by one way out (3: a plain sound file, no Web Audio) for sec seconds.
     Gives the seconds it lasted, or -1 if it never started. stop() ends it early */
  function probe(w, sec, stop) {
    const t0 = stamp();
    let el = null,
      g = null,
      o = null,
      first = 0,
      was = 0;
    if (w === 3) {
      hush();
      el = new Audio(wav(sec + 6, (i, t) => 0.12 * Math.sin(1382.3 * t) * Math.min(1, t * 2)));
      el.play().catch(() => {});
    } else {
      way = w;
      start(6000);
      busy = ctx.currentTime + sec + 10;
      g = gain(0, fx);
      o = ctx.createOscillator();
      o.frequency.value = 220;
      o.connect(g);
      o.start();
      to(g.gain, 0.12, 0.15);
    }
    note('test ' + w);
    return new Promise(done => {
      const id = setInterval(() => {
        const n = stamp();
        let on;
        if (el) {
          if (ctx.state === 'running') ctx.suspend(); /* nothing else beside it */
          on = !el.paused && el.currentTime !== was;
          was = el.currentTime;
        } else on = ctx.state === 'running' && still() < 900 && ran;
        if (on) first ||= n;
        const s = first ? (n - first) / 1000 : 0;
        if (!stop() && (on ? s < sec : !first && n - t0 < 6000)) return;
        clearInterval(id);
        if (el) {
          el.pause();
          URL.revokeObjectURL(el.src);
        } else {
          to(g.gain, 0, 0.05);
          o.stop(ctx.currentTime + 0.4);
        }
        const r = first ? Math.min(sec, Math.round(s)) : -1;
        note(`test ${w}: ${r} s`);
        done(r);
      }, 250);
    });
  }
  /* after the test: keep to a way that lasted. ok[way] */
  function settle(ok) {
    const w = [0, 1, 2].find(w => ok[w]);
    if (apple && (ok[3] || w >= 0)) {
      S.file = !!ok[3];
      S.miss = 0;
      if (w >= 0 && !ok[usual()]) {
        if (w < 2) S.far = false;
        S.way = w;
      }
      save();
    }
    way = usual();
    hush();
    return apple && S.file ? 3 : way;
  }

  const quit = (l, tc = 0.25) => {
    if (!l.g) return;
    to(l.g.gain, 0, tc);
    const t = ctx.currentTime + tc * 7;
    for (const s of l.src) s.stop(t);
  };
  function setNature() {
    for (const [k, l] of layers)
      if (!(k in S.nature)) {
        layers.delete(k);
        quit(l);
      }
    for (const k in S.nature) {
      let l = layers.get(k);
      if (l) {
        if (l.g) to(l.g.gain, S.nature[k] ** 2);
        continue;
      }
      layers.set(k, (l = {}));
      tex(k).then(b => {
        if (layers.get(k) !== l || !playing) return;
        const s = ctx.createBufferSource();
        s.buffer = b;
        s.loop = true;
        l.g = gain(0, natG);
        l.src = [s];
        s.connect(l.g);
        s.start(0, Math.random() * b.duration);
        to(l.g.gain, (S.nature[k] || 0) ** 2, 0.6);
        watch();
      });
    }
  }

  function setTone() {
    const t = myTone();
    if (!S.tone.on) {
      if (tone) {
        quit(tone);
        tone = null;
      }
      return;
    }
    const { f, split } = t,
      osc = (d, w) => {
        const o = ctx.createOscillator();
        o.setPeriodicWave(w);
        o.frequency.value = f + d;
        o.start();
        return o;
      };
    if (!tone) {
      const w = harm(t.warm),
        m = ctx.createChannelMerger(2),
        g = gain(0, toneG),
        am = gain(1, g),
        l = osc(0, w),
        r = osc(split, w),
        l2 = osc(0.11, w),
        r2 = osc(-0.13, w),
        lfo = ctx.createOscillator(),
        dep = gain(0),
        slow = ctx.createOscillator(),
        sd = gain(0.16);
      const thick = gain(0);
      m.connect(am);
      l.connect(m, 0, 0);
      r.connect(m, 0, 1);
      const tl = gain(1),
        tr = gain(1);
      l2.connect(tl);
      r2.connect(tr);
      const m2 = ctx.createChannelMerger(2);
      tl.connect(m2, 0, 0);
      tr.connect(m2, 0, 1);
      m2.connect(thick);
      thick.connect(am);
      lfo.connect(dep);
      dep.connect(am.gain);
      lfo.start();
      slow.frequency.value = 0.055;
      slow.connect(sd);
      sd.connect(am.gain);
      slow.start();
      tone = { g, src: [l, r, l2, r2, lfo, slow], l, r, l2, r2, am, lfo, dep, sd, thick, warm: t.warm };
    }
    const o = tone;
    if (o.warm !== t.warm) {
      o.warm = t.warm;
      const w = harm(t.warm);
      for (const x of [o.l, o.r, o.l2, o.r2]) x.setPeriodicWave(w);
    }
    to(o.l.frequency, f, 0.04);
    to(o.r.frequency, f + split, 0.04);
    to(o.l2.frequency, f + 0.11, 0.04);
    to(o.r2.frequency, f - 0.13, 0.04);
    to(o.thick.gain, t.thick, 0.3);
    to(o.lfo.frequency, t.beat, 0.1);
    to(o.dep.gain, t.pulse ? 0.42 : 0, 0.2);
    to(o.am.gain, t.pulse ? 0.56 : 1, 0.2);
    to(o.sd.gain, t.thick ? 0.16 : 0, 0.3);
    to(o.g.gain, t.g, o.live ? 0.06 : 0.8);
    o.live = true;
  }

  function ring(b, when, v, dest) {
    const s = ctx.createBufferSource(),
      g = gain(v, dest);
    s.buffer = b;
    s.connect(g);
    s.start(Math.max(when, ctx.currentTime));
    const o = { s, g, when };
    s.onended = () => g.disconnect();
    return o;
  }
  function cancelStrikes(all) {
    const now = ctx.currentTime;
    for (const o of strikes) {
      if (o.when > now) {
        o.s.stop();
        o.g.disconnect();
      } else if (all) to(o.g.gain, 0, 0.18);
    }
    strikes = all ? [] : strikes.filter(o => o.when <= now);
  }
  function setBell(wait) {
    to(bellG.gain, 1.1 * S.bell.vol ** 2);
    const k = S.bell.on && playing && !muteBell ? myBell() + '|' + S.bell.every : '';
    if (k === bellKey) return;
    const had = bellKey.split('|').slice(0, 3).join('|');
    cancelStrikes(had !== myBell());
    bellKey = k;
    bellBuf = null;
    if (!k) return;
    bell(myBell()).then(b => {
      if (k !== bellKey || bellBuf) return;
      bellBuf = b;
      next = ctx.currentTime + (wait ? S.bell.every : 0.12);
      pump();
    });
  }
  /* with the screen off timers may be frozen, so book a long run of strikes in advance */
  function pump() {
    if (!bellBuf || !playing) return;
    const now = ctx.currentTime,
      far = now + (document.hidden ? Math.min(5400, T.end ? T.remain() + 5 : 3600) : 40);
    if (next < now) next = now + 0.1;
    strikes = strikes.filter(o => o.when + b0(o) > now);
    while (next < far && strikes.length < 170) {
      strikes.push(ring(bellBuf, next, 1, bellG));
      next += S.bell.every;
    }
  }
  const b0 = o => (o.s.buffer ? o.s.buffer.duration : 0);

  function apply(wait) {
    if (playing && ctx) {
      setNature();
      setTone();
      setBell(wait);
    }
  }
  function play(level = 1, tc = 0.4) {
    if (!unlock()) return false;
    note('play');
    gen++;
    playing = true;
    to(mixG.gain, (lvl = level), tc);
    apply();
    watch();
    return true;
  }
  function stop(tc = 0.22) {
    if (!ctx) return;
    note('stop');
    playing = lost = false;
    clearTimeout(pend);
    pend = 0;
    const g = ++gen;
    to(mixG.gain, 0, tc);
    busy = Math.max(busy, ctx.currentTime + tc * 6);
    setTimeout(() => {
      if (g !== gen) return;
      for (const l of layers.values()) quit(l, 0.02);
      layers.clear();
      if (tone) {
        quit(tone, 0.02);
        tone = null;
      }
      cancelStrikes(true);
      bellKey = '';
      bellBuf = null;
    }, tc * 5000);
    watch();
  }

  function strike(v = S.bell.vol) {
    if (!unlock()) return;
    const k = myBell();
    bell(k).then(b => {
      for (const o of preview) to(o.g.gain, 0, 0.12);
      preview = [ring(b, ctx.currentTime + 0.01, 1.1 * v * v, fx)];
      busy = Math.max(busy, ctx.currentTime + b.duration);
    });
  }
  /* sustained tone while the dial is being turned */
  function humOn() {
    if (!unlock() || (tone && playing)) return;
    if (!hum) {
      const g = gain(0, fx),
        o = ctx.createOscillator();
      o.setPeriodicWave(harm(0.5));
      o.connect(g);
      o.start();
      hum = { g, o, src: [o] };
    }
    for (const o of preview) to(o.g.gain, 0, 0.08);
    humTo();
  }
  function humTo() {
    if (hum) {
      to(hum.o.frequency, S.f, 0.02);
      to(hum.g.gain, 0.1 * E0.ease(S.f), 0.05);
    }
    if (tone) setTone();
  }
  function humOff() {
    if (hum) {
      quit(hum, 0.09);
      busy = Math.max(busy, ctx.currentTime + 1);
      hum = null;
    }
  }

  /* ----- session cues ----- */
  let cue = null;
  const mono = (d, sr) => {
    const b = new AudioBuffer({ length: d.length, sampleRate: sr });
    b.copyToChannel(d, 0);
    return b;
  };
  function cueOn() {
    if (cue && cue.dead) cueClear();
    if (!cue) {
      const g = gain(0, fx),
        nz = ctx.createBufferSource(),
        bp = ctx.createBiquadFilter(),
        ng = gain(0, g),
        os = ctx.createOscillator(),
        og = gain(0, g);
      nz.buffer = mono(E0.breath(ctx.sampleRate), ctx.sampleRate);
      nz.loop = true;
      bp.type = 'bandpass';
      bp.Q.value = 0.75;
      nz.connect(bp);
      bp.connect(ng);
      nz.start();
      os.setPeriodicWave(harm(0.35));
      os.connect(og);
      os.start();
      cue = { g, nz, bp, ng, os, og, bells: [], b: { drum: mono(E0.drum(), E0.SR) }, src: [nz, os] };
      for (const x of ['in', 'out', 'hold']) {
        const k = E0.small(S.f, x);
        bell(k).then(b => {
          if (cue) cue.b[k] = b;
        });
      }
    }
    to(cue.g.gain, 1, 0.03);
  }
  function cueClear() {
    if (!cue) return;
    for (const p of [cue.ng.gain, cue.og.gain, cue.bp.frequency, cue.os.frequency]) p.cancelScheduledValues(0);
    cue.ng.gain.value = 0;
    cue.og.gain.value = 0;
    for (const o of cue.bells)
      if (o.when > ctx.currentTime) {
        o.s.stop();
        o.g.disconnect();
      }
    cue.bells = [];
    cue.dead = false;
  }
  function cueCut() {
    if (!cue) return;
    const c = cue;
    to(c.g.gain, 0, 0.06);
    c.dead = true;
    setTimeout(() => {
      if (cue === c && c.dead) cueClear();
    }, 400);
  }
  function cueEnd() {
    if (!cue) return;
    const c = cue;
    cue = null;
    to(c.g.gain, 0, 0.1);
    for (const s of c.src) s.stop(ctx.currentTime + 1);
    for (const o of c.bells)
      if (o.when > ctx.currentTime) {
        o.s.stop();
        o.g.disconnect();
      }
  }
  /* the guide sound of one phase, booked at audio time t */
  function cuePhase(x, t, drums) {
    const type = S.guide.type,
      v = S.guide.vol ** 2;
    if (!cue) return;
    for (const [dt, k, g] of E0.taps(type, x, v, S.f, drums))
      if (cue.b[k]) cue.bells.push(ring(cue.b[k], t + dt, g, cue.g));
    const w = E0.guide(type, x, v, S.f),
      [f, g] = type === 'air' ? [cue.bp.frequency, cue.ng.gain] : [cue.os.frequency, cue.og.gain];
    if (!w) {
      if (type === 'tone') g.setValueAtTime(0, t);
      return;
    }
    f.setValueAtTime(w.f[0], t);
    f.exponentialRampToValueAtTime(w.f[1], t + x.len);
    g.setValueAtTime(w.g[0][1], t);
    for (const [dt, l] of w.g.slice(1)) g.linearRampToValueAtTime(l, t + dt);
  }
  /* the user's own bell inside a session */
  function cueBell(t, v = 1) {
    const c = ctx;
    bell(myBell()).then(b => {
      if (ctx !== c || t < ctx.currentTime - 0.5) return;
      const o = ring(b, t, bellIn(v), cue ? cue.g : fx);
      cue && cue.bells.push(o);
      busy = Math.max(busy, t + b.duration);
    });
  }
  function chime(n = 1, v = 1) {
    if (!unlock()) return;
    bell(myBell()).then(b => {
      for (let i = 0; i < n; i++) {
        const t = ctx.currentTime + 0.05 + i * 4.2;
        ring(b, t, bellIn(v), fx);
        busy = Math.max(busy, t + b.duration);
      }
    });
  }

  function tick() {
    if (!ctx) return;
    pump();
    T.check();
    mind();
    if (document.hidden && wanted() && stamp() - hid > due) {
      due *= 2;
      note('screen still off');
    }
    /* an iPhone takes long to switch its audio on again, so stay ready for a minute after a pause */
    const wait = apple && !document.hidden && !Tape.used ? 60 : 0.5;
    if (!wanted() && ctx.state === 'running' && ctx.currentTime > busy + wait) hush();
  }
  function loud() {
    if (!ctx || ctx.state !== 'running') return 0;
    an.getFloatTimeDomainData(wave);
    let s = 0;
    for (const v of wave) s += v * v;
    return Math.sqrt(s / wave.length);
  }
  function prepare(all) {
    if (all) for (const k in S.nature) tex(k);
    bell(myBell());
  }

  return {
    unlock,
    away,
    home,
    yield: () => {
      if (!ctx) return;
      if (wanted()) watch('pause');
      hush();
    },
    probe,
    settle,
    asked,
    note,
    play,
    stop,
    apply,
    strike,
    humOn,
    humTo,
    humOff,
    cueOn,
    cueCut,
    cueEnd,
    cuePhase,
    cueBell,
    chime,
    tick,
    loud,
    prepare,
    pump,
    level: (v, tc = 0.4) => {
      if (ctx && playing) to(mixG.gain, (lvl = v), tc);
    },
    hushBell: v => {
      muteBell = v;
      if (playing) setBell(!v);
    },
    on: fn => {
      watch = fn;
    },
    get ctx() {
      return ctx;
    },
    get playing() {
      return playing;
    },
    get wanted() {
      return wanted();
    },
    /* the sound is wanted but gone, and the app has stopped trying */
    get lost() {
      return apple ? lost : !!ctx && ctx.state !== 'running';
    },
    /* the phone is still switching its audio on */
    get slow() {
      return apple && playing && !heard && !lost && (tries > 0 || stamp() - at > 700);
    },
    get timerG() {
      return timerG;
    },
  };
})();

/* ----- the engine that plays sound files -----
   What plays on most steadily on an iPhone, with the screen off too, is what a podcast does: a media element with a plain
   sound file. So there the programme is mixed ahead of time, the breaths of a practice and the fade of the sleep timer
   included, into files of up to six minutes. While one plays, nothing has to happen in time. The next one is ready long
   before it is needed and takes over with a crossfade, and so does a new one when something is changed.
   If the phone takes the sound away, the same file starts again where it stopped, as often as it takes.
   pos() is the clock of the programme, in seconds. It waits for the sound at a start, and for a moment after a cut.
   A practice goes by this clock, so picture and sound stay together. */
const Tape = (() => {
  const LONG = 360 /* the longest file, seconds */,
    SHORT = 60 /* right after a change: another one may follow */,
    JOIN = 3 /* the crossfade */,
    EARLY = 2 /* the next file starts this much before it, in silence */,
    RING = 26 /* no strike rings longer */,
    /* how long to wait before the next attempt, ms: a start may take the phone seconds, after a cut every moment counts */
    PATIENT = [1200, 1800, 3000],
    QUICK = [120, 250, 500, 800, 1500, 3000, 6000, 12000, 25000];
  const work = helper(),
    stamp = () => performance.now(),
    phone = () => navigator.audioSession?.state;
  let used = apple && S.file,
    watch = () => {};

  let on = false /* the mix */,
    lvl = 1,
    mute = false /* no bell in the mix */,
    bellKey = '',
    first = 0 /* its first strike */,
    soon = false /* that is: as soon as the next file starts */,
    calls = [] /* strikes asked for, likewise. [after, which, level] */,
    hits = [] /* the same, once they have a time */,
    tuning = false,
    practice = null; /* the one in the current file */

  let els = null /* two media elements, freed by a tap */,
    cur = null /* the file to be heard */,
    old = null /* the one it takes over from */,
    nxt = null /* the one to follow */,
    until = 0 /* when the old one may stop */,
    solo = false /* the phone plays only one at a time */,
    job = 0,
    flying = false /* a file is being mixed and started */,
    dirty = false /* and something has changed since */,
    lead = 0.7 /* what that takes, seconds */,
    rate = 0 /* seconds of sound mixed in a second */,
    asap = false,
    due = 0,
    since = 0,
    later = 0,
    pend = 0,
    poll = 0;

  let own = true /* silent because the app or a person wants it so */,
    lost = false /* the phone keeps the sound off, only a tap helps */,
    refused = false /* and it has never let a file play */,
    worked = false,
    fine = false /* a file has played on for a while */,
    at = -1e9 /* the last start */,
    rose = -1e9 /* the last time there was sound after silence */,
    seen = 0 /* the file was last seen moving */,
    cutAt = -1e9 /* the phone last took the sound */,
    struck = -1e9 /* the phone last said so itself */,
    sought = -1e9,
    tried = -1e9,
    cuts = [] /* those of the last two minutes */,
    told = false,
    tries = 0,
    brief = 0 /* cuts right after a start, in a row */,
    spoilt = 0 /* files that never loaded, in a row */,
    mum = false /* the phone does not say when it takes the sound */,
    doubt = 0,
    dark = null; /* the screen is off: since when, and the seconds of sound played */

  /* ----- the clock ----- */
  let z = 0,
    held = null,
    heldAt = 0,
    wait = 0;
  const pos = () => (held === null ? (stamp() - z) / 1000 : held + Math.max(0, stamp() - heldAt - wait) / 1000);
  /* stand still at p, for ms at most */
  const hold = (ms, p = pos()) => {
    held = p;
    heldAt = stamp();
    wait = ms;
  };
  const run = (p = pos()) => {
    held = null;
    z = stamp() - p * 1000;
  };
  if (used) hold(Infinity, 0);

  const note = s =>
    jot(
      [
        s,
        'at ' + pos().toFixed(1),
        cur
          ? `file ${cur.a.toFixed(0)}-${cur.to.toFixed(0)} ${cur.el.paused ? 'off' : 'on'} ${cur.el.currentTime.toFixed(1)}`
          : 'no file',
        'phone ' + (phone() || '?'),
        document.hidden ? 'dark' : '',
      ].join(' | '),
    );

  /* ----- the programme ----- */
  const ringing = () => calls.length || hits.some(h => h[0] + RING > pos()),
    wanted = () => !tuning && (X && !X.over ? !X.paused : on || !!ringing());
  const timed = a => calls.map(([dt, k, g]) => [a + 0.05 + dt, k, g]);
  /* all that is to be heard from a on, with what is already known to follow a practice. For the format see mix() */
  function want(a) {
    const q = {
        nat: {},
        tone: null,
        bell: null,
        lv: [on ? lvl : 0],
        end: null,
        fade: 1,
        cue: null,
        hits: [...hits, ...timed(a)],
        last: 0 /* the clock has to go on until then */,
      },
      x = X && !X.over && !X.paused ? X : null,
      follows = !!x && x.s.chain && hasMix(); /* the mix goes on alone */
    let from = !bellKey ? null : soon ? a + 0.12 : first;
    if (x) {
      const begin = x.t0 / 1000,
        end = (q.last = begin + x.pl.total),
        k = myBell();
      if (x.p.kind) for (const e of x.pl.ev) q.hits.push([begin + e.t, k, bellIn(e.bell)]);
      else if (S.guide.type !== 'off' || x.p.drum)
        q.cue = { type: S.guide.type, v: S.guide.vol ** 2, f: S.f, drum: !!x.p.drum, z: begin, ev: x.pl.ev };
      if (follows) {
        q.lv.push([end, 1, 1.6]);
        from = end + (on ? S.bell.every : 0.12);
      }
      if (!x.s.chain) {
        for (let i = 0; i < (x.p.kind === 'sit' ? 3 : 1); i++) q.hits.push([end + 0.05 + i * 4.2, k, bellIn(0.85)]);
        if (on && !x.was) {
          const left = (S.timer || 10) * 60;
          q.end = end + left;
          q.fade = Math.min(S.fade * 60, left * 0.9);
        }
      }
    }
    if (T.end) {
      q.end = pos() + T.remain();
      q.fade = Math.min(S.fade * 60, T.total * 0.9);
    }
    if (on || follows) {
      for (const k in S.nature) q.nat[k] = S.nature[k] ** 2;
      if (S.tone.on) q.tone = myTone();
      if (S.bell.on && from !== null) q.bell = { k: myBell(), every: S.bell.every, from, g: 1.1 * S.bell.vol ** 2 };
    }
    return q;
  }
  const near = (a, b, d) => a === b || (a !== null && b !== null && Math.abs(a - b) < d),
    json = JSON.stringify,
    cueEnds = c => {
      const l = c.ev[c.ev.length - 1];
      return c.z + l.t + l.x.len;
    };
  /* does the programme q already hold all that w asks for from p on? A second more or less makes no difference */
  function same(q, w, p) {
    const lv = m => {
        let i = 0;
        while (i + 1 < m.lv.length && m.lv[i + 1][0] <= p + 0.5) i++;
        return [i ? m.lv[i][1] : m.lv[0], ...m.lv.slice(i + 1)];
      },
      l1 = lv(q),
      l2 = lv(w),
      mixed = l1[0] > 0 || l1.length > 1;
    if (l1.length !== l2.length || !near(l1[0], l2[0], 1e-3)) return false;
    if (l1[1] && !(near(l1[1][0], l2[1][0], 1.5) && l1[1][1] === l2[1][1])) return false;
    if (mixed && (json(q.nat) !== json(w.nat) || json(q.tone) !== json(w.tone))) return false;
    if (!near(q.end, w.end, 10) || (q.end !== null && !near(q.fade, w.fade, 1))) return false;
    if (mixed && (q.bell || w.bell)) {
      const b = q.bell,
        c = w.bell;
      if (!b || !c || b.k !== c.k || b.every !== c.every || !near(b.g, c.g, 1e-3)) return false;
      const strike = x => x.from + Math.max(0, Math.ceil((p + 1.5 - x.from) / x.every)) * x.every,
        d = Math.abs(strike(b) - strike(c)),
        begun = Math.max(b.from, c.from) < p + 1.5;
      if (d > 1.5 && !(begun && Math.abs(d - b.every) < 1.5)) return false;
    }
    const breaths = m => (m.cue && cueEnds(m.cue) > p + 0.3 ? m.cue : null),
      c1 = breaths(q),
      c2 = breaths(w);
    if (!!c1 !== !!c2) return false;
    if (c1 && (c1.ev !== c2.ev || !near(c1.z, c2.z, 0.1) || ['type', 'v', 'f', 'drum'].some(k => c1[k] !== c2[k])))
      return false;
    const has = (l, h) => l.some(o => near(o[0], h[0], 1.5) && o[1] === h[1] && near(o[2], h[2], 0.01));
    return w.hits.every(h => h[0] < p - 0.5 || has(q.hits, h)) && q.hits.every(h => h[0] < p + 1.5 || has(w.hits, h));
  }
  /* the time when all is over */
  function over(q) {
    const l = q.lv[q.lv.length - 1],
      goes = (l[1] ?? l) > 0 && (Object.keys(q.nat).length || q.tone || q.bell);
    let t = Math.max(q.last, goes ? (q.end ?? Infinity) : 0);
    if (q.cue) t = Math.max(t, cueEnds(q.cue));
    for (const h of q.hits) t = Math.max(t, h[0] + RING);
    return t;
  }
  /* where a file that begins at a hands over to the next: where a breath begins, or between two strikes */
  function seam(q, a, room) {
    if (over(q) - a < room * 1.2) return null; /* no need */
    const b = a + room;
    if (q.cue && b < cueEnds(q.cue)) {
      let s = 0;
      for (const { t, x } of q.cue.ev) {
        const p = q.cue.z + t;
        if (p > b) break;
        if (x.k === 'in' && !(x.from > 0.05) && p > a + 10) s = p;
      }
      return s || b;
    }
    const rung = p =>
      q.hits.some(h => h[0] > p - 1 && h[0] < p + JOIN + 1) ||
      (q.bell &&
        q.bell.from < p + JOIN + 1 &&
        (((p + JOIN + 1 - q.bell.from) % q.bell.every) + q.bell.every) % q.bell.every < JOIN + 2);
    let p = b;
    while (p > b - 40 && rung(p)) p--;
    return p;
  }

  /* ----- the files ----- */
  /* kind: 'new' out of silence, 'swap' in place of the file that plays, 'next' after it */
  const fading = (q, p) => (q.end === null ? 1 : clamp((q.end - p) / q.fade, 0, 1) ** 1.8);
  async function order(q, a, room, kind) {
    const b = seam(q, a, room),
      next = kind === 'next',
      from = next && !solo ? a - EARLY : a,
      to = b === null ? Math.max(over(q), a) + 0.5 : b + JOIN + 1.5,
      /* the timer was set anew while it was fading: do not startle someone who is nearly asleep */
      rise = kind === 'new' ? 0.03 : fading(q, a) > 2 * fading(cur.q, a) ? 2.5 : 0.3,
      t = stamp(),
      [blob, loud] = await work('mix', q, {
        from,
        to,
        own: [next ? a : -Infinity, b ?? Infinity],
        all: next ? null : [a, a + rise],
        inn: kind === 'swap' ? null : [a, a + (!next ? 1 : solo ? 0.3 : JOIN)],
        out: b === null ? null : [b, b + JOIN],
      });
    rate = Math.max(rate * 0.7, ((to - from) * 1000) / (stamp() - t));
    return { q, a: from, b, to, loud, kind, url: URL.createObjectURL(blob), el: null, c: 0, live: false };
  }
  const off = e => {
    e._off = true;
    e._hum = false;
    e.pause();
  };
  const drop = f => {
    if (!f) return;
    URL.revokeObjectURL(f.url);
    if (f.el) f.el._f = null;
  };
  /* if the next file should fail to start, the layers may begin again. The breaths of a practice may not */
  const looped = f => f.b !== null && !X;
  function put(f) {
    const e = els[cur && cur.el === els[1] ? 0 : 1];
    if (e._f !== f) drop(e._f);
    off(e);
    e._f = f;
    f.el = e;
    e.loop = looped(f);
    e.src = f.url;
    e.load();
  }
  function start(f) {
    if (!f.el) put(f);
    old = null;
    if (cur && cur !== f) {
      if (cur.live) {
        old = cur;
        until = f.kind === 'next' ? cur.b + JOIN + 0.3 : Infinity;
      } else off(cur.el);
    }
    if (nxt === f) nxt = null;
    cur = f;
    go();
  }
  /* has the programme moved on beyond the current file? Then start the right one */
  function passed() {
    const p = pos();
    if (nxt && p > nxt.a + (solo ? 0 : EARLY + 1)) start(nxt);
    else if (p > cur.to - 0.5) make(false);
    else return false;
    return true;
  }
  /* start the current file where the programme is, and look out for its first sound */
  function go() {
    if (passed()) return;
    cur.live = false;
    at = seen = stamp();
    tries = 0;
    reach();
    push();
    again(PATIENT);
    clearInterval(poll);
    poll = setInterval(() => (cur?.live || stamp() - at > 4000 ? clearInterval(poll) : mind()), 50);
  }
  function reach() {
    const e = cur.el,
      c = Math.max(0, pos() - cur.a);
    cur.c = e.currentTime;
    if (Math.abs(c - cur.c) > 0.25) e.currentTime = cur.c = c;
  }
  function push() {
    const f = cur,
      el = f.el;
    el._off = false;
    el.play().catch(e => {
      if (f !== cur || el !== f.el || own || e.name === 'AbortError') return;
      note('refused: ' + e.name);
      if (e.name !== 'NotAllowedError' || document.hidden || covered()) return;
      if (f.moved) return giveUp(); /* it wants a tap */
      move();
      push();
    });
  }
  /* the current file goes to the other element: this one has got stuck, or may not play */
  function move() {
    const e = cur.el;
    if (nxt?.el) nxt = null; /* put() drops it. Another one will be mixed */
    old = null;
    off(e);
    e._f = null;
    cur.moved = true;
    put(cur);
    note('moved');
    reach();
  }

  /* a file that does not load is asked for again, and after some attempts another one is mixed */
  function bad(e) {
    const f = e._f;
    if (!f || (f !== cur && f !== nxt)) return;
    f.bad = (f.bad || 0) + 1;
    note(`not loaded ${f.bad}`);
    exact.set(() => {
      if (e._f !== f || !e.error || (f !== cur && f !== nxt)) return;
      if (f.bad < 6) {
        e.load();
        if (f === cur && !own) push();
      } else if (f === nxt) {
        drop(f);
        nxt = null;
        plan();
      } else if (!own && !flying) ++spoilt > 2 ? giveUp() : make(false);
    }, f.bad * 60);
  }

  /* ----- what should be playing? ----- */
  function touch() {
    if (!used) return;
    clearTimeout(due);
    if (wanted() && cur?.live && !own && X === practice) {
      /* a slider may still be moving: wait for it, but not for long */
      if (!due) since = stamp();
      due = setTimeout(look, clamp(since + 900 - stamp(), 0, 250));
      return;
    }
    due = 0;
    if (asap) return;
    asap = true;
    queueMicrotask(look); /* once the current tap has set everything */
  }
  function look() {
    clearTimeout(due);
    due = 0;
    asap = false;
    if (!used) return;
    if (!wanted()) return rest();
    if (flying) {
      dirty = true;
      return;
    }
    const playing = !own && !!cur && cur.live && !cur.el.ended;
    if (playing && X === practice && (old || (nxt && nxt.a - pos() < 1.5))) {
      due = setTimeout(look, 500); /* not while one file hands over to another */
      return;
    }
    const p = pos();
    if (cur && p < cur.to - 1 && same(cur.q, want(p), p)) {
      settle(p);
      cur.el.loop = looped(cur);
      if (own) {
        own = false;
        hold(2500, p);
        go();
      } else if (playing) plan();
      return;
    }
    make(playing);
  }
  /* what was to come soon has a time now */
  function settle(a) {
    if (soon) first = a + 0.12;
    soon = false;
    hits = [...hits, ...timed(a)].filter(h => h[0] > a - RING);
    calls = [];
    practice = X;
  }
  async function make(playing) {
    const id = ++job,
      t = stamp(),
      begins = !!X && X !== practice,
      still = !playing || begins /* the programme waits for the file */,
      a = pos() + (still ? 0 : lead),
      q = want(a);
    settle(a);
    flying = true;
    dirty = false;
    clearTimeout(later);
    drop(nxt);
    nxt = null;
    own = false;
    if (still) hold(12000, a);
    if (!playing) at = t;
    const f = await order(q, a, still ? clamp(rate * 0.5, 45, LONG) : SHORT, playing ? 'swap' : 'new');
    if (id !== job) return drop(f);
    if (still) hold(2500);
    else {
      lead += (clamp((stamp() - t) / 1000 + 0.25, 0.4, 2) - lead) * 0.5;
      await new Promise(ok => setTimeout(ok, (a - pos()) * 1000 - 80));
      if (id !== job) return drop(f);
    }
    flying = false;
    if (dirty && !playing && !same(q, want(a), a)) {
      drop(f);
      return look(); /* out of date before it was heard */
    }
    start(f);
  }
  /* the file that follows, once this one has settled */
  function plan() {
    clearTimeout(later);
    if (cur.b === null || nxt) return;
    later = setTimeout(async () => {
      const f = cur,
        id = job;
      if (own || flying || nxt || !f) return;
      const g = await order(want(pos()), f.b, LONG, 'next');
      if (id !== job || cur !== f || own || nxt) return drop(g);
      nxt = g;
      mind();
      later = setTimeout(mind, (g.a - pos()) * 1000 + 20);
    }, 2000);
  }

  /* ----- is it playing? ----- */
  function mind() {
    if (!used || own || !cur) return;
    const f = cur,
      e = f.el,
      n = stamp(),
      c = e.currentTime;
    if (!e.paused && Math.abs(c - f.c) > 0.04) {
      if (dark) dark.s += Math.max(0, c - f.c);
      if (c < f.c - 5 && e.loop) {
        /* it has begun again, because the next one was not to be had */
        const len = f.to - f.a;
        f.a += len;
        f.b += len;
        f.to += len;
        drop(nxt);
        nxt = null;
        note('once more');
        plan();
      }
      f.c = c;
      seen = n;
      if (!f.live) alive();
      else if (held === null && Math.abs(f.a + c - pos()) > 0.12) run(f.a + c);
      if (f.live && n - rose > 5000) fine = true;
      if (f.live && S.miss && n - rose > 60000) {
        S.miss = 0;
        save();
      }
      if (f.live && lost && n - rose > 2000) {
        lost = false;
        brief = 0;
        watch();
      }
    }
    if (f === cur && !f.live && covered() && old.el.loop && old.el.currentTime > old.b - old.a) {
      /* the next file does not start: go back in the one before, ahead of its fading out */
      old.el.currentTime = EARLY + JOIN;
      note('the one before again');
    }
    if (f !== cur || !f.live) return;
    if (old && pos() >= until) {
      off(old.el);
      old = null;
      plan();
    }
    if (nxt && !old) {
      if (!nxt.el) put(nxt);
      if (pos() >= nxt.a) return start(nxt);
    }
    if (e.ended) {
      if (!wanted()) rest();
      else if (f.b !== null && !flying && n - seen > 1500) make(false);
      return;
    }
    if (!e.paused && n - seen < 900) {
      doubt = 0;
      return;
    }
    const s = phone();
    if (document.hidden && e.paused && !e.error && s && s !== 'interrupted' && !mum && n - struck > 2000) {
      /* nobody has taken the sound: the headphones came off, and it must not go on through the speaker */
      doubt ||= n;
      if (n - doubt < 450) return void setTimeout(mind, 460 - (n - doubt));
      doubt = 0;
      note('paused outside the page');
      return watch('pause');
    }
    cut();
  }
  /* there it is */
  function alive() {
    const f = cur,
      n = stamp();
    if (pos() - f.a - f.c > 3 && n - sought > 2000) {
      /* the phone has started it again by itself, where it stopped a while ago */
      sought = n;
      resume();
      return;
    }
    f.live = f.heard = worked = true;
    spoilt = 0;
    if (brief < 3) lost = false;
    exact.clear(pend);
    doubt = 0;
    if (!old) rose = n;
    run(f.a + f.c);
    note('sound');
    if (old && until === Infinity) {
      until = pos() + 0.25;
      setTimeout(mind, 260);
    } else if (old?.el.paused) solo = true;
    for (const e of els)
      if (e !== f.el && e !== old?.el) {
        /* the quiet loop. If this start has silenced it, the phone plays one at a time */
        if (e._hum && e.paused && cutAt < at) solo = true;
        off(e);
      }
    watch();
    if (dirty) {
      dirty = false;
      touch();
    } else if (!old) plan();
  }
  /* the phone has taken the sound away */
  function cut() {
    const n = stamp();
    note(`cut after ${((n - rose) / 1000).toFixed(1)} s`);
    cur.live = false;
    brief = n - rose < 2000 ? brief + 1 : 0;
    cuts = [...cuts.filter(t => n - t < 120000), n];
    cutAt = n;
    doubt = 0;
    tries = 0;
    if (old) {
      if (until !== Infinity && pos() < until - 1.8) {
        nxt = cur; /* its layers can hardly be heard yet: go on with the old file */
        cur = old;
        cur.live = false;
        cur.c = cur.el.currentTime;
      } else off(old.el);
      old = null;
    }
    hold(1500, cur.a + cur.c);
    if (!document.hidden) {
      if (cuts.length > 2 && !told) {
        told = true;
        watch('often');
      }
      if (phone()) setTimeout(() => (mum = struck < n - 1500), 400);
    }
    again(QUICK);
  }
  /* the new file has not started yet, but the one before still plays */
  const covered = () => !!old && !old.el.paused;
  /* the phone does not let go of the sound. The app keeps trying, and a tap may help */
  function tell() {
    if (lost || document.hidden || covered()) return;
    lost = true;
    watch('lost');
  }
  function again(gaps) {
    exact.clear(pend);
    if (gaps === PATIENT && tries >= gaps.length && !document.hidden) {
      if (!worked) return giveUp();
      tell();
    }
    /* cut right after every start: that is a stutter, and worse than silence. So say it, slow down, and end it in time */
    if (brief > 8) return giveUp();
    if (brief > 2) tell();
    const calm = brief < 3 ? 0 : Math.min(3000 * 2 ** (brief - 3), document.hidden ? 4000 : 30000);
    pend = exact.set(
      () => {
        if (!used || own || !cur || cur.live || flying) return;
        if (document.hidden && !covered() && stamp() - Math.max(at, cutAt) > 600000) return giveUp();
        tries++;
        if (resume()) return;
        if (tries === 5) tell();
        again(gaps);
      },
      Math.max(calm, gaps[tries] ?? Math.min(30000, 5000 * 2 ** (tries - gaps.length))),
    );
  }
  /* start the sound again where the programme is now. Gives true if that is another file */
  function resume() {
    if (passed()) return true;
    const e = cur.el,
      /* the file before plays on and on: nothing is missing, so leave its element alone */
      stay = covered() && old.el.loop && cur.kind === 'next';
    tried = stamp();
    if (!e.paused) off(e);
    if (!stay && tries % 2 === 0 && tries > (cur.heard || !e.readyState ? 3 : 1)) move();
    else if (e.error) e.load();
    reach();
    push();
    if (tries < 5) exact.set(mind, 90);
    return false;
  }
  function giveUp() {
    exact.clear(pend);
    for (const e of els) off(e);
    lost = true;
    refused = !worked;
    note('gave up');
    watch('lost');
  }
  function rest() {
    if (own) return;
    const p = cur?.live && held === null ? cur.a + cur.el.currentTime : pos();
    own = true;
    lost = flying = false;
    job++;
    old = null;
    for (const t of [due, later]) clearTimeout(t);
    exact.clear(pend);
    clearInterval(poll);
    due = 0;
    for (const e of els || []) off(e);
    if (cur) cur.live = false;
    hold(Infinity, p);
    note('rest');
    watch();
  }

  /* ----- taps and the phone's own events ----- */
  /* media elements touched by a tap may start later on without one. The quiet loop fills the time until the file is there */
  function fresh() {
    for (const e of els || []) off(e);
    els = [0, 1].map(() => {
      const e = new Audio(quiet());
      e.setAttribute('playsinline', '');
      e._off = true;
      for (const t of ['playing', 'pause', 'ended', 'timeupdate'])
        e.addEventListener(t, () => cur && e === cur.el && !(t === 'pause' && e._off) && mind());
      e.addEventListener('error', () => bad(e));
      /* a place can only be looked up now */
      e.addEventListener('loadedmetadata', () => cur && e === cur.el && !cur.live && !own && reach());
      return e;
    });
    const [e] = els;
    e.loop = true;
    e.play().then(
      () => (e._hum = !e.paused),
      () => {},
    );
    els[1].load();
    old = null;
    if (nxt) nxt.el = null;
    if (!cur) return;
    const f = cur;
    cur = null;
    put(f);
    cur = f;
    f.live = false;
  }
  function unlock() {
    try {
      if (navigator.audioSession) navigator.audioSession.type = 'playback';
    } catch (_) {}
    const tap = !document.hidden && navigator.userActivation?.isActive !== false,
      renew = !els || (tap && lost);
    if (renew) fresh();
    const stuck = !own && !!cur && !cur.live && !flying && (renew || lost || cutAt > at);
    lost = false;
    brief = tries = 0;
    if (stuck) go();
    exact.ready();
    claim();
    return true;
  }
  function apply(late) {
    const k = S.bell.on && on && !mute ? myBell() + '|' + S.bell.every : '';
    if (k !== bellKey) {
      bellKey = k;
      soon = !late;
      if (late) first = pos() + S.bell.every;
    }
    touch();
    clearTimeout(warmT);
    if (!wanted()) warmT = setTimeout(warm, 400);
  }
  /* have the slow parts ready before they are needed */
  let warmT = 0;
  const warm = () =>
    work('warm', Object.keys(S.nature), [
      myBell(),
      ...(S.guide.type === 'bell' ? ['in', 'out', 'hold'].map(k => E0.small(S.f, k)) : []),
    ]);
  /* and find out how fast this phone is: the second run counts */
  async function prepare() {
    await warm();
    const q = { ...want(0), nat: Object.fromEntries(Object.keys(S.nature).map(k => [k, 0.3])), lv: [1] };
    for (let i = 0; i < 2 && !rate; i++) {
      const t = stamp();
      await work('mix', q, { from: 0, to: 20, own: [0, 20] });
      if (i) rate ||= 20000 / (stamp() - t);
    }
  }
  function away() {
    dark = cur?.live && !own ? { s: 0, t: Date.now(), due: 5000 } : null;
    note('screen off');
  }
  /* the screen is back. Tell if the sound had ended right when it went off */
  function home() {
    mind();
    const d = dark;
    dark = null;
    if (own || !wanted()) return '';
    note(`screen on, ${d ? d.s.toFixed(0) : '?'} s of sound meanwhile`);
    if (T.end && !T.remain()) return '';
    if (cur && !flying && !cur.live) {
      brief = 0;
      lost = false;
      go();
    }
    return d && Date.now() - d.t > 5000 && d.s < 1 ? 'both' : '';
  }
  /* pause was pressed outside the page: by a person, or by the browser because the phone has taken the sound */
  function asked(pause) {
    const n = stamp();
    note('pause from outside');
    if (own || !wanted() || (cur && !cur.live && !flying && n - Math.max(at, cutAt, tried) > 1500)) return pause();
    setTimeout(() => {
      if (own || !wanted()) return;
      /* nothing has happened to the sound: that was a person */
      if (cur?.live && !cur.el.paused && Math.max(at, cutAt, tried, struck) < n && n - rose > 1500) pause();
      else mind();
    }, 300);
  }
  /* play was pressed outside the page, or the phone gives the sound back */
  function nudge() {
    mind();
    if (!used || own || !wanted() || !cur || cur.live || flying) return false;
    if (!cur.el.paused && stamp() - Math.max(at, tried) < 1200) return true; /* it has only just been started */
    lost = false;
    tries = 0;
    if (!resume()) again(QUICK);
    return true;
  }
  navigator.audioSession?.addEventListener?.('statechange', () => {
    const gone = phone() === 'interrupted';
    if (gone) {
      struck = stamp();
      mum = false;
    }
    if (!used || own) return;
    note('phone');
    mind();
    if (!gone && cutAt > at) nudge();
  });

  return {
    pos,
    note,
    unlock,
    away,
    home,
    asked,
    nudge,
    touch,
    apply,
    prepare,
    play(level = 1) {
      unlock();
      note('play');
      on = true;
      lvl = level;
      apply();
      watch();
      return true;
    },
    stop() {
      note('stop');
      on = lost = false; /* the rhythm of the bell is kept: play then goes on at once with the same file */
      touch();
      watch();
    },
    level(v) {
      if (!on) return;
      lvl = v;
      touch();
    },
    hushBell(v) {
      mute = v;
      if (on) apply(!v);
      else bellKey = '';
    },
    cueOn: touch,
    cueCut: touch,
    cueEnd: touch,
    chime(n = 1, v = 1) {
      unlock();
      for (let i = 0; i < n; i++) calls.push([i * 4.2, myBell(), bellIn(v)]);
      touch();
    },
    /* silence while the dial is turned: two tones side by side would clash */
    tune(v) {
      v = v && on && S.tone.on;
      if (v === tuning) return;
      tuning = v;
      touch();
    },
    tick() {
      if (own) for (const e of els || []) if (!e.paused) off(e);
      mind();
      if (dark && Date.now() - dark.t > dark.due) {
        dark.due *= 2;
        note(`screen still off, ${dark.s.toFixed(0)} s of sound`);
      }
    },
    loud: () => (cur?.live && !own ? cur.loud[Math.floor(cur.el.currentTime / E0.STEP)] || 0 : 0),
    yield() {
      if (!used || own) return;
      watch('pause');
      rest();
    },
    on: fn => {
      watch = fn;
    },
    /* hand everything over to the live engine, inside a tap */
    leave() {
      const p = pos();
      rest();
      used = false;
      run(p);
      return { on, lvl, mute };
    },
    get used() {
      return used;
    },
    set used(v) {
      if (used === v) return;
      if (!v) rest();
      used = v;
      v ? hold(Infinity) : run();
    },
    /* files get nowhere on this phone: they never play, or are cut at once every time */
    get broken() {
      return refused || (lost && brief > 2 && !fine);
    },
    get playing() {
      return on;
    },
    get wanted() {
      return wanted();
    },
    get lost() {
      return lost;
    },
    get slow() {
      return on && !own && !cur?.live && !lost && stamp() - Math.max(at, cutAt) > 900;
    },
  };
})();

/* ----- one set of controls for both ----- */
const A = (() => {
  const now = () => (Tape.used ? Tape : Live),
    both = {};
  for (const k of ['stop', 'apply', 'level', 'hushBell', 'cueOn', 'cueCut', 'cueEnd', 'away', 'home', 'asked', 'note'])
    both[k] = (...a) => now()[k](...a);
  /* files get nowhere on this phone: the next tap goes on with the live engine */
  function change() {
    if (!Tape.used || !Tape.broken) return;
    const { on, lvl, mute } = Tape.leave();
    standIn = true;
    Live.unlock();
    Live.hushBell(mute);
    if (on) Live.play(lvl, 0.5);
    if (X && !X.over && !X.paused) {
      Live.cueOn();
      X.off = null;
    }
    if (T.end) T.book();
  }
  for (const k of ['unlock', 'play', 'chime'])
    both[k] = (...a) => {
      change();
      return now()[k](...a);
    };
  /* single sounds and the dial are always live */
  for (const k of ['strike', 'cuePhase', 'cueBell', 'pump', 'probe']) both[k] = Live[k];
  const turning = () => Tape.used && Live.ctx?.state === 'running' && Tape.tune(true);
  return Object.defineProperties(
    {
      ...both,
      /* a tap on the tuner */
      ready: () => Live.unlock(),
      humOn() {
        Live.humOn();
        turning();
      },
      humTo() {
        Live.humTo();
        turning();
      },
      humOff() {
        Live.humOff();
        if (Tape.used) Tape.tune(false);
      },
      loud: () => Math.max(Live.loud(), Tape.used ? Tape.loud() : 0),
      prepare() {
        if (Tape.used) Tape.prepare();
        Live.prepare(!Tape.used);
      },
      /* after the sound check */
      settle(ok) {
        const way = Live.settle(ok);
        Tape.used = apple && S.file;
        return way;
      },
      nudge: Tape.nudge,
      yield() {
        Tape.yield();
        Live.yield();
      },
      /* the sleep timer has changed: in a file its fade is mixed in */
      timed() {
        if (Tape.used) Tape.touch();
      },
      /* a practice goes by this clock, ms */
      clock: () => Tape.pos() * 1000,
      tick() {
        if (Tape.used) {
          Tape.tick();
          T.check();
        }
        Live.tick();
      },
      on(fn) {
        Live.on(fn);
        Tape.on(fn);
      },
    },
    Object.fromEntries([
      ...['playing', 'wanted', 'lost', 'slow'].map(k => [k, { get: () => now()[k] }]),
      ['ctx', { get: () => (Tape.used ? null : Live.ctx) }],
      ['timerG', { get: () => Live.timerG }],
    ]),
  );
})();

/* ---------- sleep timer ----------
   The fade is written into the audio clock up front, so it still happens if the phone freezes this page.
   Its volume follows from the time left alone, so after a phone call or a pause it goes on down from there. */
const T = {
  end: 0,
  left: 0,
  total: 0,
  ctxEnd: 0,
  done: () => {},
  /* start a new timer */
  set(sec) {
    T.run(sec, sec);
  },
  /* carry on with the time that was left */
  run(left = T.remain(), total = T.total) {
    T.left = left;
    T.total = total;
    T.end = Date.now() + left * 1000;
    T.book();
  },
  remain() {
    return T.end ? Math.max(0, (T.end - Date.now()) / 1000) : T.left;
  },
  book() {
    const g = T.freeze();
    if (!g) return;
    const now = A.ctx.currentTime,
      left = T.remain(),
      fade = Math.min(S.fade * 60, T.total * 0.9),
      vol = x => Math.min(1, x / fade) ** 1.8,
      from = now + left - fade,
      near = Math.min(2, left);
    /* get to the right volume within 2 seconds, then follow the curve */
    g.linearRampToValueAtTime(vol(left - near), now + near);
    if (from > now + near) g.setValueAtTime(1, from);
    for (let i = 1; i <= 24; i++) {
      const t = from + (fade * i) / 24;
      if (t > now + near) g.linearRampToValueAtTime((1 - i / 24) ** 1.8, t);
    }
    T.ctxEnd = now + left;
  },
  /* drop the booked fade and stay at the volume it has reached */
  freeze() {
    A.timed();
    if (!A.ctx) return null;
    const g = A.timerG.gain,
      v = g.value;
    g.cancelScheduledValues(0);
    g.setValueAtTime(v, A.ctx.currentTime);
    return g;
  },
  hold() {
    T.left = T.remain();
    T.end = 0;
    T.freeze();
  },
  clear() {
    T.end = 0;
    T.left = 0;
    T.open();
  },
  open() {
    T.freeze()?.linearRampToValueAtTime(1, A.ctx.currentTime + 1.2);
  },
  check() {
    if (!T.end) return;
    const left = (T.end - Date.now()) / 1000;
    if (left <= 0) {
      T.end = 0;
      T.left = 0;
      T.done();
    } else if (A.ctx && A.ctx.state === 'running' && Math.abs(A.ctx.currentTime + left - T.ctxEnd) > 1.5) T.book();
  },
};

/* ---------- screens ---------- */
let tab = 'today',
  X = null,
  D = null,
  drag = false,
  nightOn = false,
  daySel = -1,
  hero = null;
const root = document.documentElement,
  dlg = $('#dlg'),
  vis = { hero: true, bowl: false };
const chip = (attr, label, on) => `<button class="chip" ${attr} aria-pressed="${!!on}">${label}</button>`;
const tags = (p, n = 9) =>
  `<span class="tags">${p.fx
    .slice(0, n)
    .map(
      f =>
        `<span class="tag${f.hot ? ' hot' : ''}">${ic(f.d, 14)}<span class="vh">${f.d === 'up' ? 'เพิ่ม' : 'ลด'}</span>${f.t}</span>`,
    )
    .join('')}</span>`;
const amount = (p, v) => v + (p.unit === 'round' ? ' รอบ' : ' นาที');
const txt = (el, s) => {
  if (el._t !== s) {
    el._t = s;
    el.textContent = s;
  }
};
let toastT = 0;
const toast = (s, ms = 2600) => {
  const e = $('#toast');
  e.textContent = s;
  e.classList.add('on');
  clearTimeout(toastT);
  toastT = setTimeout(() => e.classList.remove('on'), ms);
};
const tint = c => {
  $('meta[name=theme-color]').content = c;
};
const cover = () => {
  const on = !!X || nightOn;
  root.classList.toggle('over', on);
  $('#app').inert = $('#dock').inert = on;
  tint(nightOn ? '#000000' : '#0d070c');
  track();
};
/* focus goes back to the button that opened a screen; lists are drawn again meanwhile, so look for its twin */
let opener = null;
const refocus = () => {
  const o = opener,
    twin = b => ['act', 'id', 'm'].every(k => b.dataset[k] === o.dataset[k]);
  (!o || o.isConnected ? o : $$('#app [data-act]').find(twin))?.focus({ preventScroll: true });
};

/* ----- today ----- */
function planText(m) {
  if (!m.chain) return m.d;
  return (
    m.d + (hasMix() ? ' แล้วฟัง' + mixName() + 'ต่อ' + (S.timer ? ' ปิดเองใน ' + S.timer + ' นาที' : '') : ' แล้วจอมืดให้หลับต่อ')
  );
}
function row(p, { title = p.n, text = p.d + ' · ' + amount(p, opts(p).val), show = true, moment = '' } = {}) {
  const m = moment ? ` data-m="${moment}"` : '',
    safe = p.g !== 'power';
  return `<div class="row"><button class="open" data-act="info" data-id="${p.id}"${m}><canvas class="med" data-med="${p.id}" aria-hidden="true"></canvas><span><b>${title}</b><span class="d">${esc(text)}</span>${show ? tags(p, 2) : ''}</span></button><button class="pl" data-act="${safe ? 'start' : 'info'}" data-id="${p.id}"${m} aria-label="${safe ? 'เริ่ม' : 'อ่านข้อควรระวังก่อนเริ่ม'} ${title}">${ic('play', 20)}</button></div>`;
}
function rToday() {
  const h = hourNow(),
    i = Math.max(
      0,
      MOMENTS.findIndex(m => h >= m.from && h < m.to),
    ),
    m = MOMENTS[i],
    p = BY[m.p];
  hero = { m, p, pl: lay((p.seq ? p : BY.coh).seq()) };
  $('#heroWhen').textContent = 'ตอนนี้ ' + clock(new Date());
  $('#h-today').textContent = m.n;
  $('#heroSub').textContent = planText(m);
  const go = $('#heroGo');
  go.dataset.id = m.id;
  go.innerHTML = ic('play', 22) + 'เริ่ม ' + p.n;
  const rest = [1, 2, 3, 4].map(k => MOMENTS[(i + k) % 5]);
  $('#moments').innerHTML = rest
    .map(x => row(BY[x.p], { title: x.n, text: planText(x), show: false, moment: x.id }))
    .join('');
  medals($('#moments'));
  rWeek();
}
const DAY = ['อา.', 'จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.'],
  DAYF = ['อาทิตย์', 'จันทร์', 'อังคาร', 'พุธ', 'พฤหัสบดี', 'ศุกร์', 'เสาร์'];
const minutes = v => (v < 1 && v > 0 ? 'ไม่ถึง 1' : String(Math.round(v)));
function rWeek() {
  const d = [];
  for (let i = 6; i >= 0; i--) {
    const x = new Date();
    x.setHours(12, 0, 0, 0);
    x.setDate(x.getDate() - i);
    d.push({ x, v: S.log[dayKey(x)] || 0 });
  }
  const top = Math.max(10, ...d.map(o => o.v)),
    sum = d.reduce((a, o) => a + o.v, 0),
    n = d.filter(o => o.v > 0).length,
    big = d.reduce((a, o, i) => (o.v > d[a].v ? i : a), 0);
  const o = d[daySel];
  $('#weekSum').textContent = !sum
    ? 'ยังไม่มีบันทึก ฝึกจบครั้งแรกแล้วจำนวนนาทีจะขึ้นตรงนี้'
    : o
      ? `วัน${DAYF[o.x.getDay()]}ที่ ${o.x.getDate()} ฝึก ${o.v ? minutes(o.v) : 0} นาที`
      : `รวม ${minutes(sum)} นาที ใน ${n} วัน`;
  $('#week').hidden = !sum;
  $('#bars').innerHTML = d
    .map(
      (o, i) =>
        `<button data-act="day" data-i="${i}" aria-pressed="${i === daySel}" aria-label="วัน${DAYF[o.x.getDay()]}ที่ ${o.x.getDate()} ${o.v ? minutes(o.v) : 0} นาที">${o.v && (i === 6 || i === big || i === daySel) ? `<span>${o.v < 1 ? '<1' : Math.round(o.v)}</span>` : ''}<i style="height:${o.v ? Math.max(5, (o.v / top) * 74).toFixed(0) : 0}px"></i></button>`,
    )
    .join('');
  $('#days').innerHTML = d
    .map((o, i) => `<span class="${i === 6 ? 'now' : ''}">${i === 6 ? 'วันนี้' : DAY[o.x.getDay()]}</span>`)
    .join('');
}

/* ----- breathe ----- */
function rBreathe() {
  $('#filters').innerHTML = GOALS.map(([k, n]) => chip(`data-act="goal" data-id="${k}"`, n, S.goal === k)).join('');
  const g = GOALS.find(x => x[0] === S.goal);
  $('#why').hidden = !g[2];
  $('#why').textContent = g[2];
  $('#protos').innerHTML =
    S.goal === 'all'
      ? GROUPS.map(
          ([k, n, d]) =>
            `<section class="grp"><h2>${n}</h2><p>${d}</p><div class="rows">${PROTO.filter(p => p.g === k)
              .map(p => row(p))
              .join('')}</div></section>`,
        ).join('')
      : `<div class="rows">${PROTO.filter(p => p.fit.includes(S.goal))
          .sort((a, b) => b.ev - a.ev)
          .map(p => row(p))
          .join('')}</div>`;
  medals($('#protos'));
}

/* ----- sound ----- */
const RANGE = {
  'r-bellvol': [() => S.bell.vol, v => (S.bell.vol = v), v => Math.round(v * 100) + '%'],
  'r-bellsoft': [
    () => S.bell.soft,
    v => (S.bell.soft = Math.round(v * 10) / 10),
    v => (v < 0.25 ? 'ใส' : v < 0.65 ? 'กลาง' : 'นุ่ม'),
  ],
  'r-tonevol': [() => S.tone.vol, v => (S.tone.vol = v), v => Math.round(v * 100) + '%'],
  'r-warm': [
    () => S.tone.warm,
    v => (S.tone.warm = Math.round(v * 20) / 20),
    v => (v < 0.15 ? 'บริสุทธิ์' : v < 0.6 ? 'กลาง' : 'อุ่น'),
  ],
  'r-beat': [
    () => Math.log(S.tone.beat / 0.5) / Math.log(80),
    v => (S.tone.beat = Math.round(5 * 80 ** v) / 10),
    () => S.tone.beat.toFixed(1) + ' Hz',
  ],
  'r-guide': [() => S.guide.vol, v => (S.guide.vol = v), v => Math.round(v * 100) + '%'],
  'r-bg': [() => S.bg, v => (S.bg = v), v => Math.round(v * 100) + '%'],
};
const band = b => (b < 4 ? 'Delta' : b < 8 ? 'Theta' : b < 13 ? 'Alpha' : b < 30 ? 'Beta' : 'Gamma');
function paint(el) {
  const v = el.value / 100,
    o = el.nextElementSibling;
  el.style.setProperty('--p', el.value + '%');
  const r = RANGE[el.id];
  const s = r ? r[2](r[0]()) : Math.round(v * 100) + '%';
  o.textContent = s;
  el.setAttribute('aria-valuetext', s);
}
const slide = (id, label, attr = '') =>
  `<div class="fld"><label for="${id}">${label}</label><input type="range" id="${id}" min="0" max="100" ${attr}><output></output></div>`;
function buildSound() {
  $('#presets').innerHTML = PRESET.map(([f]) => chip(`data-act="preset" data-f="${f}"`, hzText(f))).join('');
  $('#bellType').innerHTML = BELL.map(([k, n]) => chip(`data-act="belltype" data-k="${k}"`, n)).join('');
  $('#bellEvery').innerHTML = EVERY.map(([k, n]) => chip(`data-act="every" data-k="${k}"`, n)).join('');
  $('#toneType').innerHTML = TONE.map(([k, n]) => chip(`data-act="tonetype" data-k="${k}"`, n)).join('');
  $('#toneOct').innerHTML = [-1, 0, 1].map(k => chip(`data-act="oct" data-k="${k}"`, '')).join('');
  $('#tiles').innerHTML = NAT.map(
    ([k, n]) =>
      `<button data-act="nat" data-k="${k}" aria-pressed="false"><svg class="i" width="28" height="28" aria-hidden="true"><use href="#n-${k}"/></svg>${n}</button>`,
  ).join('');
}
const sceneChips = () =>
  [...S.saved, ...SCENES].map(x => chip(`data-act="scene" data-id="${esc(x.id)}"`, esc(x.n), scene() === x)).join('');
const NOTE = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
/* the number field is as wide as its digits; while the dial turns it only grows, so the unit does not jump */
let hzW = 0;
const hzFit = () => {
  const e = $('#hz'),
    m = $('#hzm');
  m.textContent = e.value || '0';
  const w = m.offsetWidth + 6;
  if (!w || w === 6) return;
  hzW = drag ? Math.max(hzW, w) : w;
  e.style.width = hzW + 'px';
};
function syncF() {
  const f = S.f,
    n = 69 + 12 * Math.log2(f / 440),
    r = Math.round(n),
    c = Math.round((n - r) * 100),
    hz = $('#hz');
  if (document.activeElement !== hz) hz.value = hzText(f);
  hzFit();
  txt(
    $('#pitch'),
    `ใกล้โน้ต ${NOTE[r % 12]}${Math.floor(r / 12) - 1}${c ? ` ${c > 0 ? 'สูงกว่า' : 'ต่ำกว่า'} ${Math.abs(c)} เซนต์` : ' พอดี'}`,
  );
  const el = $('#ruler');
  el.setAttribute('aria-valuenow', f);
  el.setAttribute('aria-valuetext', hzText(f) + ' เฮิรตซ์');
  if (tab === 'sound') drawRuler(el.firstElementChild, f);
  for (const b of $('#presets').children) b.setAttribute('aria-pressed', +b.dataset.f === f);
  const p = PRESET.find(x => x[0] === f);
  txt(
    $('#hzinfo'),
    p
      ? p[1]
      : f < 60
        ? 'ต่ำมาก ลำโพงมือถือแทบไม่ออกเสียง ใช้หูฟังหรือลำโพงที่มีเสียงทุ้ม'
        : f < 200
          ? 'ลำโพงมือถือให้เสียงช่วงนี้ได้เบา ใส่หูฟังหรือต่อลำโพงจะได้ยินเต็มกว่า'
          : f > 1100
            ? 'สูงและแหลม ลดระดับเสียงก่อนใช้นานๆ'
            : 'ยังไม่มีงานวิจัยยืนยันว่าความถี่ใดดีที่สุด เลือกเสียงที่ฟังแล้วตัวผ่อนลง',
  );
  const t = S.tone,
    g = f * 2 ** t.oct;
  $$('#toneOct button').forEach(b => {
    const k = +b.dataset.k;
    b.textContent = hzText(f * 2 ** k) + ' Hz';
    b.setAttribute('aria-pressed', k === t.oct);
  });
  txt(
    $('#toneSum'),
    t.on
      ? hzText(g) + ' Hz' + (t.type === 'drone' ? ' ต่อเนื่อง' : ' จังหวะ ' + t.beat.toFixed(1) + ' Hz ' + band(t.beat))
      : 'เสียงครางต่อเนื่องตามความถี่ที่จูน',
  );
  txt(
    $('#toneHint'),
    t.type === 'binaural'
      ? `ใส่หูฟังสองข้าง หูซ้าย ${hzText(g)} หูขวา ${hzText(g + t.beat)} Hz งานวิจัยเรื่องปรับคลื่นสมองยังไม่ลงตัว`
      : t.type === 'pulse'
        ? 'ฟังผ่านลำโพงได้ เสียงดังเบาวนตามจังหวะที่ตั้ง'
        : g < 200
          ? 'ฟังจากลำโพงมือถือแล้วเบา ให้เพิ่มความอุ่นหรือใส่หูฟัง'
          : 'โทนเดียวนิ่งๆ ใช้รองพื้นเสียงธรรมชาติได้ดี',
  );
  txt(
    $('#bellSum'),
    S.bell.on
      ? `${BELLN[S.bell.type]} ${hzText(f)} Hz ทุก ${EVERY.find(x => x[0] === S.bell.every)[1]}`
      : 'ตีเป็นช่วงตามความถี่ที่จูน',
  );
}
function syncSound() {
  $('#scenes').innerHTML = sceneChips();
  for (const [k, id] of [
    ['bell', '#b-bell'],
    ['tone', '#b-tone'],
  ]) {
    $(id).classList.toggle('on', S[k].on);
    $(id + ' .sw').setAttribute('aria-checked', S[k].on);
  }
  const sel = (id, v) => {
    for (const b of $(id).children) b.setAttribute('aria-pressed', b.dataset.k === String(v));
  };
  sel('#bellType', S.bell.type);
  sel('#bellEvery', S.bell.every);
  sel('#toneType', S.tone.type);
  $('#beatBox').hidden = S.tone.type === 'drone';
  const on = Object.keys(S.nature);
  $('#b-nature').classList.toggle('on', on.length > 0);
  for (const b of $('#tiles').children) b.setAttribute('aria-pressed', b.dataset.k in S.nature);
  $('#natSum').textContent = on.length ? 'เปิดอยู่ ' + on.length + ' เสียง ผสมกันได้' : 'แตะเพื่อเปิด ผสมได้หลายเสียง';
  const box = $('#natLv'),
    key = on.join();
  if (box.dataset.k !== key) {
    box.dataset.k = key;
    box.innerHTML = NAT.filter(([k]) => k in S.nature)
      .map(([k, n]) => slide('lv-' + k, n, `data-nat="${k}"`))
      .join('');
  }
  for (const e of $$('#natLv input')) {
    e.value = S.nature[e.dataset.nat] * 100;
    paint(e);
  }
  syncRanges();
  syncF();
}
function syncRanges(r = document) {
  for (const id in RANGE) {
    const e = r.querySelector('#' + id);
    if (e) {
      e.value = Math.round(RANGE[id][0]() * 100);
      paint(e);
    }
  }
}

/* ----- player bar ----- */
const stalled = () => A.playing && A.lost && !document.hidden;
function sync() {
  const on = A.playing,
    lost = stalled();
  const b = $('#pp'),
    what = on && !lost ? 'หยุดเสียง' : 'เล่นเสียง';
  if (b.getAttribute('aria-label') !== what) {
    b.setAttribute('aria-label', what);
    b.innerHTML = ic(on && !lost ? 'pause' : 'play', 26);
  }
  txt($('#pt'), mixName() || 'ยังไม่ได้เลือกเสียง');
  txt($('#nPlay'), what);
  beat();
  media();
}
function beat() {
  /* once a second */
  const on = A.playing,
    left = T.remain(),
    run = T.end > 0;
  txt(
    $('#ps'),
    stalled()
      ? 'เสียงถูกขัดจังหวะ แตะเล่นอีกครั้ง'
      : A.slow
        ? 'กำลังเริ่มเสียง'
        : on
          ? run
            ? 'ปิดเองเวลา ' + clock(new Date(T.end))
            : 'เล่นต่อเนื่อง ไม่ปิดเอง'
          : left > 0
            ? 'พักไว้'
            : hasMix()
              ? 'แตะเพื่อเล่น'
              : 'แตะเพื่อเลือกเสียง',
  );
  txt($('#ptx'), left > 0 ? mmss(left) : S.timer ? S.timer + ' นาที' : 'ไม่ปิด');
  $('#ptimer').classList.toggle('run', run);
  $('#ptimer').setAttribute(
    'aria-label',
    run ? 'ตั้งเวลาปิด เหลือ ' + span(left) : 'ตั้งเวลาปิด ตอนนี้ ' + (S.timer ? S.timer + ' นาที' : 'ไม่ปิดเอง'),
  );
  if (nightOn) nTick();
  const c = $('#dlgClose');
  if (c) c.textContent = closing();
}
const closing = () =>
  T.end && !X
    ? `จะเงียบสนิทเวลา ${clock(new Date(T.end))} อีก ${mmss(T.remain())}`
    : S.timer
      ? `เริ่มนับเมื่อกดเล่น แล้วปิดเองใน ${S.timer} นาที`
      : 'เล่นต่อเนื่องจนกว่าจะกดหยุดเอง';
let shown = '';
function media() {
  const m = navigator.mediaSession,
    title = X ? X.p.n : mixName() || 'นิ่ง';
  if (!m || !window.MediaMetadata) return;
  try {
    if (title !== shown) {
      /* each new card loads the picture again */
      const art = $('link[rel=apple-touch-icon]');
      m.metadata = new MediaMetadata({
        title,
        artist: 'นิ่ง',
        artwork: art ? [{ src: art.href, sizes: '180x180', type: 'image/png' }] : [],
      });
      shown = title;
    }
    m.playbackState = X ? (X.paused ? 'paused' : 'playing') : A.playing ? 'playing' : 'paused';
  } catch (_) {}
}

function playMix() {
  if (!hasMix()) {
    go('sound');
    toast('เลือกเสียงอย่างน้อยหนึ่งอย่างก่อน');
    return;
  }
  A.play(1, 0.5);
  if (T.remain() > 0) T.run();
  else if (S.timer) T.set(S.timer * 60);
  else T.clear();
  sync();
}
function pauseMix() {
  T.hold();
  A.stop(0.2);
  sync();
}
const toggle = () => (A.playing && !stalled() ? pauseMix() : playMix());
/* after switching any layer: what you turn on, you hear */
function changed(started) {
  if (started && !A.playing) {
    save();
    syncSound();
    playMix();
    return;
  }
  if (A.playing && !hasMix()) pauseMix();
  else A.apply();
  save();
  syncSound();
  sync();
}
T.done = () => {
  A.stop(0.03);
  if (nightOn) {
    $('#night').classList.add('done');
    $('#nLeft').textContent = 'ปิดเสียงแล้ว หลับสบาย';
    setTimeout(() => {
      if (!A.playing) wake(false);
    }, 15000);
  }
  if (X && X.over) closeSession(false);
  sync();
};
/* pause from the lock screen or the headphones */
const pauseAny = () => (X ? !X.paused && sPause() : pauseMix());
/* the phone keeps the sound off. A practice goes on by the picture, and a tap anywhere brings its sound back */
function silenced() {
  if (document.hidden || !A.lost) return;
  if (X && !X.over && !X.paused) {
    byTap();
    return toast('เครื่องตัดเสียง ฝึกต่อตามภาพได้เลย แตะกลางจอหนึ่งครั้งเพื่อเปิดเสียง', 8000);
  }
  toast('เครื่องหยุดเสียงไว้ ถ้าเป็นซ้ำ ลองปิดแอปหรือแท็บ\u200bอื่นที่ใช้เสียง แล้วแตะเล่นอีกครั้ง', 8000);
}
A.on(e => {
  if (e === 'pause') pauseAny();
  sync();
  if (e === 'lost') silenced();
  if (e === 'often') toast('เครื่องตัดเสียงเป็นระยะ แอปเปิดเสียงกลับให้เอง ถ้าเป็นบ่อย ลองปิดแอปหรือแท็บ\u200bอื่นที่ใช้เสียง', 8000);
});

/* keep the screen on during practice and on the night screen */
let lockObj = null,
  lockWant = false;
async function wake(v) {
  lockWant = v;
  let held = true;
  try {
    if (v && !lockObj) {
      const l = await navigator.wakeLock.request('screen');
      if (!lockWant) {
        l.release();
        return;
      }
      lockObj = l;
      l.addEventListener('release', () => {
        if (lockObj === l) lockObj = null;
      });
    } else if (!v && lockObj) {
      const l = lockObj;
      lockObj = null;
      await l.release();
    }
  } catch (_) {
    held = false;
  }
  /* older phones and embedded pages may refuse: then say so on the night screen */
  if (v) $('#nTip').hidden = held;
}

/* ----- night screen ----- */
let napT = 0;
function peek() {
  const n = $('#night');
  n.classList.add('awake');
  clearTimeout(napT);
  napT = setTimeout(() => n.classList.remove('awake'), 5000);
}
function nTick() {
  const d = new Date(),
    m = d.getMinutes();
  txt($('#nClock'), clock(d));
  if (!$('#night').classList.contains('done'))
    txt(
      $('#nLeft'),
      A.playing && !stalled()
        ? T.end
          ? 'ปิดเสียงใน ' + (T.remain() > 60 ? Math.ceil(T.remain() / 60) + ' นาที' : 'ไม่ถึงนาที')
          : 'เล่นต่อเนื่อง'
        : 'ไม่มีเสียงเล่นอยู่',
    );
  $('#nWrap').style.transform = `translate(${(((m * 7) % 5) - 2) * 9}px,${(((m * 3) % 7) - 3) * 16}px)`;
}
function openNight() {
  nightOn = true;
  const n = $('#night');
  n.classList.remove('done');
  n.hidden = false;
  cover();
  n.focus({ preventScroll: true });
  wake(true);
  nTick();
  peek();
  sync();
}
function closeNight() {
  nightOn = false;
  $('#night').hidden = true;
  cover();
  wake(false);
  rToday();
  refocus();
  kick();
}

/* ----- practice ----- */
const LEAD = 4;
function makePlan(p, s) {
  if (p.kind === 'sit') {
    const total = s.val * 60,
      ev = [{ t: 0, bell: 1 }];
    if (s.gap) for (let t = s.gap * 60; t < total - 20; t += s.gap * 60) ev.push({ t, bell: 0.75 });
    return { total, ev };
  }
  if (p.kind === 'scan') {
    const total = s.val * 60,
      sum = SCAN.reduce((a, x) => a + x[2], 0);
    let t = 0;
    const steps = SCAN.map(([n, h, w], i) => {
      const o = { t, n, h };
      t += (w / sum) * total;
      if (s.chain && i === SCAN.length - 1) {
        o.n = 'หลับได้เลย';
        o.h = 'ไม่ต้องลุก เสียงจะเบาลงเอง';
      }
      return o;
    });
    return { total, steps, ev: steps.map((x, i) => ({ t: x.t, bell: i ? 0.5 : 0.8 })) };
  }
  const seq = p.seq(),
    sum = seq.reduce((a, x) => a + x.s, 0),
    pl = lay(seq, p.bpm ? 60 / s.bpm / sum : s.pace),
    n = p.unit === 'round' ? s.val : Math.max(1, Math.round((s.val * 60) / pl.len)),
    ev = [];
  for (let r = 0; r < n; r++) for (const x of pl.c) ev.push({ t: r * pl.len + x.at, x });
  return { ...pl, n, total: n * pl.len, ev };
}
const sNow = () => (X.paused ? X.at : (A.clock() - X.t0) / 1000);
function begin(p, s) {
  if (dlg.open) dlg.close();
  if (X) return;
  const was = A.playing,
    left = T.remain();
  A.unlock();
  A.hushBell(true);
  X = {
    p,
    s,
    pl: makePlan(p, s),
    t0: A.clock() + LEAD * 1000,
    paused: false,
    over: false,
    was,
    left,
    total: T.total,
    off: null,
    next: 0,
    said: -1,
    ringAt: -99,
  };
  if (was) A.level(S.bg, 0.8);
  else if (hasMix() && S.bg > 0) A.play(S.bg, 1);
  if (s.chain && S.timer) T.set(LEAD + X.pl.total + S.timer * 60);
  else {
    T.hold();
    T.open();
  }
  A.cueOn();
  if (!p.kind) A.chime(1, 0.5);
  if (p.kind !== 'sit') say('เตรียมตัว'); /* spoken inside the tap, or iOS keeps the voice off */
  $('#sEnd').hidden = true;
  $('#session').hidden = false;
  $('#sName').textContent = p.n;
  $('#sPause').innerHTML = ic('pause', 34);
  cover();
  wake(true);
  X.timer = setInterval(sTick, 200);
  sTick();
  sync();
  kick();
  $('#session').focus({ preventScroll: true });
}
function sTick() {
  if (!X || X.over) return;
  if (X.paused) return;
  const t = sNow(),
    c = A.ctx;
  if (c && c.state === 'running') {
    const off = c.currentTime - t;
    if (X.off === null || c !== X.c || Math.abs(off - X.off) > 0.5) {
      if (X.off !== null) {
        A.cueCut();
        A.cueOn();
      }
      X.c = c;
      X.off = off;
      X.next = X.pl.ev.findIndex(e => e.t >= t - 0.03);
      if (X.next < 0) X.next = X.pl.ev.length;
    }
    const far = t + (document.hidden ? 150 : 8);
    for (let e; (e = X.pl.ev[X.next]) && e.t < far; X.next++) {
      if (e.x) A.cuePhase(e.x, X.off + e.t, e.x.len, X.p.drum);
      else A.cueBell(X.off + e.t, e.bell);
    }
  }
  sText(t);
  if (t >= X.pl.total) sDone();
}
const SAY = { in: 'เข้า', sip: 'เพิ่ม', hold: 'กลั้น', out: 'ออก', rest: 'พัก' };
function say(s) {
  if (!S.guide.voice || !window.speechSynthesis) return;
  try {
    const u = new SpeechSynthesisUtterance(s),
      v = speechSynthesis.getVoices().find(v => /^th/i.test(v.lang));
    u.lang = 'th-TH';
    if (v) u.voice = v;
    u.rate = 0.85;
    u.volume = Math.min(1, 0.4 + S.guide.vol * 0.6);
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  } catch (_) {}
}
const ms = s => {
  s = Math.max(0, Math.ceil(s - 1e-6));
  return ((s / 60) | 0) + ':' + p2(s % 60);
};
function sText(t) {
  const { p, pl } = X,
    left = pl.total - Math.max(0, t);
  let side = '',
    ph = '',
    num = '',
    hint = '',
    a = ms(left),
    al = 'เหลือ',
    b = '',
    bl = '';
  if (p.kind === 'sit') {
    const nx = pl.ev.find(e => e.t > t + 0.05),
      pv = pl.ev.filter(e => e.t <= t).pop();
    X.ringAt = pv ? pv.t : -99;
    side = t < 0 ? '' : 'เหลือ';
    num = t < 0 ? '' : ms(left);
    ph = t < 0 ? 'เตรียมตัว' : '';
    hint = t < 0 ? 'นั่งให้สบาย หลังตรง' : t < 60 ? 'รู้ลมหายใจเข้าออก ไม่ต้องบังคับ' : '';
    a = ms(Math.max(0, t));
    al = 'ผ่านไป';
    b = nx ? ms(nx.t - Math.max(0, t)) : ms(left);
    bl = nx ? 'ระฆังถัดไป' : 'ระฆังจบ';
  } else if (p.kind === 'scan') {
    let i = 0;
    while (i < pl.steps.length - 1 && pl.steps[i + 1].t <= t) i++;
    X.step = i;
    ph = t < 0 ? 'เตรียมตัว' : pl.steps[i].n;
    hint = pl.steps[i].h;
    b = i + 1 + '/' + pl.steps.length;
    bl = 'ส่วน';
    if (t >= 0 && X.said !== i) {
      X.said = i;
      say(pl.steps[i].n + ' ' + pl.steps[i].h);
    }
  } else if (t < 0) {
    ph = 'เตรียมตัว';
    num = String(Math.min(3, Math.ceil(-t)));
    hint = pl.c[0].side ? `เริ่มทางซ้าย ${pl.c[0].h}` : 'หายใจออกให้หมดก่อน';
    b = '1/' + pl.n;
    bl = 'รอบ';
    X.lung = 0.0;
    X.u = 0;
  } else {
    const r = Math.min(pl.n - 1, Math.floor(t / pl.len)),
      u = Math.min(pl.len - 1e-4, t - r * pl.len),
      { i, x, v, level } = at(pl, u);
    X.lung = level;
    X.u = u;
    b = r + 1 + '/' + pl.n;
    bl = 'รอบ';
    hint = x.h || '';
    if (x.q) {
      ph = x.q;
      if (pl.c.some(y => y.q !== x.q)) {
        let n = 0;
        for (let j = i; j < pl.c.length && pl.c[j].q === x.q; j++) n += pl.c[j].c || 0;
        num = String(n);
      } else ph = PHASE[x.k];
    } else {
      ph = x.lab || PHASE[x.k];
      num = p.bpm ? '' : String(Math.max(1, Math.ceil(x.s * (1 - v) - 0.001)));
      side = x.side ? 'รูจมูก' + x.side : '';
    }
    const id = r * pl.c.length + i;
    if (id !== X.said) {
      const pv = X.said;
      X.said = id;
      if (!x.q) say(SAY[x.k] + (x.side || ''));
      else if (pv < 0 || pl.c[(i || pl.c.length) - 1].q !== x.q) say(x.q);
    }
  }
  txt($('#sSide'), side);
  txt($('#sPhase'), ph);
  txt($('#sCount'), num);
  txt($('#sHint'), hint);
  txt($('#sLeft'), a);
  txt($('#sLeftL'), al);
  txt($('#sRound'), b);
  txt($('#sRoundL'), bl);
}
function sDraw(time) {
  const t = sNow(),
    { p, pl } = X,
    cv = $('#cv');
  if (!X.paused) sText(t);
  if (p.kind === 'sit') drawSit(cv, Math.max(0, t) / pl.total, t - X.ringAt);
  else if (p.kind === 'scan') drawScan(cv, Math.max(0, t) / pl.total, X.step || 0, pl.steps.length);
  else drawBreath(cv, p, pl, X.u || 0, X.lung || 0, time);
}
function sPause() {
  if (!X || X.over) return;
  if (!X.paused) {
    X.at = sNow();
    X.paused = true;
    A.cueCut();
    A.level(0, 0.18);
    if (T.end) T.hold();
    window.speechSynthesis?.cancel?.();
    txt($('#sHint'), X.p.kind ? 'พักไว้ แตะเพื่อทำต่อ' : 'พักไว้ แตะเพื่อเริ่มรอบนี้ใหม่');
  } else {
    A.unlock();
    const pl = X.pl,
      t = X.p.kind || X.at < 0 ? X.at : Math.floor(X.at / pl.len) * pl.len - 2.6;
    X.paused = false;
    X.t0 = A.clock() - t * 1000;
    X.off = null;
    X.said = -1;
    A.cueOn();
    A.level(S.bg, 0.5);
    if (X.s.chain && S.timer) T.set(pl.total - t + S.timer * 60);
    sTick();
    kick();
  }
  $('#sPause').innerHTML = ic(X.paused ? 'play' : 'pause', 34);
  $('#sPause').setAttribute('aria-label', X.paused ? 'ทำต่อ' : 'พัก');
  sync();
}
function note(sec) {
  const k = dayKey();
  S.log[k] = Math.round(((S.log[k] || 0) + sec / 60) * 100) / 100;
  const old = dayKey(new Date(Date.now() - 90 * 864e5));
  for (const d in S.log) if (d < old) delete S.log[d];
  daySel = -1;
  save();
}
function sDone() {
  X.over = true;
  clearInterval(X.timer);
  note(X.pl.total);
  A.cueEnd();
  const { p, s } = X;
  if (s.chain) {
    closeSession(true);
    openNight();
    return;
  }
  A.chime(p.kind === 'sit' ? 3 : 1, 0.85);
  wake(false);
  if (A.playing && !X.was) T.set((S.timer || 10) * 60);
  const e = $('#sEnd');
  e.innerHTML = `<canvas class="med" data-med="${p.id}" aria-hidden="true"></canvas><h2>ครบแล้ว ${amount(p, s.val)}</h2><p>วันนี้ฝึกรวม ${minutes(S.log[dayKey()] || 0)} นาที</p><button class="go" data-act="s-done">เสร็จ</button>${hasMix() ? `<button class="go ghost" data-act="s-keep">${S.timer ? `ฟังเสียงต่อ ปิดเองใน ${S.timer} นาที` : 'ฟังเสียงต่อ'}</button>` : ''}`;
  e.hidden = false;
  medals(e);
  media();
}
/* keep = let the sound mix carry on */
function closeSession(keep) {
  if (!X) return;
  const { was, left, total, over, s } = X;
  clearInterval(X.timer);
  const t = over ? 0 : sNow();
  if (!over) A.cueEnd();
  window.speechSynthesis?.cancel?.();
  X = null;
  $('#session').hidden = true;
  $('#sEnd').hidden = true;
  A.hushBell(false);
  if (keep) {
    if (hasMix()) {
      if (A.playing) A.level(1, 1.6);
      else A.play(1, 1.2);
      if (!s.chain || !T.end) {
        if (S.timer) T.set(S.timer * 60);
        else T.clear();
      }
    }
  } else if (was) {
    A.level(1, 0.6);
    if (left > 0) T.run(left, total);
    else T.clear();
  } else {
    T.clear();
    T.left = 0;
    if (A.playing) A.stop(over ? 0.8 : 0.25);
  }
  if (!keep) wake(false);
  cover();
  if (!over && t >= 20) {
    note(t);
    toast('บันทึก ' + span(t) + ' แล้ว');
  }
  rToday();
  if (tab === 'breathe') rBreathe();
  refocus();
  sync();
  kick();
}

/* ----- sheets ----- */
function sheet(title, body, foot = '') {
  D = null;
  dlg.innerHTML = `<div class="sh" tabindex="-1" autofocus><button class="icb shx" data-act="close" aria-label="ปิด">${ic('close', 22)}</button>${title ? `<h2 id="dlgT">${title}</h2>` : ''}${body}</div>${foot ? `<div class="sf">${foot}</div>` : ''}`;
  if (!dlg.open) dlg.showModal();
  track();
  $('.sh', dlg).scrollTop = 0;
  medals(dlg);
  syncRanges(dlg);
}
const step = (k, main, sub, what) =>
  `<div class="stepper"><button class="stp" data-step="-1" data-k="${k}" aria-label="ลด${what}">${ic('minus')}</button><div aria-live="polite"><b data-t="${k}">${main}</b><span data-u="${k}">${sub}</span></div><button class="stp" data-step="1" data-k="${k}" aria-label="เพิ่ม${what}">${ic('plus')}</button></div>`;
const sw = (act, on, label, sub = '') =>
  `<div class="ttl" style="margin:16px 0 0"><div><b style="font-weight:400" id="l-${act}">${label}</b>${sub ? `<br><small class="mute">${sub}</small>` : ''}</div><button class="sw" role="switch" data-act="${act}" aria-checked="${on}" aria-labelledby="l-${act}"></button></div>`;
const beatBar = p => {
  const pl = lay(p.seq()),
    P = parts(pl);
  return `<div class="beat" aria-hidden="true">${P.map(a => `<div class="${a.k === 'sip' ? 'in' : a.tag ? '' : a.k}" style="flex:${a.tag ? Math.min(3, Math.max(1.6, a.len / 9)) : Math.max(0.75, Math.sqrt(a.len) / 1.7)} 1 0">${a.tag ? (P.length > 1 ? `<b>${a.n} ครั้ง</b>` : '<b>2 : 2</b>') + a.tag : `<b>${p.bpm ? 'เท่ากัน' : a.s}</b>${a.lab || { in: 'เข้า', sip: 'เพิ่ม', hold: 'กลั้น', out: 'ออก', rest: 'ว่าง' }[a.k]}`}</div>`).join('')}</div>`;
};
const refs = l =>
  `<div class="refs">${l.map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener noreferrer">${n}</a>`).join('')}</div>`;
const CAUTION =
  '<b>อ่านก่อนเริ่ม</b><br>นั่งหรือนอนในที่ปลอดภัย ห้ามทำในน้ำ ใกล้น้ำ หรือขณะขับรถ ไม่เหมาะกับผู้ตั้งครรภ์ ลมชัก โรคหัวใจ ความดันสูง หรือเคยเป็นลม หากเวียนหัว มือชา หรือแน่นหน้าอกให้หยุดทันที';
function openProto(p, over = {}) {
  const s = opts(p, over),
    pow = p.g === 'power';
  const pace = p.bpm ? step('bpm', '', '', 'จังหวะ') : p.seq ? step('pace', '', '', 'จังหวะ') : '';
  sheet(
    '',
    `<div class="phd"><canvas class="med" data-med="${p.id}" aria-hidden="true"></canvas><div><h2 id="dlgT">${p.n}</h2><p class="mute">${p.d}</p></div></div>${tags(p)}
   ${pow ? `<p class="warn">${CAUTION}${isNight() ? '<br><br>ตอนนี้ดึกแล้ว แบบนี้ทำให้ตื่นตัว <button data-act="info" data-id="478" style="color:var(--brass);text-decoration:underline;min-height:32px">ลอง 4-7-8 แทน</button>' : ''}</p>` : ''}
   ${p.seq ? `<h3>จังหวะ${p.id === 'sham' || p.id === 'holo' ? ' เข้า : ออก' : ' (นับ)'}</h3>${beatBar(p)}` : ''}
   ${step('val', '', '', 'เวลาฝึก')}${pace}
   ${
     p.kind === 'sit'
       ? `<p class="lab">ระฆังเตือนระหว่างนั่ง</p><div class="scroll">${[
           [0, 'ไม่มี'],
           [1, 'ทุก 1 นาที'],
           [3, 'ทุก 3 นาที'],
           [5, 'ทุก 5 นาที'],
           [10, 'ทุก 10 นาที'],
         ]
           .map(([k, n]) => chip(`data-act="gap" data-k="${k}"`, n, s.gap === k))
           .join('')}</div>`
       : ''
   }
   ${pow ? '' : sw('chain', s.chain, 'จบแล้วเล่นเสียงต่อจนหลับ', S.timer ? `จอดำ เสียงเบาลงเอง ปิดใน ${S.timer} นาที` : 'จอดำ เสียงเล่นต่อเนื่อง')}
   <button data-act="s-sound" class="ttl" style="margin:14px 0 0;width:100%;min-height:48px;text-align:start"><span>เสียงระหว่างฝึก<br><small class="mute" id="mixline"></small></span>${ic('sliders', 22)}</button>
   <h3>วิธีทำ</h3><ol>${p.how.map(x => `<li>${x}</li>`).join('')}</ol>${p.tip ? `<p class="mute" style="margin-top:8px">${p.tip}</p>` : ''}
   <h3>หลักฐาน: ${LEVEL[p.ev]}</h3><div class="ev" aria-hidden="true"><div>${[1, 2, 3, 4].map(i => `<i class="${i <= p.ev ? 'y' : ''}"></i>`).join('')}</div></div><p style="margin-top:8px">${p.why}</p>${refs(p.refs)}`,
    `<button class="go" data-act="go"></button>`,
  );
  D = { p, s };
  pSync();
}
const GUIDE = [
  ['air', 'เสียงลม'],
  ['tone', 'โทน'],
  ['bell', 'ระฆัง'],
  ['off', 'ปิด'],
];
function pSync() {
  if (!D || !D.p) return;
  const { p, s } = D,
    pl = makePlan(p, s),
    t = (k, a, b) => {
      const x = $(`[data-t="${k}"]`, dlg);
      if (x) {
        x.textContent = a;
        $(`[data-u="${k}"]`, dlg).textContent = b;
      }
    };
  t(
    'val',
    amount(p, s.val),
    p.kind
      ? p.kind === 'sit'
        ? 'ระฆังเริ่มและระฆังจบ'
        : '13 ส่วนของร่างกาย'
      : p.unit === 'round'
        ? 'ใช้เวลา ' + span(pl.total)
        : pl.n + ' รอบหายใจ',
  );
  t(
    'pace',
    'นับละ ' + s.pace.toFixed(1) + ' วินาที',
    s.pace === 1 ? 'จังหวะมาตรฐาน' : s.pace < 1 ? 'เร็วขึ้น สัดส่วนเท่าเดิม' : 'ช้าลง สัดส่วนเท่าเดิม',
  );
  t('bpm', s.bpm.toFixed(1) + ' ครั้งต่อนาที', `เข้า ${(30 / s.bpm).toFixed(1)} ออก ${(30 / s.bpm).toFixed(1)} วินาที`);
  $('[data-act=go]', dlg).innerHTML =
    ic('play', 22) + (p.g === 'power' && !S.ack[p.id] ? 'อ่านแล้ว เริ่ม ' : 'เริ่ม ') + amount(p, s.val);
  const g = p.kind
    ? ''
    : 'นำจังหวะด้วย' + { air: 'เสียงลม', tone: 'โทน', bell: 'ระฆัง', off: 'ภาพบนจอเท่านั้น' }[S.guide.type];
  $('#mixline').textContent = [g, hasMix() && S.bg > 0 ? 'พื้นหลัง ' + mixName() : 'ไม่มีเสียงพื้นหลัง']
    .filter(Boolean)
    .join(' · ');
}
const remember = () => {
  const { p, s } = D;
  S.opt[p.id] = { val: s.val, pace: s.pace, bpm: s.bpm, gap: s.gap, chain: s.chain };
  save();
};
function openGuide(back) {
  const k = (X ? X.p : back?.p)?.kind;
  sheet(
    'เสียงระหว่างฝึก',
    `${k ? '' : `<p class="lab">เสียงนำลมหายใจ</p><div class="opts">${GUIDE.map(([a, n]) => chip(`data-act="guide" data-k="${a}"`, n, S.guide.type === a)).join('')}</div><p class="mute sm" style="margin-top:8px">เสียงลมดังขึ้นตอนเข้า เบาลงตอนออก เงียบตอนกลั้น หลับตาทำตามได้</p>${slide('r-guide', 'ความดัง')}`}
   ${k === 'sit' ? '' : sw('voice', S.guide.voice, 'เสียงพูดภาษาไทย', 'ใช้เสียงอ่านของเครื่อง ยังเป็นรุ่นทดลอง')}
   <h3>เสียงพื้นหลัง</h3><div class="scroll" id="gScenes" style="margin-inline:-22px;padding-inline:22px">${sceneChips()}</div><p class="mute sm" id="gMix" style="margin-top:10px"></p>${slide('r-bg', 'ความดัง')}`,
    `<button class="go" data-act="${back ? 'back' : 'close'}">เสร็จ</button>`,
  );
  D = back ? { back } : null;
  gSync();
}
function gSync() {
  const e = $('#gMix');
  if (e) {
    e.textContent = hasMix() ? 'ใช้อยู่: ' + mixName() : 'ยังไม่ได้เลือก';
    $('#gScenes').innerHTML = sceneChips();
  }
}
function openTimer() {
  sheet(
    'ปิดเสียงอัตโนมัติ',
    `<p class="mute" id="dlgClose" style="margin-top:4px"></p><div class="opts" style="margin-top:16px">${[10, 15, 20, 30, 45, 60, 90, 0].map(v => chip(`data-act="settimer" data-k="${v}"`, v ? v + ' นาที' : 'ไม่ปิด', S.timer === v)).join('')}</div>${step('timer', '', 'ปรับทีละ 5 นาที', 'เวลา')}
   <p class="lab" style="margin-top:20px">ค่อยๆ เบาลงในช่วงท้าย</p><div class="opts">${[1, 3, 5, 10].map(v => chip(`data-act="setfade" data-k="${v}"`, v + ' นาที', S.fade === v)).join('')}</div>
   <p class="mute sm" style="margin-top:16px">เปิดเสียงทั้งคืนไม่ได้ดีกว่า ทดลองในแล็บ 25 คน pink noise 50 เดซิเบลทั้งคืนทำให้ช่วงหลับ REM สั้นลงราว 19 นาที ตั้งปิดหลังหลับแล้วจึงเหมาะกว่า</p>${refs([R.pink])}`,
    `<button class="go" data-act="close">เสร็จ</button>`,
  );
  tmSync();
}
function tmSync() {
  for (const b of $$('[data-act=settimer]', dlg)) b.setAttribute('aria-pressed', +b.dataset.k === S.timer);
  for (const b of $$('[data-act=setfade]', dlg)) b.setAttribute('aria-pressed', +b.dataset.k === S.fade);
  const e = $('[data-t=timer]', dlg);
  if (e) e.textContent = S.timer ? S.timer + ' นาที' : 'ไม่ปิดเอง';
  beat();
}
function setTimer(v) {
  S.timer = v;
  if (A.playing && !X) {
    if (v) T.set(v * 60);
    else T.clear();
  } else if (!X) T.left = 0;
  save();
  tmSync();
  if (tab === 'today') rToday();
}
function openSave() {
  sheet(
    'บันทึกชุดเสียง',
    `<p class="mute" style="margin:4px 0 14px">${esc(mixName()) || 'ยังไม่ได้เลือกเสียง'}</p><label class="lab" for="mixname" style="display:block">ตั้งชื่อ</label><input class="txtin" id="mixname" maxlength="40" placeholder="เช่น คืนวันทำงาน" autocomplete="off" enterkeyhint="done">
   ${S.saved.length ? `<h3>ที่บันทึกไว้</h3>${S.saved.map(x => `<div class="ttl" style="margin:0;min-height:52px;border-bottom:1px solid var(--line)"><span>${esc(x.n)}</span><button class="strike" data-act="delmix" data-id="${esc(x.id)}">ลบ</button></div>`).join('')}` : ''}`,
    `<button class="go" data-act="savemix">บันทึก</button>`,
  );
}
function openAbout() {
  sheet(
    'วิธีใช้',
    `<h3>ก่อนนอน</h3><ol><li>กดเริ่มในหน้าวันนี้ หรือกดเล่นที่แถบล่าง</li><li>แตะรูปนาฬิกาเพื่อตั้งเวลาปิด เสียงจะค่อยๆ เบาลงจนเงียบ</li><li>แตะรูปพระจันทร์ จอจะดำสนิทและไม่ล็อกเองจนกว่าเสียงจะปิด</li></ol>
   <h3>บน iPhone</h3><ul><li>เสียงออกได้แม้เปิดโหมดเงียบ ปรับดังเบาด้วยปุ่มข้างเครื่อง</li><li>ปิดจอแล้วเสียงเล่นต่อ ถ้าเสียงหยุดไปเลย ให้เปิดใน Safari แทนการเปิดในแอปอื่น หรือใช้หน้าจอพระจันทร์</li><li>ถ้าเครื่องหรือแอปอื่นตัดเสียง แอปนี้จะเปิดเสียงกลับให้เอง จะฟังหรืออัดเสียงในแอปอื่น ให้กดพักที่นี่ก่อน</li><li>เสียบชาร์จไว้เมื่อใช้หน้าจอพระจันทร์ทั้งคืน</li></ul><button class="strike" data-act="log" style="margin:10px 10px 0 0">เสียงหยุดเอง ดูบันทึก</button><button class="strike" data-act="test" style="margin-top:10px">ตรวจเสียงเครื่องนี้</button>
   <h3>จูนความถี่</h3><p>ลากแป้นหรือแตะตัวเลขแล้วพิมพ์ค่าที่ต้องการ 20–2,000 Hz ละเอียด 0.1 Hz ระฆังและคลื่นความถี่ใช้ค่าเดียวกัน แตะขันเพื่อลองฟัง</p>
   <h3>เรื่องที่ควรรู้</h3><ul><li>การหายใจช้ามีหลักฐานหนักแน่นที่สุดในแอปนี้</li><li>เสียงธรรมชาติช่วยลดความเครียดและความรำคาญได้ในงานทบทวนปี 2021</li><li>ตัวเลขความถี่อย่าง 432 หรือ 528 Hz ยังไม่มีหลักฐานว่าพิเศษกว่าค่าอื่น</li><li>Binaural ช่วยความกังวลได้บ้างในบางงาน แต่เรื่องปรับคลื่นสมองยังไม่ลงตัว</li></ul>${refs([R.lab, R.nat, R.bin2, R.bin, R.bowl, R.noise])}
   <p class="warn">ใช้เพื่อการผ่อนคลาย ไม่ใช่การรักษา หากมีโรคหัวใจ ลมชัก โรคปอด หรือตั้งครรภ์ ปรึกษาแพทย์ก่อนฝึกกลั้นหายใจ</p>
   <h3>ข้อมูลของคุณ</h3><p>ค่าที่ตั้ง สถิติ และบันทึกของเสียงเก็บอยู่ในเครื่องนี้เท่านั้น ไม่มีการส่งออก</p><button class="strike" data-act="reset" style="margin-top:12px">ล้างค่าและสถิติทั้งหมด</button>`,
  );
}
const record = () => [location.host, navigator.userAgent, ...lines].join('\n');
function openLog() {
  sheet(
    'บันทึกของเสียง',
    `<p class="mute" style="margin:4px 0 14px">จดว่าเสียงเริ่ม หยุด หรือถูกเครื่องตัดตอนไหน เก็บในเครื่องนี้เท่านั้น ไม่ส่งไปที่ใดเอง ถ้าเสียงหยุดเอง ให้คัดลอกแล้วส่งให้ผู้ดูแลแอป</p><pre id="log">${esc(record())}</pre>`,
    `<button class="go" data-act="copylog">คัดลอก</button>`,
  );
}

/* ----- does this phone let the sound play on? -----
   Four ways to play, one after another. The page of results is meant to be sent on as a screenshot. */
const WAYS = [
    [3, 'ไฟล์เสียง'],
    [0, 'เสียงสด แบบปกติ'],
    [1, 'เสียงสด แบบเดี่ยว'],
    [2, 'เสียงสด ผ่านตัวเล่นสื่อ'],
  ],
  TEST = 20;
let test = null;
const testing = t => t === test && dlg.open && !!$('#test');
function openTest() {
  test = null;
  sheet(
    'ตรวจเสียงเครื่องนี้',
    `<p class="mute" style="margin:4px 0 14px">เล่นเสียงเบาๆ 4 วิธี วิธีละ ${TEST} วินาที เพื่อดูว่าโทรศัพท์ตัดเสียงวิธีไหน เปิดหน้านี้ค้างไว้จนจบ</p><ul id="test">${WAYS.map(([w, n]) => `<li><span>${n}</span><b data-w="${w}">รอ</b></li>`).join('')}</ul><p id="verdict" role="status"></p>`,
    `<button class="go" data-act="runtest">เริ่ม</button>`,
  );
}
async function runTest(b) {
  if (test?.tap) return test.tap(); /* a tap to go on after a cut */
  if (X && !X.paused) sPause();
  if (A.playing) pauseMix();
  if (!A.ready()) return toast('เบราว์เซอร์นี้เล่นเสียงของแอปไม่ได้');
  const t = (test = { ok: {}, tap: null }),
    end = $('#verdict');
  end.textContent = '';
  wake(true);
  for (const [i, [w]] of WAYS.entries()) {
    const out = $(`#test [data-w="${w}"]`);
    b.textContent = `กำลังตรวจ ${i + 1} จาก ${WAYS.length}`;
    b.disabled = true;
    out.textContent = 'กำลังเล่น';
    const s = await A.probe(w, TEST, () => !testing(t) || document.hidden);
    if (!testing(t)) break;
    t.ok[w] = s >= TEST;
    out.textContent = s >= TEST ? `ต่อเนื่อง ${s} วินาที` : s < 0 ? 'ไม่มีเสียงออก' : `หยุดที่ ${s} วินาที`;
    out.className = s >= TEST ? 'y' : 'n';
    if (s < TEST && i < WAYS.length - 1) {
      /* the phone may want a tap before it plays again */
      b.disabled = false;
      b.textContent = 'ตรวจข้อต่อไป';
      b.focus();
      await new Promise(ok => (t.tap = ok));
      t.tap = null;
      if (!testing(t)) break;
      A.ready();
    }
  }
  wake(false);
  const way = A.settle(t.ok);
  if (!testing(t)) return;
  test = null;
  const own = [0, 1, 2].filter(w => t.ok[w]).length;
  const os = /OS (\d+(?:_\d+)+)/.exec(navigator.userAgent);
  end.innerHTML =
    (own === 3 && t.ok[3]
      ? 'ครั้งนี้ไม่มีอะไรตัดเสียง'
      : own
        ? 'เลือกวิธีที่เล่นต่อเนื่องให้แล้ว กลับไปใช้แอปได้เลย'
        : t.ok[3]
          ? `เครื่องนี้เล่นต่อเนื่องได้เฉพาะแบบไฟล์เสียง${apple ? ' แอปเลือกวิธีนี้ให้แล้ว' : ''}`
          : `ถูกตัดทุกวิธี แม้แต่ไฟล์เสียง น่าจะมีแอปหรือการตั้งค่าอื่นในเครื่องที่แย่งเสียง${apple ? ' ระหว่างนี้แอปจะคอยเปิดเสียงกลับให้เอง' : ''}`) +
    `<br><small class="mute">ถ่ายภาพหน้าจอนี้ส่งให้ผู้ดูแลแอปได้ (วิธี ${way}, ${navigator.audioSession?.type || 'ไม่มี session'}${os ? ', iOS ' + os[1].replace(/_/g, '.') : ''}${navigator.standalone ? ', หน้าจอโฮม' : ''})</small>`;
  b.disabled = false;
  b.textContent = 'ตรวจอีกครั้ง';
}

/* ----- navigation ----- */
function go(t) {
  tab = t;
  for (const v of ['today', 'breathe', 'sound']) $('#v-' + v).hidden = v !== t;
  for (const b of $$('nav button'))
    b.dataset.tab === t ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current');
  scrollTo(0, 0);
  if (t === 'today') rToday();
  if (t === 'breathe') rBreathe();
  if (t === 'sound') syncSound();
  kick();
}

/* ----- drawing loop: only runs while something on screen moves ----- */
let raf = 0,
  lastDraw = 0,
  amp = 0.2,
  bowl = null;
const alive = () =>
  !document.hidden &&
  (X
    ? !X.over && !X.paused
    : !nightOn && !dlg.open && (tab === 'today' ? vis.hero && !still : tab === 'sound' && vis.bowl));
function frame(ts) {
  raf = 0;
  if (document.hidden) return;
  if (ts - lastDraw >= 30) {
    lastDraw = ts;
    const t = ts / 1000;
    if (X) {
      if (!X.over) sDraw(t);
    } else if (!nightOn && tab === 'today' && hero) {
      const u = t % hero.pl.len;
      drawHero($('#heroCv'), hero.p, still ? 0.8 : at(hero.pl, u).level, t);
    } else if (!nightOn && tab === 'sound') {
      amp += ((drag ? 0.8 : clamp(0.2 + A.loud() * 5.5, 0, 1)) - amp) * (drag ? 0.25 : 0.14);
      bowl ||= Bowl($('#water'));
      bowl(S.f, amp, still ? 0 : t);
    }
  }
  if (alive()) raf = requestAnimationFrame(frame);
}
const kick = () => {
  if (!raf) raf = requestAnimationFrame(frame);
};
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(l => {
    for (const e of l) vis[e.target.id] = e.isIntersecting;
    kick();
  });
  io.observe($('#hero'));
  io.observe($('#bowl'));
} else vis.bowl = true;

/* ----- tuning ----- */
function setF(f, live) {
  f = clamp(Math.round(f * 10) / 10, LO, HI);
  if (f === S.f) return;
  S.f = f;
  syncF();
  txt($('#pt'), mixName());
  if (live) A.humTo();
  save();
}
let warmT = 0;
function settle() {
  hzFit();
  A.humOff();
  A.apply(true);
  A.strike();
  sync();
  $('#scenes').innerHTML = sceneChips();
  clearTimeout(warmT);
}
{
  const el = $('#ruler');
  let id = null,
    x0 = 0,
    o0 = 0,
    lx = 0,
    lt = 0,
    v = 0,
    fl = 0,
    moved = false;
  const stop = () => {
    if (fl) {
      cancelAnimationFrame(fl);
      fl = 0;
    }
  };
  el.addEventListener('pointerdown', e => {
    if (id !== null) return;
    const flying = !!fl;
    stop();
    id = e.pointerId;
    try {
      el.setPointerCapture(id);
    } catch (_) {}
    x0 = lx = e.clientX;
    o0 = f2x(S.f);
    lt = e.timeStamp;
    v = 0;
    moved = flying;
    drag = flying;
  });
  el.addEventListener('pointermove', e => {
    if (e.pointerId !== id) return;
    const dx = e.clientX - x0;
    if (!moved) {
      if (Math.abs(dx) < 4) return;
      moved = true;
      drag = true;
      x0 = e.clientX;
      lx = x0;
      A.humOn();
      kick();
      return;
    }
    const dt = Math.max(1, e.timeStamp - lt);
    v = v * 0.6 + ((e.clientX - lx) / dt) * 0.4;
    lx = e.clientX;
    lt = e.timeStamp;
    setF(x2f(o0 - dx), true);
  });
  const end = e => {
    if (e.pointerId !== id) return;
    id = null;
    if (!moved) return;
    if (e.timeStamp - lt > 70) v = 0;
    let o = f2x(S.f),
      last = performance.now();
    const glide = now => {
      const dt = Math.min(40, now - last);
      last = now;
      o -= v * dt;
      v *= Math.pow(0.9955, dt);
      if (Math.abs(v) < 0.02 || o <= 0 || o >= f2x(HI)) {
        fl = 0;
        drag = false;
        settle();
        return;
      }
      setF(x2f(clamp(o, 0, f2x(HI))), true);
      fl = requestAnimationFrame(glide);
    };
    if (Math.abs(v) > 0.15 && !still) fl = requestAnimationFrame(glide);
    else {
      drag = false;
      settle();
    }
  };
  el.addEventListener('pointerup', end);
  el.addEventListener('pointercancel', end);
  el.addEventListener('keydown', e => {
    const d = { ArrowRight: 0.1, ArrowUp: 0.1, ArrowLeft: -0.1, ArrowDown: -0.1, PageUp: 10, PageDown: -10 }[e.key];
    if (d) {
      e.preventDefault();
      setF(S.f + d * (e.shiftKey ? 10 : 1));
      clearTimeout(warmT);
      warmT = setTimeout(settle, 450);
    }
  });
  $('#tuner').addEventListener(
    'touchend',
    () => {
      if (moved || drag) A.ready();
    },
    { passive: true },
  );
}
{
  const hz = $('#hz');
  hz.addEventListener('input', hzFit);
  hz.addEventListener('focus', () => setTimeout(() => hz.select(), 0));
  hz.addEventListener('keydown', e => {
    if (e.key === 'Enter') hz.blur();
  });
  hz.addEventListener('change', () => {
    const v = parseFloat(hz.value.replace(',', '.').replace(/[^\d.]/g, ''));
    if (!isFinite(v)) {
      hz.value = hzText(S.f);
      return;
    }
    if (v < LO) toast(`ต่ำกว่า ${LO} Hz หูไม่ได้ยิน ถ้าต้องการ ${hzText(v)} Hz ให้ตั้งเป็นจังหวะในคลื่นความถี่`);
    else if (v > HI) toast('ปรับได้สูงสุด 2,000 Hz');
    if (v >= LO) {
      setF(v);
      settle();
    }
    hz.value = hzText(S.f);
  });
  hz.addEventListener('blur', () => {
    hz.value = hzText(S.f);
  });
}

/* steppers: tap for one, hold to run */
let holdT = 0,
  pressed = false;
function nudge(b, n) {
  const d = +b.dataset.step,
    k = b.dataset.k;
  if (!k) {
    setF(S.f + d * (n > 40 ? 1 : 0.1));
    clearTimeout(warmT);
    return;
  }
  if (k === 'timer') {
    setTimer(clamp(S.timer + d * 5, 0, 600));
    return;
  }
  if (!D || !D.s) return;
  const { p, s } = D;
  if (k === 'val') s.val = clamp(s.val + d * p.step, p.lo, p.hi);
  if (k === 'pace') s.pace = clamp(Math.round((s.pace + d * 0.1) * 10) / 10, 0.6, 1.5);
  if (k === 'bpm') s.bpm = clamp(s.bpm + d * 0.5, 4.5, 6.5);
  pSync();
  remember();
}
function holdEnd(e) {
  if (!holdT) return;
  clearTimeout(holdT);
  holdT = 0;
  if (holdEnd.b && !holdEnd.b.dataset.k) settle();
  holdEnd.b = null;
}
document.addEventListener('pointerdown', e => {
  const b = e.target.closest?.('.stp');
  pressed = !!b && !e.button;
  if (!pressed) return;
  let n = 0;
  holdEnd.b = b;
  nudge(b, 0);
  const run = () => {
    n++;
    nudge(b, n);
    holdT = setTimeout(run, b.dataset.k ? 130 : n < 15 ? 90 : 45);
  };
  holdT = setTimeout(run, 420);
});
for (const t of ['pointerup', 'pointercancel']) document.addEventListener(t, holdEnd);
document.addEventListener(
  'touchend',
  e => {
    const b = e.target.closest?.('.hz .stp');
    if (b) A.ready();
  },
  { passive: true },
);

/* ----- taps ----- */
const setSw = (b, v) => b.setAttribute('aria-checked', v);
const ACT = {
  about: openAbout,
  log: openLog,
  test: openTest,
  runtest: runTest,
  copylog: async b => {
    let ok = true;
    try {
      await navigator.clipboard.writeText(record());
    } catch (_) {
      getSelection().selectAllChildren($('#log'));
      ok = document.execCommand('copy');
    }
    b.textContent = ok ? 'คัดลอกแล้ว' : 'กดค้างที่ข้อความแล้วเลือกคัดลอก';
  },
  close: () => dlg.close(),
  timer: openTimer,
  save: openSave,
  night: () => {
    if (!A.playing && hasMix()) playMix();
    openNight();
  },
  'tab-sound': () => go('sound'),
  play: () => toggle(),
  moment: b => {
    const m = MOMENTS.find(x => x.id === b.dataset.id),
      p = BY[m.p];
    begin(p, opts(p, { val: m.val, gap: m.gap ?? 0, chain: !!m.chain }));
  },
  start: b => {
    const m = MOMENTS.find(x => x.id === b.dataset.m);
    if (m) return ACT.moment({ dataset: { id: m.id } });
    const p = BY[b.dataset.id];
    begin(p, opts(p));
  },
  info: b => {
    const p = BY[b.dataset.id],
      m = MOMENTS.find(x => x.id === b.dataset.m);
    openProto(p, m ? { val: m.val, ...(m.gap ? { gap: m.gap } : {}), chain: !!m.chain } : {});
  },
  go: () => {
    const { p, s } = D;
    if (p.g === 'power') {
      S.ack[p.id] = 1;
      save();
    }
    begin(p, { ...s });
  },
  gap: b => {
    D.s.gap = +b.dataset.k;
    for (const c of b.parentNode.children) c.setAttribute('aria-pressed', c === b);
    remember();
    pSync();
  },
  chain: b => {
    D.s.chain = !D.s.chain;
    setSw(b, D.s.chain);
    remember();
  },
  goal: b => {
    S.goal = b.dataset.id;
    save();
    const x = $('#filters').scrollLeft;
    rBreathe();
    $('#filters').scrollLeft = x;
  },
  day: b => {
    const i = +b.dataset.i;
    daySel = daySel === i ? -1 : i;
    rWeek();
    $$('#bars button')[i].focus({ preventScroll: true });
  },
  scene: b => {
    const x = [...SCENES, ...S.saved].find(y => y.id === b.dataset.id);
    if (!x) return;
    setMix(x.m);
    S.scene = x.id;
    save();
    if (X || dlg.open) {
      if (A.playing) {
        A.hushBell(!!X);
        A.apply();
      } else if (X && S.bg > 0 && !X.paused) A.play(S.bg, 0.8);
      gSync();
      if (!X) syncSound();
      sync();
    } else changed(true);
  },
  strike: () => A.strike(Math.max(0.4, S.bell.vol)),
  preset: b => {
    setF(+b.dataset.f);
    settle();
  },
  bell: () => {
    S.bell.on = !S.bell.on;
    changed(S.bell.on);
  },
  tone: () => {
    S.tone.on = !S.tone.on;
    changed(S.tone.on);
  },
  belltype: b => {
    S.bell.type = b.dataset.k;
    changed(false);
    if (!A.playing) A.strike();
  },
  every: b => {
    S.bell.every = +b.dataset.k;
    changed(false);
  },
  tonetype: b => {
    S.tone.type = b.dataset.k;
    if (b.dataset.k === 'binaural' && S.tone.warm > 0.3) S.tone.warm = 0.1;
    changed(false);
  },
  oct: b => {
    S.tone.oct = +b.dataset.k;
    changed(false);
  },
  nat: b => {
    const k = b.dataset.k,
      on = !(k in S.nature);
    if (on) S.nature[k] = 0.55;
    else delete S.nature[k];
    changed(on);
  },
  settimer: b => setTimer(+b.dataset.k),
  setfade: b => {
    S.fade = +b.dataset.k;
    if (T.end) T.book();
    save();
    tmSync();
  },
  savemix: () => {
    if (!hasMix()) return toast('ยังไม่ได้เลือกเสียง');
    const n = $('#mixname').value.trim() || mixName(),
      x = { id: 'my' + Date.now().toString(36), n: n.slice(0, 40), m: myMix() };
    S.saved.unshift(x);
    S.scene = x.id;
    flush();
    dlg.close();
    syncSound();
    sync();
    toast('บันทึก ' + x.n + ' แล้ว');
  },
  delmix: b => {
    if (!b.dataset.sure) {
      b.dataset.sure = 1;
      b.textContent = 'แตะอีกครั้งเพื่อลบ';
      return;
    }
    S.saved = S.saved.filter(x => x.id !== b.dataset.id);
    flush();
    b.parentNode.remove();
    syncSound();
    sync();
  },
  reset: b => {
    if (!b.dataset.sure) {
      b.dataset.sure = 1;
      b.textContent = 'แตะอีกครั้งเพื่อล้างทั้งหมด';
      return;
    }
    pauseMix();
    T.left = 0;
    setMix(SCENES[0].m);
    Object.assign(S, {
      scene: 'home',
      timer: 30,
      fade: 5,
      guide: { type: 'air', vol: 0.6, voice: false },
      bg: 0.7,
      goal: 'all',
      saved: [],
      ack: {},
      log: {},
      opt: {},
    });
    flush();
    lines = [];
    keepLog();
    dlg.close();
    go('today');
    sync();
    toast('ล้างแล้ว');
  },
  guide: b => {
    S.guide.type = b.dataset.k;
    for (const c of b.parentNode.children) c.setAttribute('aria-pressed', c === b);
    save();
    if (X && !X.paused && !X.over) {
      A.cueCut();
      A.cueOn();
      X.off = null;
    }
  },
  voice: b => {
    const v = !S.guide.voice;
    if (v && !window.speechSynthesis) return toast('เครื่องนี้ไม่มีเสียงอ่าน');
    S.guide.voice = v;
    setSw(b, v);
    save();
    if (v) say('หายใจเข้า');
  },
  back: () => {
    const b = D && D.back;
    b ? openProto(b.p, b.s) : dlg.close();
  },
  's-sound': () => openGuide(D && D.p ? D : null),
  's-pause': sPause,
  's-end': () => closeSession(false),
  's-done': () => closeSession(false),
  's-keep': () => {
    closeSession(true);
    if (isNight()) openNight();
  },
  'n-add': () => {
    if (!A.playing) playMix();
    else if (T.end) T.set(T.remain() + 600);
    $('#night').classList.remove('done');
    peek();
    sync();
  },
  'n-exit': closeNight,
};
document.addEventListener('click', e => {
  const nav = e.target.closest('[data-tab]');
  if (nav) {
    go(nav.dataset.tab);
    return;
  }
  /* a finger already moved the stepper on the way down; this is for keyboards and screen readers */
  const s = e.target.closest('.stp');
  if (s) {
    if (pressed) pressed = false;
    else {
      nudge(s, 0);
      if (!s.dataset.k) settle();
    }
    return;
  }
  const b = e.target.closest('[data-act]');
  if (!b || !ACT[b.dataset.act]) return;
  /* only if focus was there: a tap on iPhone does not focus the button, and must not leave a ring on it later */
  if (b.closest('#app, #dock')) opener = b === document.activeElement || !e.detail ? b : null;
  ACT[b.dataset.act](b, e);
});
/* iOS only sends taps on bare surfaces to an element with its own listener */
$('#night').addEventListener('click', e => {
  const n = $('#night');
  if (n.classList.contains('done')) {
    e.stopPropagation();
    closeNight();
    return;
  }
  if (!n.classList.contains('awake')) e.stopPropagation();
  peek();
});
$('#night').addEventListener('focusin', peek);
dlg.addEventListener('click', e => {
  if (e.target === dlg) dlg.close();
});
/* on the Home Screen the page runs under the clock: shade that strip once content scrolls beneath it */
addEventListener('scroll', () => root.classList.toggle('moved', scrollY > 14), { passive: true });
dlg.addEventListener('close', () => {
  D = null;
  kick();
  if (!X && tab === 'today') rToday();
  if (!X && tab === 'breathe') {
    const y = scrollY;
    rBreathe();
    scrollTo(0, y);
  }
  if (!X && !nightOn) refocus();
  track();
});
document.addEventListener('input', e => {
  const el = e.target;
  if (el.type !== 'range') return;
  const v = el.value / 100;
  if (el.dataset.nat) {
    S.nature[el.dataset.nat] = Math.max(0.01, v);
    paint(el);
    A.apply();
  } else if (RANGE[el.id]) {
    RANGE[el.id][1](v);
    paint(el);
    if (el.id === 'r-bg') {
      if (X && !X.paused) {
        if (!A.playing && v > 0 && hasMix()) A.play(v, 0.4);
        else A.level(v, 0.08);
      }
    } else if (el.id === 'r-bellsoft') {
      clearTimeout(warmT);
      warmT = setTimeout(() => {
        A.apply(true);
        A.strike();
      }, 350);
    } else A.apply();
    if (el.id === 'r-beat' || el.id === 'r-warm') syncF();
  }
  save();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !dlg.open) {
    if (nightOn) closeNight();
    else if (X) closeSession(false);
  }
});

/* ----- the Back button -----
   Every open screen (practice, night, sheet) has its own entry in the browser history,
   so Back closes the one on top and leaves the app only when none is open. */
const covers = () => !!X + nightOn + dlg.open,
  depth = () => history.state?.ning || 0;
let leaving = false;
function track() {
  /* after the current tap is done: one screen may be closing while the next one opens */
  queueMicrotask(() => {
    if (leaving) return;
    let n = depth();
    const want = covers();
    while (n < want) history.pushState({ ning: ++n }, '');
    if (n > want) {
      leaving = true;
      history.go(want - n);
    }
  });
}
addEventListener('popstate', () => {
  if (leaving) leaving = false; /* our own step back, the screen is closed already */
  else while (covers() > depth()) dlg.open ? dlg.close() : nightOn ? closeNight() : closeSession(false);
  track();
});
history.scrollRestoration = 'manual';
if (depth()) history.go(-depth()); /* reloaded with a screen open */

/* ----- the phone's own events ----- */
function back() {
  if (document.hidden) {
    A.away();
    flush();
    keepLog();
    A.pump();
    sTick();
    return;
  }
  if (lockWant) wake(true);
  if (A.playing || (X && !X.paused && !X.over)) {
    const cut = A.home();
    if (X) setTimeout(silenced, 1500); /* no sound by then */
    T.check();
    if (cut) {
      save();
      toast(
        cut === 'first'
          ? `เสียงหยุดตอนปิดจอ เปลี่ยนวิธีเล่นให้แล้ว ${A.playing || X ? 'แตะหน้าจอหนึ่งครั้ง' : 'กดเล่น'} แล้วลองปิดจออีกที`
          : 'เสียงยังหยุดเมื่อปิดจอ ลองเปิดใน Safari หรือแตะรูปพระจันทร์ให้จอมืดแทน',
        8000,
      );
    }
  }
  if (X) sTick();
  else if (tab === 'today' && !nightOn) rToday();
  sync();
  kick();
}
document.addEventListener('visibilitychange', back);
addEventListener('pageshow', back);
addEventListener('pagehide', flush);
addEventListener('resize', () => {
  if (tab === 'sound') syncF();
  kick();
});
if (navigator.mediaSession)
  for (const [a, f] of [
    [
      'play',
      () => {
        A.note('play from outside');
        if (A.nudge()) return;
        if (X) X.paused && sPause();
        else if (!A.playing || A.lost) playMix(); /* the phone presses it too, when it gives the sound back */
      },
    ],
    ['pause', () => A.asked(pauseAny)],
    ['stop', () => (X ? closeSession(false) : pauseMix())],
  ])
    try {
      navigator.mediaSession.setActionHandler(a, f);
    } catch (_) {}
setInterval(() => {
  A.tick();
  beat();
}, 1000);

buildSound();
go('today');
syncSound();
sync();
root.classList.add('ready');
document.fonts?.ready.then(() => {
  syncF();
  kick();
});
setTimeout(() => A.prepare(), 700);
const wantLog = () => location.hash === '#log' && openLog();
addEventListener('hashchange', wantLog);
depth() ? addEventListener('popstate', wantLog, { once: true }) : wantLog(); /* after the step back of a reload */

/* after the first visit the app opens without a connection too, see sw.js */
if (navigator.serviceWorker)
  addEventListener('load', () => {
    navigator.serviceWorker.controller?.postMessage('save');
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });

})();
