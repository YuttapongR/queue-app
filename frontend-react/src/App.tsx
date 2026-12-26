import { useState } from "react"
import "./styles.css"

interface Booking {
  name: string
  person: number
}

function App() {
  const [booking, setBooking] = useState<Booking>({ name: "Kirito", person: 5 })

  return (
    <main className="card">
      <h1>ระบบจองคิว</h1>

      <p>ชื่อ: {booking.name}</p>
      <p>จำนวนคน: {booking.person}</p>
      <hr />

      <input
        value={booking.name}
        onChange={(e) => setBooking({ ...booking, name: e.target.value })}
      />

      <div className="buttons">
        <button onClick={() => setBooking({ ...booking, person: booking.person + 1 })}>
          เพิ่ม
        </button>
        <button onClick={() => setBooking({ ...booking, person: Math.max(1, booking.person - 1) })}>
          ลด
        </button>
      </div>
    </main>
  )
}

export default App