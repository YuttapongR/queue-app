from fastapi import FastAPI, HTTPException  # เพิ่ม HTTPException ไว้ส่ง error ตามมาตรฐาน
from fastapi.middleware.cors import CORSMiddleware  # 1) เพิ่มตัวเปิดสิทธิ์ CORS
from pydantic import BaseModel

app = FastAPI(title="Queue API")


# 2) อนุญาตให้เว็บ React (Vite) เรียกเข้ามาที่ API นี้ได้
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],  # อนุญาตทุก method: GET, POST, PUT, DELETE ฯลฯ
    allow_headers=["*"],  # อนุญาตทุก header รวมถึง Content-Type
)

queues = [
    {
        "id": 1,
        "queue": "AAA 001",
        "name_queue": "Test",
        "person": 1,
        "status": True,
    },
    {
        "id": 2,
        "queue": "AAA 002",
        "name_queue": "สมชาย",
        "person": 3,
        "status": False,
    },
]


class QueueCreate(BaseModel):
    name_queue: str
    person: int


class QueueUpdate(BaseModel):
    name_queue: str
    person: int
    status: bool


@app.get("/health")
def health_check() -> dict[str, str]:
    return {"status": "ok"}


@app.get("/")
def read_root():
    return {"message": "Queue API is running"}


@app.get("/queues")
def get_queues(status: bool | None = None):
    if status is None:
        return queues
    return [q for q in queues if q["status"] == status]


@app.get("/queues/{queue_id}")
def get_queue(queue_id: int):
    for q in queues:
        if q["id"] == queue_id:
            return q
    # แทนที่ return {"error": ...} ด้วยการโยน HTTPException สถานะ 404 จริง ๆ
    raise HTTPException(status_code=404, detail="ไม่พบคิวนี้")


# status_code=201 บอกหน้าเว็บว่า "สร้างข้อมูลใหม่สำเร็จ" (ไม่ใช่แค่ 200 ทั่วไป)
@app.post("/queues", status_code=201)
def post_queue(data: QueueCreate):
    if len(queues) > 0:
        new_id = queues[-1]["id"] + 1
    else:
        new_id = 1

    new_queue = {
        "id": new_id,
        "queue": f"AAA {new_id:03d}",
        "name_queue": data.name_queue,
        "person": data.person,
        "status": False,
    }
    queues.append(new_queue)
    return new_queue


@app.put("/queues/{queue_id}")
def update_queue(queue_id: int, data: QueueUpdate):
    for q in queues:
        if q["id"] == queue_id:
            q["name_queue"] = data.name_queue
            q["person"] = data.person
            q["status"] = data.status
            return q
    raise HTTPException(status_code=404, detail="ไม่พบคิวนี้")


@app.delete("/queues/{queue_id}")
def delete_queue(queue_id: int):
    for q in queues:
        if q["id"] == queue_id:
            queues.remove(q)  # ลบคิวที่เจอออกจาก list (แล้ว return ออกทันที)
            return {"message": "Deleted", "id": queue_id}
    raise HTTPException(status_code=404, detail="ไม่พบคิวนี้")