import Image from "next/image"
const plants = [
    { name: "Aglaonema plant", desc: "The Aglaonema plant, commonly know as Chinese Evergreen known for its attractive foliage.", price: "Rs. 300/-",img:"/images/aglaonema.jpg"},
    { name: "Plantain Lilies", desc: "Hostas are primarily grown for for their lush, decorative leaves which come in a wide variety of shape, sizes.", price:"Rs. 380/-", img:"/images/plantain Lily.jpg"},
    { name: "Cactus",desc:"It is Known for their ability to thrive in arid environment.", price: "Rs. 259/-", img:"/images/cactus.jpg"},
    { name: "Swiss cheese plant", desc:"It is a popular tropical houseplant known for its distinctive, perforated leaves.", price: "Rs. 400/-", img:"/images/swiss cheese plant.jpg"},
    { name: "Sansevieria plant", desc: "It is a popular indoor plant admired for its striking appearence and low-maintenance nature.", price:"Rs. 450/-", img:"images/snake-plant.jpg"},
    { name: "Agave plant",desc:"Agave plant is a genus of succulent plants known for there striking rosette of thick, fleshy leaves.", price:"Rs. 359/-",img:"/images/Agave plant.jpg"},
]
export default function TopSelling(){
    return(
        <section className="px-6 py-12 bg-[#1a1af1a]">

            <div className="flex justify-center mb-8">
                <h2 className="text-white text-2x1 font-semibold border border-white px-6 py-2">
                    Our Top SElling Plants
                </h2>
            </div>

            <div className="grid grid-cols-3 gap-6">
                {plants.map((plant,index)=> (
                    <div key={index} className="bg-[#2a2f2a] rounded-2x1 p-4 flex flex-col gap-3">
                        <img
                        src={plant.img}
                        alt={plant.name}
                        width={300}
                        height={200}
                        className="w-full h-48 object-cover rounded-x1"
                        />
                        <h3 className="text-white font-semibold">{plant.name}</h3>
                        <p className="text-gray-400 text-sm">{plant.desc}</p>
                        <div className="flex items-center justify-between">
                            <p className="text-white font-bold">{plant.price}</p>
                            <button className="border border-white text-white px-3 py-1 rounded-full text-sm">
                                🛒
                            </button>
                        </div>
                        </div>
                ))}
            </div>
        </section>
    )
}