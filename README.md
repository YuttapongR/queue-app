# ระบบจองคิว (Queue App)

โปรเจกต์สำหรับฝึกสร้างระบบจองคิวแบบ full-stack ตั้งแต่พื้นฐาน HTML/CSS และ TypeScript ไปจนถึง React, FastAPI, Spring Boot และการ deploy โดยเน้นเรียนรู้เหตุผลเบื้องหลังการออกแบบ รวมถึงกรณีที่ระบบอาจทำงานผิดพลาด

> **สถานะปัจจุบัน:** อยู่ระหว่างเรียนรู้และพัฒนา โค้ดใน `frontend-basic/` เป็นหน้า HTML/CSS สำหรับฝึกพื้นฐาน ยังไม่มีระบบสมัครสมาชิก, login, API หรือการบันทึกการจองจริง

## เป้าหมายของระบบ

- ผู้ใช้สมัครสมาชิกและ login
- ดูช่วงเวลาที่ว่าง จองคิว และดูหรือยกเลิกคิวของตัวเอง
- Admin เปิดหรือปิดช่วงเวลา ดูการจองทั้งหมด และเปลี่ยนสถานะการจอง
- ป้องกันการจองช่วงเวลาเดียวกันซ้ำ ทั้งใน backend และฐานข้อมูล
- อนุญาตให้จองช่วงเวลาที่ถูกยกเลิกแล้วได้อีกครั้ง

## เทคโนโลยีและโครงสร้าง

```text
queue-app/
├── frontend-basic/   # HTML, CSS และ TypeScript สำหรับเรียนพื้นฐาน
├── frontend-react/   # React + TypeScript (แผนพัฒนาถัดไป)
├── backend-python/   # FastAPI (แผนพัฒนาถัดไป)
└── backend-java/     # Spring Boot (แผนพัฒนาถัดไป)
```

ส่วน frontend แบบพื้นฐานมีหน้า HTML, stylesheet และไฟล์ TypeScript แยกกัน ปัจจุบันยังไม่มี build configuration สำหรับ TypeScript และ `main.ts` ยังไม่ได้เชื่อมกับหน้าเว็บ

## เริ่มดูหน้าเว็บ

1. เปิด `frontend-basic/index.html` ใน browser เพื่อดูโครงหน้าเว็บตัวอย่าง
2. หน้านี้ยังเป็นตัวอย่างแบบ static ไม่มีการบันทึกหรือจัดการคิวจริง
3. การเปิด `index.html` ไม่ได้เรียกใช้ `main.ts`; ต้องตั้งค่า TypeScript build ก่อนจึงจะรัน TypeScript ใน browser ได้

## แบบจำลองข้อมูลที่วางแผนไว้

- `users` — ข้อมูลผู้ใช้และ role
- `slots` — ช่วงเวลาที่เปิดหรือปิดให้จอง
- `bookings` — รายการจองและสถานะ

การป้องกันการจองซ้ำจะต้องคำนึงถึงสถานะการจองและการทำงานพร้อมกัน (concurrency) โดยไม่พึ่งการตรวจสอบฝั่ง frontend เพียงอย่างเดียว

## Roadmap

- [x] HTML/CSS พื้นฐาน: โครงหน้าเว็บ, box model, flexbox และการแสดงผลบนมือถือ
- [ ] ทบทวน semantic HTML, form validation และ accessibility
- [ ] JavaScript และ TypeScript รวมถึงการจัดการข้อมูลจำลอง
- [ ] React + TypeScript และการทดสอบ frontend
- [ ] Python + FastAPI, SQL, authentication และการทดสอบ backend
- [ ] Java + Spring Boot และทำ API ให้สอดคล้องกับเวอร์ชัน Python
- [ ] Git workflow, Docker Compose, CI, logging และ deploy
- [ ] เตรียมสมัครงาน: algorithm, SQL และฝึกสัมภาษณ์

## สำหรับผู้ร่วมพัฒนา

โปรเจกต์นี้เป็นโปรเจกต์เพื่อการเรียนรู้ ฟีเจอร์และโครงสร้างข้างต้นเป็นเป้าหมายที่ทยอยพัฒนา ไม่ได้หมายความว่าระบบพร้อมใช้งานจริงแล้ว
