import { useState } from "react"

export default function ProductCard({name , price}) {
    const[quantity,setQuantity]=useState(1);
  return (
    <div className="flex flex-col items-center mx-auto max-w-6xl  w-fit p-7 border border-amber-300 rounded-3xl ">
      <h1 className="font-bold text-amber-800 text-2xl" >{name}</h1>
      <h2 className="font-bold text-amber-800 text-2xl"  >{price}</h2>
      <div className="flex items-center gap-5">
            <button className="border rounded-2xl p-5 bg-amber-400 text-amber-800 text-3xl cursor-pointer" onClick={()=>(setQuantity(quantity=>quantity+1))}>+</button>
            <button className="border rounded-2xl p-5 bg-amber-400 text-amber-800 text-3xl cursor-pointer"  onClick={()=>(setQuantity(quantity=>quantity-1>=1? quantity-1 :quantity))} >-</button>
            <p className="font-bold text-amber-800 text-2xl " >Quantity: {quantity}</p>
      </div>
      {/* <p className="font-bold text-amber-800 text-2xl" >Quantity: {quantity}</p> */}
      <p className="font-bold text-amber-800 text-2xl" >total :{quantity * price}</p>
    </div>
  )
}
