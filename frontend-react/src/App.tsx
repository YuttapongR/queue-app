import { useState } from "react"
import QueueM from "./components/queue" 
import "./styles.css"

interface Booking {
  name: string
  phone: string
  person: number
  
}

function App() {
  const [booking, setBooking] = useState<Booking>({ name: "", phone: "", person: 1 })

  return (
    <main className="card">
      <h1>ระบบจองคิว</h1>

      <div className="queue-info">
        <span>คิวที่เหลืออยู่ : 5 คิว </span>
        <span>ล่าสุด : AAA 004 </span>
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

      {/* ปุ่มปรับจำนวนคน */}
      <div className="buttons">
        <span>จำนวนคน : </span> 
        <button onClick={() => setBooking({ ...booking, person: booking.person + 1 })}>
          +    
        </button>
        <span>{booking.person}</span>
        <button onClick={() => setBooking({ ...booking, person: Math.max(1, booking.person - 1) })}>
          -
        </button>
      </div>

      <hr />

      <QueueM />

    </main>
  )
}

export default App