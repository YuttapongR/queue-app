import QueueItem from "./QueueItem"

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
        <QueueItem key={q.id} item={q} onRemove={onRemove} />
      ))}
    </ul>
  )
}

export default QueueM