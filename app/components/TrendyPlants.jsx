import Image from 'next/image'
export default function TrendyPlants(){
    return (
        <section className="px-6 py-12 bg-[#1a1f1a]">

            <div className="flex justify-center mb-8">
                <h1 className="text-white text-2x1 font-semibold border border-white px-6 py-2 rounded-full">
                    Our Trendy Plants
                </h1>
            </div>

            <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between bg-[#2a2f2a] rounded-2x1 p-6"></div>
            <Image src ="/images/Trendyplant.jpg" alt="Trendy Plant" width={128} height={128} className="rounded-x1 object-cover" />
                
                <div className="flex flex-col gap-3 flex-1 ml-6">
                    <h3 className="text-white text-x1 font-semibold">
                        For Your Desks Decorations
                    </h3>
                    <p className ="text-gray-400 text-sm">
                        I recently added a beautiful desk decorative plant to my workspace, and it has made such a positive difference!
                    </p>
                    <p className="text-white font-bold">Rs. 599/-</p>
                    <button className="bg-white text-black px-4 py-1 rounded-full text-sm">
                        Explore 
                    </button>
                    <button className="border border-white text-white px-3 py-1 rounded-full text-sm">
                        🛒
                    </button>
                </div>
            </div>

            <div className="flex items-center justify-between bg-[#2a2f2a] rounded-2x1 p-6">
                <div className = "flex flex-col gap-3 flex-1 mr-6">
                    <h3 className="text-white text-x1 font-semibold">
                        For Your Desks Decorations
                    </h3>
                    <p className="text-gray-400 text-sm">
                        This greenery adds a touch of nature and serenity to my desk, making it feel more inviting and calming.

                    </p>
                    <p className="text-white font-bold">Rs. 399/-</p>
                    <div className="flex gap-3">
                        <button className="bg-white text-black px-4 py-1 rounded-full text-sm">
                            Explore
                        </button>
                        <button className="border border-white text-white px-6 py-1 rounded-full text-sm">
                            🛒
                        </button>
                    </div>
                </div>
                <Image src ="/images/Trendyplant2.jpg" alt="Trendy Plant 2" width={128} height={128} className="rounded-x1 object-cover" />
            </div>
        </section>
    )
}