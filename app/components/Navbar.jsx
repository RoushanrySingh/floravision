export default function Navbar(){
    return(
        <nav className ="flex items-center justify-between px-6 py-4 bg-[#1a1f1a]">
            <div className="flex item-center gap-2">
                <span>🌿</span>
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