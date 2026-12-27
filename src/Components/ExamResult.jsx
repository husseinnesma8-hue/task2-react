import { useState } from "react"

export default function ExamResult() {
    const[grade,setGrade]=useState("")
    

  return (
    <div className="flex flex-col gap-6 mt-20 w-1/4 ml-140 mx-auto max-w-6xl mb-20" >
        <input className=" border rounded-2xl pl-5" onChange={(e)=>setGrade(e.target.value)} value={grade} type="number" min={0} max={100} placeholder="your grade " />
        {grade===""? <p className="font-bold text-amber-800 text-2xl" >enter your grade</p>: grade<0 ||grade>100?<p>"this degree not included"</p>  :     grade<60?<p className="font-bold text-amber-800 text-2xl" >you are failed</p>:<p className="font-bold text-amber-800 text-2xl">you are passd</p> }
      
    </div>
  )
}
