import { useState } from "react"

function Counter() {
    const [count , setCount]=useState(0);
    // function increase(){
    //     setCount(count+1)

    // }
  return (
    
        <>
            <h1  className={`flex flex-col w-1 font-bold text-6xl text-black mt-5 mx-auto max-w-6xl ${count > 0 ?"text-green-600 ":"text-black"}`}>{count}</h1>
        <div className="flex gap-6 mt-20 w-1/4 ml-140 mx-auto max-w-6xl mb-20 ">
            <button className="border rounded-2xl p-5 bg-amber-200 text-amber-800 text-3xl cursor-pointer" onClick={()=>setCount(count+1)}>increase</button>
            <button className="border rounded-2xl p-5 bg-amber-100 text-amber-800 text-3xl cursor-pointer" onClick={()=>setCount(0)}>reset</button>
            <button className="border rounded-2xl p-5 bg-amber-400 text-amber-800 text-3xl cursor-pointer"  onClick={()=>setCount(count-1>=0?count-1:0)}>decrease</button>
        </div>
      
        </>
  )
}

export default Counter
//  <h1 className="flex flex-col w-1 font-bold text-6xl mt-5 mx-auto max-w-6xl"
// {count > 0 ?"text-green-600 ":"text-amber-300"}