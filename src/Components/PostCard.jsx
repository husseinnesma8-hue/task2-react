import { useState } from "react"

export default function PostCard() {
    const[like,setLike]=useState(0);
     const[show,setShow]=useState(false)
     const [textButton ,setButtonText]=useState("like")
  return (
    <div className="flex flex-col items-center mx-auto max-w-6xl  w-fit p-7 border border-amber-300 rounded-3xl m-7 ">
      <p className="font-bold text-amber-800 text-2xl ">learn through play</p>
      <p className="font-bold text-amber-800 text-2xl ">learning become fub</p>
      <button className={`border rounded-2xl p-5  text-amber-800 text-3xl cursor-pointer shadow-md shadow-amber-300 bg-amber-600 ${!show?"text-3xl text-blue-500":"text-5xl text-amber-300"}`} onClick={()=>{(setLike(!show?like +1 :like -1));setShow(!show);setButtonText(show?"like":"liked")}}>{textButton}</button>
      <p>{like}</p>
    </div>
  )
}
