"use client"

import Link from "next/link"

const Header = () => {
  return (
    <nav className="fixed top-0 w-full h-16 z-50 bg-[#1A1C1E] flex items-center justify-between px-6 w-full">
        <div className="flex items-center gap-8">
            <span className="text-2xl font-black text-[#920002] tracking-tighter">OMNIPARK</span>
            <div className="hidden md:flex items-center bg-[#0F1113] px-3 py-1 gap-3">
                <span className="material-symbols-outlined text-gray-500 text-sm">search</span>
                <input
                    className="bg-transparent border-none focus:ring-0 text-xs font-mono text-gray-400 w-64 uppercase tracking-widest"
                    placeholder="SYSTEM SEARCH..." type="text" />
            </div>
        </div>
        <div className="flex items-center gap-6">
            <div className="flex items-center gap-4 text-gray-500">
                <button className="hover:bg-[#282a2c] transition-colors duration-150 p-2"><span
                        className="material-symbols-outlined">shield</span></button>
                <button className="hover:bg-[#282a2c] transition-colors duration-150 p-2"><span
                        className="material-symbols-outlined">notifications</span></button>
                <Link className="hover:bg-[#282a2c] transition-colors duration-150 p-2" href={"/settings"}><span
                        className="material-symbols-outlined">settings</span></Link>
            </div>
            <div className="h-8 w-8 bg-primary-container overflow-hidden">
                <img alt="Administrator Profile"
                    className="object-cover w-full h-full grayscale hover:grayscale-0 transition-all"
                    data-alt="close-up portrait of a high-tech security administrator in a dark uniform with subtle red lighting accents"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDg1guADfMZUr-rh3ZwC_-FEWTPgt3-qaZ6lMstKuJoX0Y5p-VHU0dXdKOAWVuV44ee5H0snYR8Zv7-CZvulDJvpKwliKb2ZNBlAwI8JSrDHtorpTtuIabVkzqXHtq0ja-HUNdHtIB95ZNQ9SCETa1Cb7kLrwIWr1fOcG16a8KVUWb0tUrsUWp0VMEvXwkdNZE254r6BpkxIdG1W3eCSOe1Iv6Ay3BHG87yQyXT-VbFwvvibuYPKviHE8D15B3TQATlXXO5qyjpfMk" />
            </div>
        </div>
    </nav>
  )
}

export default Header