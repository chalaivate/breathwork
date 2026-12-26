# breathwork

"นิ่ง" เว็บแอปสำหรับทำสมาธิ ฝึกหายใจ และเปิดเสียงให้ผ่อนคลาย ออกแบบให้ใช้บนโทรศัพท์
เป็นไฟล์ static ล้วน ไม่มีขั้นตอน build ค่าที่ตั้งไว้และสถิติเก็บในเบราว์เซอร์ของผู้ใช้เท่านั้น

## ไฟล์

- `public/index.html` โครงหน้าและไอคอน
- `public/app.css` หน้าตา
- `public/app.js` การทำงานทั้งหมด รวมตัวสังเคราะห์เสียง
- `public/sw.js` เก็บสำเนาไว้เปิดตอนไม่มีเน็ต
- `public/manifest.webmanifest`, `public/icons/`, `public/og.jpg` ใช้ตอนติดตั้งลงหน้าจอโฮมและตอนแชร์ลิงก์
- `vercel.json` โฟลเดอร์ที่ deploy และ security headers

## เปิดในเครื่อง

```bash
npx serve public
```

## ก่อนแก้ไข

- เพิ่มไฟล์ที่แอปต้องใช้ ให้ใส่ชื่อใน `FILES` ของ `public/sw.js` ด้วย ไม่อย่างนั้นไฟล์จะหายไปตอนไม่มีเน็ต
- อย่าผ่าน minifier หรือ bundler กับ `public/app.js` ตัวสังเคราะห์เสียงถูกส่งเข้า Web Worker เป็นข้อความ การย่อโค้ดอาจทำให้เสียงหาย
- ถ้าจะต่อบริการภายนอก เช่น analytics หรือ API ต้องเพิ่มโดเมนใน `Content-Security-Policy` ของ `vercel.json`
- อย่าเพิ่ม `microphone=()` ใน `Permissions-Policy` Safari ผูกการเล่นเสียงตอนปิดจอ (`navigator.audioSession`) ไว้กับสิทธิ์นี้
- ถ้าเปลี่ยนโดเมน ให้แก้ `og:image` ใน `public/index.html` ตาม

ฟอนต์ LINE Seed ใช้ตาม SIL Open Font License 1.1 ดู `public/fonts/OFL.txt`
