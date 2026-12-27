import { useState } from "react"

export default function OnlineStatus() {
    const[online,setOnline]=useState(true)
    const live="we are online now"
    const offline="we are off now"
  return (
    <div className="flex flex-col items-center mx-auto max-w-6xl m-6  ">
      <button className={`border rounded-2xl p-5 r bg-amber-400 text-amber-800 text-3xl cursor-pointer  ${online?"bg-green-500":"bg-red-800"}`} onClick={()=>setOnline(!online)}> {online?`${live} `:`${offline} `}</button>
    </div>
  )
}
