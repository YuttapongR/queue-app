import { useState, useEffect } from "react"
import QueueM from "./components/queue"
import type { QueueInfo } from "./components/queue"
import SumQ from "./components/QueueSummary"
import BookingForm from "./components/BookingForm"
import type { Booking } from "./components/BookingForm"
import "./styles.css"

const API_URL = "http://127.0.0.1:8000" // 1) เก็บ URL หลักของ Backend ไว้จุดเดียว

function App() {
  const [booking, setBooking] = useState<Booking>({ name: "", phone: "", person: 1 })
  const [queue, setQueue] = useState<QueueInfo[]>([])
  const [loading, setLoading] = useState(true) // 2) เอาไว้บอกสถานะกำลังโหลด
  const [error, setError] = useState("")       // 3) เอาไว้แสดงข้อความเมื่อเรียก API พลาด

  // 4) โหลดคิวจาก FastAPI แค่ครั้งเดียวตอนเปิดหน้าเว็บ (สังเกต [] ท้าย useEffect)
  useEffect(() => {
    async function loadQueues() {
      try {
        setError("")
        const res = await fetch(`${API_URL}/queues`)
        if (!res.ok) throw new Error("โหลดข้อมูลคิวไม่สำเร็จ")

        const data: QueueInfo[] = await res.json()
        setQueue(data)
      } catch {
        setError("เชื่อมต่อ API ไม่ได้ (ลองเช็กว่ารัน uvicorn อยู่ไหม)")
      } finally {
        setLoading(false) // ไม่ว่าจะสำเร็จหรือพลาด ให้หยุดสถานะกำลังโหลด
      }
    }

    loadQueues()
  }, [])

  // 5) เพิ่มคิวใหม่ด้วย POST
  async function addQueue() {
    if (booking.name.trim() === "" || booking.phone.trim() === "") return

    try {
      setError("")
      const res = await fetch(`${API_URL}/queues`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json", // บอก Backend ว่าข้อมูลที่ส่งไปเป็น JSON
        },
        body: JSON.stringify({
          name_queue: booking.name,           // ชื่อฟิลด์ต้องตรงกับ QueueCreate ใน FastAPI
          person: booking.person,
        }),
      })

      if (!res.ok) throw new Error("จองคิวไม่สำเร็จ")

      const newQueue: QueueInfo = await res.json() // รับคิวที่ Backend สร้าง (มี id + AAA xxx)
      setQueue((prev) => [...prev, newQueue])
      setBooking({ name: "", phone: "", person: 1 })
    } catch {
      setError("จองคิวไม่สำเร็จ ลองเช็กการเชื่อมต่อ API")
    }
  }

  // 6) ลบคิวด้วย DELETE
  async function removeQueue(id: number) {
    try {
      setError("")
      const res = await fetch(`${API_URL}/queues/${id}`, {
        method: "DELETE",
      })

      if (!res.ok) throw new Error("ลบคิวไม่สำเร็จ")

      setQueue((prev) => prev.filter((q) => q.id !== id))
    } catch {
      setError("ลบคิวไม่สำเร็จ ลองเช็กการเชื่อมต่อ API")
    }
  }

  const latest = queue.length > 0 ? queue[queue.length - 1].queue : "-"
  const totalPeople = queue.reduce((sum, q) => sum + q.person, 0)

  return (
    <main className="card">
      <h1>ระบบจองคิว</h1>

      {/* แสดงข้อความเตือนเฉพาะตอนมี error */}
      {error && <p>{error}</p>}

      <SumQ totalQueue={queue.length} totalpeople={totalPeople} latest={latest} />

      <BookingForm booking={booking} onChange={setBooking} onAdd={addQueue} />

      <hr />

      {loading ? <p>กำลังโหลดคิว...</p> : <QueueM queue={queue} onRemove={removeQueue} />}
    </main>
  )
}

export default App