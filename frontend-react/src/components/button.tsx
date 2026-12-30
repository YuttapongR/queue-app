interface Props {
  label: string                  // ข้อความบนปุ่ม
  onClick?: () => void           // กดแล้วทำอะไร
  disabled?: boolean             // ปิดปุ่ม
  type?: "button" | "submit"     // ใช้ตอนเรียนฟอร์ม
}

function Button({ label, onClick, disabled = false, type = "button" }: Props) {
  return (
    <button type={type} onClick={onClick} disabled={disabled}>
      {label}
    </button>
  )
}

export default Button