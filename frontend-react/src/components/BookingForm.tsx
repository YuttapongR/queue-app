import Button from "./button"

export interface Booking {
  name: string
  phone: string
  person: number
}

interface Props {
  booking: Booking
  onChange: (booking: Booking) => void
  onAdd: () => void
}

function BookingForm({ booking, onChange, onAdd }: Props) {
  const isInvalid =
    booking.name.trim() === "" ||
    booking.phone.trim() === "" ||
    booking.person < 1

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        onAdd()
      }}
    >
      <input
        value={booking.name}
        placeholder="ชื่อ"
        onChange={(e) => onChange({ ...booking, name: e.target.value })}
      />

      <input
        value={booking.phone}
        placeholder="เบอร์โทรศัพท์"
        onChange={(e) => onChange({ ...booking, phone: e.target.value })}
      />

      <div className="buttons">
        <span>จำนวนคน : </span>
        <Button
          type="button"
          label="+"
          onClick={() => onChange({ ...booking, person: booking.person + 1 })}
        />
        <span>{booking.person}</span>
        <Button
          type="button"
          label="-"
          onClick={() => onChange({ ...booking, person: booking.person - 1 })}
          disabled={booking.person <= 1}
        />
      </div>

      <Button type="submit" label="จองคิว" disabled={isInvalid} />
    </form>
  )
}

export default BookingForm