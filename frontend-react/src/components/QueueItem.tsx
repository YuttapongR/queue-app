import Button from "./button"
import type { QueueInfo } from "./queue"

interface Props {
  item: QueueInfo
  onRemove: (id: number) => void
}

function QueueItem({ item, onRemove }: Props) {
  return (
    <li>
      คิว : {item.queue} | คุณ : {item.name_queue} | {item.person} คน | สถานะ : {item.status ? "เรียกแล้ว" : "รอคิว"}
      <Button type="button" label="ลบ" onClick={() => onRemove(item.id)} />
    </li>
  )
}

export default QueueItem