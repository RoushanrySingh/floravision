import Image from "next/image"
export default function O2Plants(){
    return(
        <section className="px-6 py-12 bg-[#1a1f1a]">
            <div className="bg-[#2a2f2a] rounded-2x1 p-8 flex items-center justify-betwwen gap-8">
                <Image src="/images/O2plant.jpg" alt="O2 plant" width={192} height={192} className="rounded-x1 object-cover w-48 h-48"/>
                <div className="flex flex-col gap-4 max-w-md">
                    <h2 className="text-white text-2x1 font-bold">
                        We have small and Best O2 Plants Collection's
                    </h2>
                    <p className="text-gray-400 text-sm">
                        Oxygen-producing plants,often referred to as "O2 plants",
                        are those that relase oxygen into the atmosphere through the process of photosynthesis.
                    </p>
                    <p className="text-grey-400 text-sm">
                        Many plants can help filter out pollutants and toxins from the air, such as formaldehyde,benzene,and trichloroethylene.

                    </p>
                    <button className="bg-green-400 text-black px-6 py-2 rounded-full font-semibold w-fit">
                        Shop Now
                    </button>
                </div>
            </div>
        </section>
    )
}