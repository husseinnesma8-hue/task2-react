import { useState } from "react"

function LiveInput() {
    const[name,setName]=useState("")
    const [show,setShow]=useState(true)
  return (
    <div className="flex flex-col gap-6 mt-20 w-1/4 ml-140 mx-auto max-w-6xl mb-20 ">
        <input className={`border rounded-2xl pl-5 ${show ? "block":"hidden"}`} type="text"  placeholder="write your name" value={name} onChange={(e)=>setName(e.target.value)}  />
        <p> YourName is:{name}</p>
        <p className={name ==""? "hidden" :"block"}>Welcome:{name}</p>
        {/* {name !=="" && (<h2>welcome {name} </h2>)} */}
        <button className="border rounded-2xl p-5 bg-amber-400 text-amber-800 text-3xl cursor-pointer" onClick={()=>{setName("") ; setShow(false) }}>clear</button>
      
    </div>

)}
export default LiveInput;



