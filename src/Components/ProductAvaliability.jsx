

export default function ProductAvaliability({name,price,isAvaliable=false}) {
  return (
    <div className="flex flex-col items-center mx-auto max-w-6xl m-7  w-fit p-7 border border-amber-300 rounded-3xl ">
        <h1  className="font-bold text-amber-800 text-2xl">{name}</h1>
        <h2 className="font-bold text-amber-800 text-2xl" >{price}</h2>
        {isAvaliable?<button className="border rounded-2xl p-5 bg-amber-400 text-amber-800 text-3xl cursor-pointer"  >addto cart</button>:<button disabled  className="border rounded-2xl p-5 bg-red-400 text-amber-800 text-3xl cursor-pointer" >out of stock</button>} 

    </div>
  )
}
