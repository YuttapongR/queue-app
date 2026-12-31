# ระบบจองคิว (Queue App)

โปรเจกต์ฝึกทำ full-stack โดยใช้ React + TypeScript เป็น frontend และ FastAPI เป็น backend โครงสร้างเริ่มต้นนี้มี Docker Compose และ GitHub Actions สำหรับตรวจสอบโค้ด ยังไม่มีระบบสมาชิกหรือการจัดการคิวจริง

## โครงสร้าง

```text
queue-app/
├── frontend-react/       # React + TypeScript + Vite
├── backend-python/       # FastAPI และไฟล์ตั้งค่าฐานข้อมูล
├── .github/workflows/    # GitHub Actions CI
├── compose.yaml          # รัน frontend และ backend ด้วย Docker Compose
└── README.md
```

## เริ่มใช้งานด้วย Docker

ต้องติดตั้ง Docker Desktop และเปิด Docker Engine ก่อน จากโฟลเดอร์หลักของโปรเจกต์ รัน:

```bash
docker compose up --build
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:8000
- API docs: http://localhost:8000/docs
- Health check: http://localhost:8000/health

หยุด services ด้วย `Ctrl+C` และใช้ `docker compose down` เมื่อต้องการนำ containers ลง

## ทำงานแยกโดยไม่ใช้ Docker

Frontend:

```bash
cd frontend-react
npm install
npm run dev
```

Backend:

```bash
cd backend-python
python -m venv .venv
```

เปิดใช้งาน virtual environment ใน PowerShell:

```powershell
.\.venv\Scripts\Activate.ps1
```

ติดตั้ง packages จาก `requirements.txt` และเริ่ม API:

```powershell
python -m pip install -r requirements.txt
python -m uvicorn app.main:app --reload
```

ถ้าไม่ต้องการ activate environment ให้เรียก Python ใน `.venv` โดยตรง:

```powershell
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m uvicorn app.main:app --reload
```

`.venv` แยก packages ของ backend ออกจาก Python ส่วนกลางในเครื่อง และไม่ต้องนำโฟลเดอร์นี้ขึ้น Git

## GitHub

ไฟล์ workflow ที่ `.github/workflows/ci.yml` จะรัน frontend build และ backend tests เมื่อ push หรือเปิด pull request อย่า commit credentials หรือไฟล์ `.env`; เก็บค่าลับไว้ใน environment variables หรือ GitHub Secrets

## เป้าหมายการเรียนรู้

- ทำหน้าและฟอร์ม React ให้เข้าถึงได้และใช้งานบนมือถือ
- สร้าง REST API ด้วย FastAPI และทดสอบด้วย pytest
- เพิ่มฐานข้อมูลและออกแบบให้การจองช่วงเวลาเดียวกันซ้ำไม่ได้
- เรียนรู้ authentication, authorization, Docker และ CI ตามลำดับ
