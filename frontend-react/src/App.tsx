import { useState, useEffect } from "react" // 1) เพิ่ม useEffect
import QueueM from "./components/queue"
import type { QueueInfo } from "./components/queue"
import SumQ from "./components/QueueSummary"
import BookingForm from "./components/BookingForm"
import type { Booking } from "./components/BookingForm"
import "./styles.css"

function App() {
  const [booking, setBooking] = useState<Booking>({ name: "", phone: "", person: 1 })

  // 2) โหลด queue จาก localStorage ตั้งแต่เปิดหน้าเว็บ
  const [queue, setQueue] = useState<QueueInfo[]>(() => {
    const saved = localStorage.getItem("queue")
    return saved ? JSON.parse(saved) : []
  })

  // 3) โหลด lastNumber จาก localStorage
  const [lastNumber, setLastNumber] = useState<number>(() => {
    const saved = localStorage.getItem("lastNumber")
    return saved ? JSON.parse(saved) : 0
  })

  // 4) เซฟ queue ลง localStorage ทุกครั้งที่ queue เปลี่ยน
  useEffect(() => {
    localStorage.setItem("queue", JSON.stringify(queue))
  }, [queue])

  // 5) เซฟ lastNumber ลง localStorage ทุกครั้งที่ lastNumber เปลี่ยน
  useEffect(() => {
    localStorage.setItem("lastNumber", JSON.stringify(lastNumber))
  }, [lastNumber])

  function addQueue() {
    if (booking.name.trim() === "" || booking.phone.trim() === "") return

    const number = lastNumber + 1
    const newQueue: QueueInfo = {
      id: number,
      queue: "AAA " + String(number).padStart(3, "0"),
      name_queue: booking.name,
      person: booking.person,
      status: false,
    }

    setQueue([...queue, newQueue])
    setLastNumber(number)
    setBooking({ name: "", phone: "", person: 1 })
  }

  function removeQueue(id: number) {
    setQueue(queue.filter((q) => q.id !== id))
  }

  const latest = queue.length > 0 ? queue[queue.length - 1].queue : "-"
  const totalPeople = queue.reduce((sum, q) => sum + q.person, 0)

  return (
    <main className="card">
      <h1>ระบบจองคิว</h1>

      <SumQ totalQueue={queue.length} totalpeople={totalPeople} latest={latest} />

      <BookingForm booking={booking} onChange={setBooking} onAdd={addQueue} />

      <hr />

      <QueueM queue={queue} onRemove={removeQueue} />
    </main>
  )
}

export default App