"use client"

import { usePathname } from "next/navigation"
import Link from "next/link";

const SideNav = () => {
  const url = usePathname();
  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-[#1A1C1E] flex flex-col h-full py-8 z-40 hidden md:flex">
      <div className="px-6 mb-12 mt-12">
        <div className="flex items-center gap-3 mb-2">
          <div>
            <h2 className="font-bold text-[#920002] font-mono text-xs tracking-tighter">KINETIC MONOLITH</h2>
            <p className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-wider text-gray-500">V.2.0.4 CORE
            </p>
          </div>
        </div>
      </div>
      <nav className="flex-1 space-y-1">
        <Link className={(url === "/") ?
          "flex items-center gap-4 px-6 py-4 bg-[#920002] text-white font-bold font-['JetBrains_Mono'] text-xs uppercase tracking-wider linear-speed selection" :
          "flex items-center gap-4 px-6 py-4 text-gray-400 hover:text-white hover:bg-[#282a2c] transition-all duration-150 font-['JetBrains_Mono'] text-xs uppercase tracking-wider"
        }
          href="/">
          <span className="material-symbols-outlined" data-weight="fill"
            style={{ fontVariationSettings: 'FILL 1' }}
          >dashboard</span>
          <span>Dashboard</span>
        </Link>
        <Link className={(url === "/livefeed") ?
          "flex items-center gap-4 px-6 py-4 bg-[#920002] text-white font-bold font-['JetBrains_Mono'] text-xs uppercase tracking-wider linear-speed selection" :
          "flex items-center gap-4 px-6 py-4 text-gray-400 hover:text-white hover:bg-[#282a2c] transition-all duration-150 font-['JetBrains_Mono'] text-xs uppercase tracking-wider"
        }
          href="/livefeed">
          <span className="material-symbols-outlined">videocam</span>
          <span>Live Feeds</span>
        </Link>
        <Link className={(url === "/occupancy") ?
          "flex items-center gap-4 px-6 py-4 bg-[#920002] text-white font-bold font-['JetBrains_Mono'] text-xs uppercase tracking-wider linear-speed selection" :
          "flex items-center gap-4 px-6 py-4 text-gray-400 hover:text-white hover:bg-[#282a2c] transition-all duration-150 font-['JetBrains_Mono'] text-xs uppercase tracking-wider"
        }
          href="/occupancy">
          <span className="material-symbols-outlined">directions_car</span>
          <span>Occupancy</span>
        </Link>
        <Link className={(url === "/logs") ?
          "flex items-center gap-4 px-6 py-4 bg-[#920002] text-white font-bold font-['JetBrains_Mono'] text-xs uppercase tracking-wider linear-speed selection" :
          "flex items-center gap-4 px-6 py-4 text-gray-400 hover:text-white hover:bg-[#282a2c] transition-all duration-150 font-['JetBrains_Mono'] text-xs uppercase tracking-wider"
        }
          href="/logs">
          <span className="material-symbols-outlined">terminal</span>
          <span>System Logs</span>
        </Link>
      </nav>
      <div className="px-6 space-y-4">
        <button
          className="w-full bg-[#920002] text-white font-black py-4 font-mono text-[10px] tracking-[0.2em] hover:brightness-110 active:opacity-80 transition-all">
          EMERGENCY HALT
        </button>
        <div className="pt-4 border-t border-white/5 space-y-2">
          <a className="flex items-center gap-3 text-gray-500 hover:text-white text-[10px] font-mono tracking-widest uppercase"
            href="#">
            <span className="material-symbols-outlined text-sm">help</span> Support
          </a>
          <Link className="flex items-center gap-3 text-gray-500 hover:text-white text-[10px] font-mono tracking-widest uppercase"
            href="/login">
            <span className="material-symbols-outlined text-sm">logout</span> Sign Out
          </Link>
        </div>
      </div>
    </aside>
  )
}

export default SideNav