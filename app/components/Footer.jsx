export default function Footer(){
    return (
        <footer className="px-6 py-12 bg-[#1a1f1a] border-t border-t border-gray-800">
            <div className="flex justify-between gap-8">
                <div className="flex flex-col gap-4 max-w-xs">
                    <div className="flex items-center gap-2">
                        <span>🌿</span>
                        <span className="text-white font-bold text-lg">FloraVision.</span>

                    </div>
                    <p className="text-gray-400 text-sm">
                        "From lush indoor greens to vibrant outdoor blooms,
                        our plants are crafted to thrives and elevate Your
                        living environment."
                    </p>
                    <div className="flex gap-4 text-gray-400">
                        <span>FB</span>
                        <span>TW</span>
                        <span>LI</span>
                    </div>
                </div>
                <div className="flex flex-col gap-4">
                    <h3 className="text-white font-semibold">Quick Link's</h3>
                    <ul className="flex flex-col gap-2 text-gray-400 text-sm list-none">
                        <li>Home</li>
                        <li>Type of plants</li>
                        <li>Contact</li>
                        <li>Privacy</li>
                    </ul>
                </div>
                <div className="flex flex-col gap-4">
                    <h3 className="text-white font-semibold">For Every Update.</h3>
                    <div className="flex gap-2">
                        <input 
                        type="email"
                        placeholder="Enter Email"
                        className="bg-[#2a2f2a] text-white px-4 py-2 rounded-full text-sm outline-none"
                        />
                        <button className="bg-white text-black px-4 py-2 rounded-full text-sm font-semibold">
                            Subscribe
                        </button>
                    </div>
                </div>
            </div>
            <div className="mt-8 text-center text-gray-600 text-sm">
                FloraVision © all right reserve
            </div>
        </footer>
    )
}