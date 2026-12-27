import { useState } from "react"
import QueueM from "./components/queue"
import type { QueueInfo } from "./components/queue"
import Button from "./components/button"
import "./styles.css"

interface Booking {
  name: string
  phone: string
  person: number
}

function App() {
  const [booking, setBooking] = useState<Booking>({ name: "", phone: "", person: 1 })
  const [queue, setQueue] = useState<QueueInfo[]>([])
  const [lastNumber, setLastNumber] = useState(0) // เลขคิวล่าสุดที่แจกไป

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

    setQueue([...queue, newQueue])                  // เพิ่มต่อท้าย
    setLastNumber(number)
    setBooking({ name: "", phone: "", person: 1 }) // ล้างช่องกรอก
  }

  function removeQueue(id: number) {
    setQueue(queue.filter((q) => q.id !== id))     // เก็บทุกอันที่ id ไม่ตรง
  }

  const latest = queue.length > 0 ? queue[queue.length - 1].queue : "-"

  return (
    <main className="card">
      <h1>ระบบจองคิว</h1>

      <div className="queue-info">
        <span>คิวที่เหลืออยู่ : {queue.length} คิว </span>
        <span>ล่าสุด : {latest} </span>
      </div>

      <input
        value={booking.name}
        placeholder="ชื่อ"
        onChange={(e) => setBooking({ ...booking, name: e.target.value })}
      />

      <input
        value={booking.phone}
        placeholder="เบอร์โทรศัพท์"
        onChange={(e) => setBooking({ ...booking, phone: e.target.value })}
      />

      <div className="buttons">
        <span>จำนวนคน : </span>
        <button onClick={() => setBooking({ ...booking, person: booking.person + 1 })}>+</button>
        <span>{booking.person}</span>
        <button onClick={() => setBooking({ ...booking, person: Math.max(1, booking.person - 1) })}>-</button>
      </div>

      <Button label="จองคิว" onClick={addQueue} />

      <hr />

      <QueueM queue={queue} onRemove={removeQueue} />
    </main>
  )
}

export default App