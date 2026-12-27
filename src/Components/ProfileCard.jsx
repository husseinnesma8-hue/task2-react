

function ProfileCard({image,name,jobTitle ,description}) {
  return (
    <div className="  mr-10  mt-10  flex flex-col items-center text-center w-100 h-170 gap-7 border rounded-lg overflow-hidden shadow-md shadow-amber-400 hover:shadow-amber-950">
      <img className="w-full h-100"      src={image} alt={name}/>
      <h1 className="font-bold text-amber-800 text-2xl"  >{name}</h1>
      <p className="font-bold text-amber-800 p-2 ">{jobTitle}</p>
      <p className="font-bold text-amber-800 p-2 ">{description}</p>
    </div>
  )
}

export default ProfileCard
