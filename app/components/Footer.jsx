export default function Footer(){
    return (
        <footer className="px-6 py-12 bg-[#1a1f1a] border-t border-t border-gray-800">
            <div className="flex justify-between gap-8">
                <div className="flex flex-col gap-4 max-w-xs">
                    <div className="flex items-center gap-2">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d ="M21 3C21 3 14 3 9 8C4 13 3 21 3 21C3 21 8 19 11 16C11 16 10 14 12 13C14 12 16 13 16 13C16 13 17 11 19 9C21 7 21 3 21 3Z" fill="#4ade80" stroke="#4ade80" strokeWidth="1"/>

                </svg>    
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