import { useState } from "react"

interface queue_info {

    id : number;
    queue:string | number;
    name_queue:string;
    status : boolean;

}


function QueueM(){

    const [queue,setQueue]=useState<queue_info[]>([
        {id:1,queue:" AAA 001 ", name_queue:" ชาตรี ",status:false},
        {id:2,queue:" AAA 002 ", name_queue:" ศรีแหบ ",status:false},
        {id:3,queue:" AAA 003 ", name_queue:" รถถัง ",status:false},
    ]
    )
    return (
    <>
    <ul>
         {queue.map((Queue)=>(
              <li key={Queue.id}>   
                คิว : {Queue.queue} | คุณ : {Queue.name_queue} | สถานะ : {Queue.status ? "เรียกแล้ว" : "รอคิว"} 
                </li>  
            ))}
           
    </ul>


    </>
)
}


export default QueueM