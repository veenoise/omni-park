import Header from "@/components/Header"
import SideNav from "@/components/SideNav"

const page = () => {
  return (
    <div>
      <Header />
      <SideNav />
      <main className="md:ml-64 pt-16 min-h-screen overflow-y-auto bg-[#0F1113] custom-scrollbar">
        <div className="p-8 max-w-[1600px] mx-auto space-y-8">
          {/* <!-- Page Header --> */}
          <header className="flex justify-between items-end">
            <div>
              <p className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.3em] text-[#920002] mb-1">
                SECTION 4.2 // SYSTEM METRICS</p>
              <h1 className="text-4xl font-extrabold tracking-tighter text-on-surface uppercase">Occupancy Analytics
              </h1>
            </div>
            <div className="flex gap-4 font-mono text-[10px]">
              <div className="bg-surface-container-low px-4 py-2 flex flex-col border border-outline-variant/10">
                <span className="text-gray-500">REAL-TIME LOAD</span>
                <span className="text-[#920002] text-lg font-bold">84.2%</span>
              </div>
              <div className="bg-surface-container-low px-4 py-2 flex flex-col border border-outline-variant/10">
                <span className="text-gray-500">ACTIVE SLOTS</span>
                <span className="text-on-surface text-lg font-bold">1,402 / 1,665</span>
              </div>
            </div>
          </header>
          {/* <!-- Main Data Grid --> */}
          <div className="grid grid-cols-12 gap-6">
            {/* <!-- PeakChart Peak Hours Matrix --> */}
            <div className="col-span-12 lg:col-span-8 bg-[#1A1C1E] p-8 border border-outline-variant/10 relative">
              <div className="flex justify-between items-start mb-10">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-on-surface">Historical Peak
                    Hours</h3>
                  <p className="text-[10px] text-gray-500 font-mono mt-1">24-HOUR AGGREGATE // CORE SENSOR DATA
                  </p>
                </div>
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-[#920002]"></span>
                    <span className="text-[9px] font-mono uppercase text-gray-400">Peak Saturation</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-[#282a2c]"></span>
                    <span className="text-[9px] font-mono uppercase text-gray-400">Base load</span>
                  </div>
                </div>
              </div>
              {/* <!-- Enhanced PeakChart Visualization --> */}
              <div className="h-[320px] w-full flex items-end gap-1.5 relative px-2">
                {/* <!-- Grid Background --> */}
                <div className="absolute inset-0 flex flex-col justify-between pointer-events-none pb-4">
                  <div className="border-t border-outline-variant/5 w-full flex justify-between"><span
                    className="text-[8px] font-mono text-gray-600 -mt-2">100%</span></div>
                  <div className="border-t border-outline-variant/5 w-full flex justify-between"><span
                    className="text-[8px] font-mono text-gray-600 -mt-2">75%</span></div>
                  <div className="border-t border-outline-variant/5 w-full flex justify-between"><span
                    className="text-[8px] font-mono text-gray-600 -mt-2">50%</span></div>
                  <div className="border-t border-outline-variant/5 w-full flex justify-between"><span
                    className="text-[8px] font-mono text-gray-600 -mt-2">25%</span></div>
                  <div className="border-t border-outline-variant/10 w-full flex justify-between"><span
                    className="text-[8px] font-mono text-gray-600 -mt-2">0%</span></div>
                </div>
                {/* <!-- Data Bars with Industrial Gradient --> */}
                {/* <!-- Morning Low --> */}
                <div
                  className="flex-1 h-[15%] bg-gradient-to-t from-[#1A1C1E] to-[#282a2c] border-t border-gray-600 hover:to-gray-500 transition-all cursor-crosshair">
                </div>
                <div
                  className="flex-1 h-[12%] bg-gradient-to-t from-[#1A1C1E] to-[#282a2c] border-t border-gray-600 transition-all">
                </div>
                <div
                  className="flex-1 h-[10%] bg-gradient-to-t from-[#1A1C1E] to-[#282a2c] border-t border-gray-600 transition-all">
                </div>
                <div
                  className="flex-1 h-[18%] bg-gradient-to-t from-[#1A1C1E] to-[#282a2c] border-t border-gray-600 transition-all">
                </div>
                <div
                  className="flex-1 h-[35%] bg-gradient-to-t from-[#1A1C1E] to-[#282a2c] border-t border-gray-600 transition-all">
                </div>
                {/* <!-- Rise --> */}
                <div
                  className="flex-1 h-[55%] bg-gradient-to-t from-[#1A1C1E] to-[#5e4200] border-t border-[#FFB800] transition-all">
                </div>
                <div
                  className="flex-1 h-[75%] bg-gradient-to-t from-[#1A1C1E] to-[#920002] border-t border-primary transition-all">
                </div>
                {/* <!-- Peak 1 --> */}
                <div
                  className="flex-1 h-[90%] bg-gradient-to-t from-[#1A1C1E] to-[#920002] border-t-2 border-primary shadow-[0_-4px_10px_rgba(146,0,2,0.2)]">
                </div>
                <div
                  className="flex-1 h-[98%] bg-gradient-to-t from-[#1A1C1E] to-[#920002] border-t-2 border-primary shadow-[0_-4px_15px_rgba(146,0,2,0.3)]">
                </div>
                <div
                  className="flex-1 h-[92%] bg-gradient-to-t from-[#1A1C1E] to-[#920002] border-t-2 border-primary">
                </div>
                <div
                  className="flex-1 h-[80%] bg-gradient-to-t from-[#1A1C1E] to-[#920002] border-t-2 border-primary">
                </div>
                {/* <!-- Midday --> */}
                <div
                  className="flex-1 h-[65%] bg-gradient-to-t from-[#1A1C1E] to-[#282a2c] border-t border-gray-600 transition-all">
                </div>
                <div
                  className="flex-1 h-[58%] bg-gradient-to-t from-[#1A1C1E] to-[#282a2c] border-t border-gray-600 transition-all">
                </div>
                <div
                  className="flex-1 h-[62%] bg-gradient-to-t from-[#1A1C1E] to-[#282a2c] border-t border-gray-600 transition-all">
                </div>
                <div
                  className="flex-1 h-[72%] bg-gradient-to-t from-[#1A1C1E] to-[#5e4200] border-t border-[#FFB800] transition-all">
                </div>
                {/* <!-- Peak 2 --> */}
                <div
                  className="flex-1 h-[85%] bg-gradient-to-t from-[#1A1C1E] to-[#920002] border-t-2 border-primary shadow-[0_-4px_10px_rgba(146,0,2,0.2)]">
                </div>
                <div
                  className="flex-1 h-[88%] bg-gradient-to-t from-[#1A1C1E] to-[#920002] border-t-2 border-primary">
                </div>
                <div
                  className="flex-1 h-[78%] bg-gradient-to-t from-[#1A1C1E] to-[#920002] border-t-2 border-primary">
                </div>
                {/* <!-- Evening Taper --> */}
                <div
                  className="flex-1 h-[55%] bg-gradient-to-t from-[#1A1C1E] to-[#282a2c] border-t border-gray-600 transition-all">
                </div>
                <div
                  className="flex-1 h-[40%] bg-gradient-to-t from-[#1A1C1E] to-[#282a2c] border-t border-gray-600 transition-all">
                </div>
                <div
                  className="flex-1 h-[30%] bg-gradient-to-t from-[#1A1C1E] to-[#282a2c] border-t border-gray-600 transition-all">
                </div>
                <div
                  className="flex-1 h-[22%] bg-gradient-to-t from-[#1A1C1E] to-[#282a2c] border-t border-gray-600 transition-all">
                </div>
                <div
                  className="flex-1 h-[15%] bg-gradient-to-t from-[#1A1C1E] to-[#282a2c] border-t border-gray-600 transition-all">
                </div>
                <div
                  className="flex-1 h-[12%] bg-gradient-to-t from-[#1A1C1E] to-[#282a2c] border-t border-gray-600 transition-all">
                </div>
              </div>
              {/* <!-- X-Axis Labels --> */}
              <div
                className="flex justify-between mt-6 px-2 font-['JetBrains_Mono'] text-[10px] text-gray-500 uppercase tracking-widest">
                <span>00:00</span>
                <span>04:00</span>
                <span>08:00</span>
                <span>12:00</span>
                <span>16:00</span>
                <span>20:00</span>
                <span>23:59</span>
              </div>
            </div>
            {/* <!-- Sidebar Stats Column --> */}
            <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
              {/* <!-- Velocity Forecast (Enhanced as High-Fi Chart) --> */}
              <div
                className="bg-surface-container p-6 flex flex-col justify-between border border-outline-variant/10 relative overflow-hidden h-[240px]">
                <div className="z-10">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-1">
                        Velocity Forecast</h4>
                      <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-black font-mono text-on-surface">+12.4%</span>
                        <span className="text-[8px] text-[#00C853] font-bold font-mono">TRENDING UP</span>
                      </div>
                    </div>
                    <span className="material-symbols-outlined text-[#920002] text-lg">trending_up</span>
                  </div>
                </div>
                {/* <!-- Line Chart Visual --> */}
                <div className="absolute bottom-0 left-0 w-full h-1/2 overflow-hidden pointer-events-none">
                  <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 40">
                    {/* <!-- Area Gradient --> */}
                    <defs>
                      <linearGradient id="areaGradient" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0%" stopColor="#920002" stopOpacity="0.3"></stop>
                        <stop offset="100%" stopColor="#920002" stopOpacity="0"></stop>
                      </linearGradient>
                    </defs>
                    <path d="M0,40 L0,30 Q10,25 20,32 T40,28 T60,20 T80,10 L100,5 L100,40 Z"
                      fill="url(#areaGradient)"></path>
                    {/* <!-- The Main Line --> */}
                    <path className="glow-line" d="M0,30 Q10,25 20,32 T40,28 T60,20 T80,10 L100,5" fill="none"
                      stroke="#920002" stroke-width="1"></path>
                    {/* <!-- Interactive Dot --> */}
                    <circle cx="100" cy="5" fill="#920002" r="2"></circle>
                  </svg>
                </div>
                <div className="z-10 mt-4 border-t border-outline-variant/10 pt-4">
                  <p className="text-[9px] text-gray-500 uppercase font-mono tracking-tighter">ESTIMATED INFLOW
                    NEXT 60m: <span className="text-on-surface">142 VEHICLES</span></p>
                </div>
              </div>
              {/* <!-- Weekly Comparison (New Chart) --> */}
              <div className="bg-[#1A1C1E] p-6 border border-outline-variant/10 h-[240px] flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">Weekly Delta</h4>
                  <div className="flex gap-3">
                    <div className="flex items-center gap-1.5"><span
                      className="w-1.5 h-1.5 bg-[#920002]"></span><span
                        className="text-[8px] font-mono text-gray-500">CUR</span></div>
                    <div className="flex items-center gap-1.5"><span
                      className="w-1.5 h-1.5 border border-gray-600"></span><span
                        className="text-[8px] font-mono text-gray-500">PRV</span></div>
                  </div>
                </div>
                {/* <!-- Multi-line Chart --> */}
                <div className="flex-1 flex items-end gap-1 px-1">
                  {/* <!-- Monday --> */}
                  <div className="flex-1 flex flex-col justify-end gap-0.5 h-full group">
                    <div className="w-full bg-gray-800/50 border border-gray-700 h-[60%]"></div>
                    <div className="w-full bg-[#920002] h-[65%]"></div>
                    <span className="text-[7px] font-mono text-gray-600 mt-1 text-center">MON</span>
                  </div>
                  {/* <!-- Tuesday --> */}
                  <div className="flex-1 flex flex-col justify-end gap-0.5 h-full group">
                    <div className="w-full bg-gray-800/50 border border-gray-700 h-[75%]"></div>
                    <div className="w-full bg-[#920002] h-[82%]"></div>
                    <span className="text-[7px] font-mono text-gray-600 mt-1 text-center">TUE</span>
                  </div>
                  {/* <!-- Wednesday --> */}
                  <div className="flex-1 flex flex-col justify-end gap-0.5 h-full group">
                    <div className="w-full bg-gray-800/50 border border-gray-700 h-[65%]"></div>
                    <div className="w-full bg-[#920002] h-[70%]"></div>
                    <span className="text-[7px] font-mono text-gray-600 mt-1 text-center">WED</span>
                  </div>
                  {/* <!-- Thursday --> */}
                  <div className="flex-1 flex flex-col justify-end gap-0.5 h-full group">
                    <div className="w-full bg-gray-800/50 border border-gray-700 h-[85%]"></div>
                    <div className="w-full bg-[#920002] h-[92%]"></div>
                    <span className="text-[7px] font-mono text-gray-600 mt-1 text-center">THU</span>
                  </div>
                  {/* <!-- Friday --> */}
                  <div className="flex-1 flex flex-col justify-end gap-0.5 h-full group">
                    <div className="w-full bg-gray-800/50 border border-gray-700 h-[90%]"></div>
                    <div className="w-full bg-[#920002] h-[85%]"></div>
                    <span className="text-[7px] font-mono text-gray-600 mt-1 text-center">FRI</span>
                  </div>
                  {/* <!-- Saturday --> */}
                  <div className="flex-1 flex flex-col justify-end gap-0.5 h-full group">
                    <div className="w-full bg-gray-800/50 border border-gray-700 h-[40%]"></div>
                    <div className="w-full bg-[#920002] h-[45%]"></div>
                    <span className="text-[7px] font-mono text-gray-600 mt-1 text-center">SAT</span>
                  </div>
                  {/* <!-- Sunday --> */}
                  <div className="flex-1 flex flex-col justify-end gap-0.5 h-full group">
                    <div className="w-full bg-gray-800/50 border border-gray-700 h-[30%]"></div>
                    <div className="w-full bg-[#920002] h-[25%]"></div>
                    <span className="text-[7px] font-mono text-gray-600 mt-1 text-center">SUN</span>
                  </div>
                </div>
              </div>
              {/* <!-- Saturation Warning (Minimal Bento) --> */}
              <div className="bg-surface-container-high p-6 flex flex-col justify-between border-l-4 border-tertiary">
                <div>
                  <span className="material-symbols-outlined text-tertiary mb-2 text-xl">warning</span>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Saturation Warning
                  </h4>
                </div>
                <div className="mt-4">
                  <p className="text-3xl font-black font-mono text-tertiary uppercase">LEVEL 2</p>
                  <p className="text-[9px] text-gray-500 uppercase font-mono mt-1">ZONES C &amp; D REACHING 90%+
                    CAPACITY</p>
                </div>
              </div>
            </div>
            {/* <!-- Detailed Data Table --> */}
            <div className="col-span-12 bg-surface-container-low border border-outline-variant/10">
              <div className="p-6 border-b border-outline-variant/10 flex justify-between items-center">
                <h3 className="text-xs font-bold uppercase tracking-[0.2em]">Zone-Level Occupancy Logs</h3>
                <button className="text-[10px] font-mono text-[#920002] flex items-center gap-2 hover:underline">
                  <span className="material-symbols-outlined text-xs">download</span> EXPORT CSV
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left font-['JetBrains_Mono'] text-[11px]">
                  <thead className="bg-surface-container-lowest text-gray-500 uppercase tracking-tighter">
                    <tr>
                      <th className="px-6 py-4 font-normal">Timestamp</th>
                      <th className="px-6 py-4 font-normal">Zone ID</th>
                      <th className="px-6 py-4 font-normal">Capacity</th>
                      <th className="px-6 py-4 font-normal">Active Vehicles</th>
                      <th className="px-6 py-4 font-normal">Load (%)</th>
                      <th className="px-6 py-4 font-normal">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant/10">
                    <tr className="hover:bg-surface-container-highest/50 transition-colors">
                      <td className="px-6 py-4 text-on-surface">2023-10-24 14:42:01</td>
                      <td className="px-6 py-4 font-bold">ZONE-ALPHA-01</td>
                      <td className="px-6 py-4">450</td>
                      <td className="px-6 py-4">432</td>
                      <td className="px-6 py-4 text-[#920002] font-bold">96.0%</td>
                      <td className="px-6 py-4"><span
                        className="px-2 py-0.5 bg-error-container/20 text-[#920002] text-[9px] font-bold border border-[#920002]/30">CRITICAL</span>
                      </td>
                    </tr>
                    <tr className="hover:bg-surface-container-highest/50 transition-colors">
                      <td className="px-6 py-4 text-on-surface">2023-10-24 14:41:55</td>
                      <td className="px-6 py-4 font-bold">ZONE-BRAVO-02</td>
                      <td className="px-6 py-4">320</td>
                      <td className="px-6 py-4">210</td>
                      <td className="px-6 py-4">65.6%</td>
                      <td className="px-6 py-4"><span
                        className="px-2 py-0.5 bg-[#00C853]/10 text-[#00C853] text-[9px] font-bold border border-[#00C853]/30">NOMINAL</span>
                      </td>
                    </tr>
                    <tr className="hover:bg-surface-container-highest/50 transition-colors">
                      <td className="px-6 py-4 text-on-surface">2023-10-24 14:41:30</td>
                      <td className="px-6 py-4 font-bold">ZONE-CHARLIE-09</td>
                      <td className="px-6 py-4">800</td>
                      <td className="px-6 py-4">640</td>
                      <td className="px-6 py-4">80.0%</td>
                      <td className="px-6 py-4"><span
                        className="px-2 py-0.5 bg-tertiary-container/20 text-[#FFB800] text-[9px] font-bold border border-[#FFB800]/30">WARNING</span>
                      </td>
                    </tr>
                    <tr className="hover:bg-surface-container-highest/50 transition-colors">
                      <td className="px-6 py-4 text-on-surface">2023-10-24 14:40:12</td>
                      <td className="px-6 py-4 font-bold">ZONE-DELTA-04</td>
                      <td className="px-6 py-4">150</td>
                      <td className="px-6 py-4">12</td>
                      <td className="px-6 py-4">08.0%</td>
                      <td className="px-6 py-4"><span
                        className="px-2 py-0.5 bg-[#00C853]/10 text-[#00C853] text-[9px] font-bold border border-[#00C853]/30">NOMINAL</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div
                className="p-4 bg-surface-container-lowest flex justify-between items-center text-[10px] text-gray-500 font-mono border-t border-outline-variant/10">
                <span>RECORD_COUNT: 124 ENTRIES</span>
                <div className="flex gap-2">
                  <button
                    className="px-3 py-1 border border-outline-variant/20 hover:bg-surface-container-high transition-colors">PREV</button>
                  <button className="px-3 py-1 border border-[#920002] bg-[#920002]/10 text-[#920002]">1</button>
                  <button
                    className="px-3 py-1 border border-outline-variant/20 hover:bg-surface-container-high transition-colors">2</button>
                  <button
                    className="px-3 py-1 border border-outline-variant/20 hover:bg-surface-container-high transition-colors">NEXT</button>
                </div>
              </div>
            </div>
            {/* <!-- Secondary Visuals --> */}
            <div className="col-span-12 md:col-span-6 bg-surface-container-low p-6 border border-outline-variant/10">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] mb-6">Space Distribution</h3>
              <div className="h-6 w-full bg-surface-container-highest flex border border-outline-variant/20">
                <div className="h-full bg-[#920002] w-[45%]" title="Short Term"></div>
                <div className="h-full bg-[#5b403c] w-[30%]" title="Long Term"></div>
                <div className="h-full bg-outline w-[15%]" title="Reserved"></div>
                <div className="h-full bg-surface-variant w-[10%]" title="Empty"></div>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-4 font-mono text-[10px]">
                <div className="flex items-center gap-2"><span className="w-2 h-2 bg-[#920002]"></span> SHORT TERM (45%)
                </div>
                <div className="flex items-center gap-2"><span className="w-2 h-2 bg-[#5b403c]"></span> LONG TERM (30%)
                </div>
                <div className="flex items-center gap-2"><span className="w-2 h-2 bg-outline"></span> RESERVED (15%)
                </div>
                <div className="flex items-center gap-2"><span className="w-2 h-2 bg-surface-variant"></span> VACANT
                  (10%)</div>
              </div>
            </div>
            <div
              className="col-span-12 md:col-span-6 bg-surface-container-low p-6 flex flex-col justify-between border border-outline-variant/10">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] mb-4">Real-Time Heatmap</h3>
              <div
                className="aspect-video bg-surface-container-lowest overflow-hidden relative grayscale contrast-125 border border-outline-variant/20">
                <img alt="Aerial view of parking lot with vehicle positions"
                  className="w-full h-full object-cover opacity-30"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuC3KXP5HUb9lCkYCGjKh3wp51xG6LvCOvjMLSRLjDPbXCCQT03QnJ8RWO94-_so7XyTRo-Fl61EJtOpZGRtRVnvenwA2gM9dBcsqbsfaIQFPXg430I8OZf7Cco8SV-u4zB9Sgxn_mi359vv7GApvvmvgb2Y55t78NR4q4xOYD6jtGFc_FszIzKa-Vx4pGFVDuz4f-o_5RvQGLfDTUhglMfjejahxwBq7aywi_QyWM2TmAx9xqPTwecgDCODuSIRqGbVniCsqlXrn3A" />
                <div className="absolute top-2 left-2 bg-[#920002] text-white font-mono text-[8px] px-2 py-0.5">LIVE
                  SENSOR FEED // CAM-42</div>
                {/* <!-- Mock Heatmap points --> */}
                <div
                  className="absolute top-1/4 left-1/3 w-16 h-16 bg-[#920002]/20 rounded-full blur-xl animate-pulse">
                </div>
                <div className="absolute bottom-1/3 right-1/4 w-24 h-24 bg-[#920002]/15 rounded-full blur-2xl">
                </div>
                <div className="absolute top-1/2 left-1/2 w-10 h-10 bg-[#920002]/25 rounded-full blur-lg"></div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default page