export default function Navbar(){
    return(
        <nav className ="flex items-center justify-between px-6 py-4 bg-[#1a1f1a]">
            <div className="flex item-center gap-2">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d ="M21 3C21 3 14 3 9 8C4 13 3 21 3 21C3 21 8 19 11 16C11 16 10 14 12 13C14 12 16 13 16 13C16 13 17 11 19 9C21 7 21 3 21 3Z" fill="#4ade80" stroke="#4ade80" strokeWidth="1"/>

                </svg>
                <span className="text-white font-bold text-lg">FloraVision.</span>
            </div>

        <ul className="flex gap-8 text-white list-none">
            <li className="cursor-pointer hover:text-green-400 transition">Home</li>
            <li className="cursor-pointer hover:text-green-400 transition">Plants Type ▼</li>
            <li className="cursor-pointer hover:text-green-400 transition">Rare</li>
            <li className="cursor-pointer hover:text-green-400 transition">Contact</li>
        </ul>

        <div className="flex gap-4 text-white">
            <span>🔍</span>
            <span>🛒</span>
            <span>☰</span>
        </div>
        </nav>
    )
}