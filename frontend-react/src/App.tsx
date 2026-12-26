import { useState } from "react"
import "./styles.css"

interface Employee{
  
  name:string

  person:number
}

function App() {
  const [name, setName] = useState<string>("Kirito")
  const [person_sum, setPerson] = useState<number>(5)

  return (
    <main className ="card">
      <h1>ระบบจองคิว</h1>
      
      <tr>
        <td>ชื่อ: {name}</td>
      </tr>
      <tr>
        <td>จำนวนคน : {person_sum}</td>
      </tr>
      <hr/>
      <div className="buttons">
      <input value={name} onChange={(e)=>setName(e.target.value)}/>
      <tr>
      <button onClick={()=>setPerson(person_sum + 1)}>เพื่ม</button>
      <button onClick={()=>setPerson(Math.max(1,person_sum - 1))}>ลด</button>
      
      </tr>
      </div>
    </main>
  )
}

export default App
