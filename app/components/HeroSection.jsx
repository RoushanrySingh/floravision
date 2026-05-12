import Image from "next/image"
export default function HeroSection(){
    return (
        <section className = "flex items-center justify-between px-6 py-16 bg-[#1a1f1a] min-h-secreen">

            <div className ="flex flex-col gap-6 max-w-lg">
                <h1 className="text-white text-8x1 font-bold">
                    Earth's Exhale
                </h1>
                <p className="text-gray-400 text-sm">
                    "Earth Exhale" symbolizes the purity and vitality of the Earth;s natural evivornment and its essential role in sustaining life.
                </p>
                <div className="flex gap-4">
                    <button className="bg-white text-black px-6 py-2 rounded-full font-semiboid">
                        Buy Now
                    </button>
                    <button className = "text-white flex items-center gap-2">
                        ▶ Live Tour
                    </button>

                </div>
            </div>

            <div className ="bg-[#2a2f2a] rounded-2x1 p-4 flex flex-col items-center gap-3 w-48">
                <p className="text-gray-400 text-xs">Indoor Plant</p>
                <Image src="/images/hero-plant.jpg" alt="Hero Plant" width={128} height={128} className="rounded-xl object-cover" />
                <p className="text-white font-semibold">Aglaonema Plant</p>
                <button className="bg-white text-black px-4 py-1 rounded-full text-sm">
                    Buy Now
                </button>
            </div>
        </section>
    )
}