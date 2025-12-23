interface Itemprops {
image: string;
name: string;

}

function item ({ image, name}: Itemprops)  {
  return (
    <div className="flex flex-col justify-center ">
     <img src={image} alt={name} className="w-[200px] h-[200px] bg-gray-900 rounded-full object-cover" />
     <h2>{name}</h2> 
    </div>
  )
}

export default item
