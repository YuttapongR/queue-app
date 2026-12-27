export interface QueueInfo {
  id: number
  queue: string
  name_queue: string
  person: number
  status: boolean
}

interface Props {
  queue: QueueInfo[]
  onRemove: (id: number) => void
}

function QueueM({ queue, onRemove }: Props) {
  return (
    <ul>
      {queue.map((q) => (
        <li key={q.id}>
          คิว : {q.queue} | คุณ : {q.name_queue} | {q.person} คน | สถานะ : {q.status ? "เรียกแล้ว" : "รอคิว"}
          <button onClick={() => onRemove(q.id)}>ลบ</button>
        </li>
      ))}
    </ul>
  )
}

export default QueueM