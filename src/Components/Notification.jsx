import { useState } from "react"

export default function Notification() {
    const[show ,setShow]=useState(true)
  return (
    <div className="flex flex-col items-center mx-auto max-w-6xl  w-fit p-7 border border-amber-300 rounded-3xl "  >
      <button className="border rounded-2xl p-5 r bg-amber-400 text-amber-800 text-3xl cursor-pointer" onClick={()=>setShow(true)}>show notification</button>
      {/* <p className={`border rounded-2xl p-5 w-fit bg-green-500 `}>{ show && "HELLO IN MY WEBSITE"}</p> */}
     {show && <p className={`border rounded-2xl p-5 w-fit bg-green-500 `}> "HELLO IN MY WEBSITE</p> }
      
      <button className="border rounded-2xl p-5   bg-amber-400 text-amber-200 text-3xl cursor-pointer" onClick={()=>setShow(false)}>hide</button>
    </div>
  )
}
