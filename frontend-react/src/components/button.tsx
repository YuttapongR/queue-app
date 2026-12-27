interface Props {
  label: string        // ข้อความบนปุ่ม
  onClick: () => void  // กดแล้วให้ทำอะไร
}

function Button({ label, onClick }: Props) {
  return <button onClick={onClick}>{label}</button>
}

export default Button