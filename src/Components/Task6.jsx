import { useState } from "react"

export default function Task6() {
    const[login ,setLOgin]=useState(true)
    const name ="yasmine"
    if (login){

    
  return (
    <div className="flex flex-col items-center mx-auto max-w-6xl  w-fit p-7 border border-amber-300 rounded-3xl " >
        <h1  className="font-bold text-amber-800 text-2xl">Welcome {name}</h1>
        <button className="border rounded-2xl p-5 bg-amber-400 text-amber-800 text-3xl cursor-pointer"  onClick={()=>setLOgin(false)}>login out</button> 
      
    </div>
  )
}else{
    return(
        <div className="flex flex-col items-center mx-auto max-w-6xl  w-fit p-7 border border-amber-300 rounded-3xl " >
            <h1 className="font-bold text-amber-800 text-2xl" >please login</h1>
            <button className="border rounded-2xl p-5 bg-amber-400 text-amber-800 text-3xl cursor-pointer"  onClick={()=>setLOgin(true)}>login</button>
        </div>
    )

}}
// or 

// import { useState } from "react"



// export default function Task6() {
//   const[login ,setLOgin]=useState(true)
// const name="mona"
  
  

//   return (
//     <div>
//       <h1 className="font-bold text-amber-800 text-2xl">{login?`welcome ${name}`: "please login"}</h1>
//       <button className="border rounded-2xl p-5 bg-amber-400 text-amber-800 text-3xl cursor-pointer" onClick={()=>setLOgin(!login)}>{login?"login out":"login"}</button>
//     </div>
//   )
// }

