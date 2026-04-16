import Header from "@/components/Header"
import SideNav from "@/components/SideNav"

const page = () => {
  return (
    <div>
      <Header />
      <SideNav />
      <main className="md:ml-64 pt-16 min-h-screen">
        <div className="p-8">
          {/* <!-- Breadcrumbs & Status Bar --> */}
          <div className="flex justify-between items-end mb-8">
            <div>
              <span className="mono text-[10px] text-[#920002] tracking-[0.3em] font-bold">CORE_SYSTEM /
                LOG_MONITOR</span>
              <h2 className="text-3xl font-black tracking-tighter mt-1 uppercase">Terminal Output</h2>
            </div>
            <div className="flex gap-4">
              <div className="bg-surface-container-low px-4 py-2 flex items-center gap-3">
                <div className="w-2 h-2 bg-[#00FF41] animate-pulse"></div>
                <span className="mono text-[10px] tracking-widest text-on-surface">Uptime: 142:22:18</span>
              </div>
              <div className="bg-surface-container-low px-4 py-2 flex items-center gap-3">
                <span className="material-symbols-outlined text-sm text-[#FFB800]" data-icon="memory">memory</span>
                <span className="mono text-[10px] tracking-widest text-on-surface">CPU Load: 14%</span>
              </div>
            </div>
          </div>
          {/* <!-- Dashboard Metric Bento --> */}
          <div className="grid grid-cols-12 gap-1 mb-8">
            <div className="col-span-3 bg-surface-container-low p-6">
              <p className="mono text-[10px] text-gray-500 mb-2 uppercase tracking-widest">Total Events</p>
              <h3 className="mono text-4xl font-bold">1,248,302</h3>
              <div className="mt-4 h-1 bg-surface-container-highest w-full relative">
                <div className="absolute inset-y-0 left-0 bg-[#920002]"
                  style={{ width: "65%" }}
                ></div>
              </div>
            </div>
            <div className="col-span-3 bg-surface-container-low p-6">
              <p className="mono text-[10px] text-gray-500 mb-2 uppercase tracking-widest">ESP32 Clusters</p>
              <h3 className="mono text-4xl font-bold">42 <span className="text-xs text-[#00FF41]">ONLINE</span></h3>
              <div className="mt-4 flex gap-1">
                <div className="w-full h-1 bg-[#00FF41]"></div>
                <div className="w-full h-1 bg-[#00FF41]"></div>
                <div className="w-full h-1 bg-[#00FF41]"></div>
                <div className="w-full h-1 bg-surface-container-highest"></div>
              </div>
            </div>
            <div
              className="col-span-6 bg-surface-container-low p-6 flex flex-col justify-between overflow-hidden relative">
              <div className="flex justify-between items-start z-10">
                <div>
                  <p className="mono text-[10px] text-gray-500 mb-2 uppercase tracking-widest">Packet Velocity</p>
                  <h3 className="mono text-4xl font-bold">4.2 <span className="text-lg">MB/S</span></h3>
                </div>
                <div className="text-right">
                  <span className="mono text-[10px] text-[#FFB800] tracking-widest">LATENCY: 12MS</span>
                </div>
              </div>
              {/* <!-- Peak Chart Background --> */}
              <div className="absolute bottom-0 left-0 right-0 h-16 opacity-30">
                <svg className="w-full h-full preserve-3d" preserveAspectRatio="none" viewBox="0 0 400 100">
                  <path
                    d="M0,80 L40,60 L80,90 L120,40 L160,70 L200,20 L240,50 L280,10 L320,60 L360,30 L400,50 L400,100 L0,100 Z"
                    fill="#920002"></path>
                  <path
                    d="M0,80 L40,60 L80,90 L120,40 L160,70 L200,20 L240,50 L280,10 L320,60 L360,30 L400,50"
                    fill="none" stroke="#ffb4a9" strokeWidth="1.5"></path>
                </svg>
              </div>
            </div>
          </div>
          {/* <!-- Advanced Filters --> */}
          <div className="flex items-center gap-1 mb-1">
            <button
              className="bg-[#1A1C1E] hover:bg-[#282a2c] px-6 py-3 mono text-[10px] tracking-[0.2em] text-white flex items-center gap-2 border-l-4 border-[#920002]">
              <span className="material-symbols-outlined text-sm" data-icon="filter_list">filter_list</span> ALL_LOGS
            </button>
            <button
              className="bg-surface-container-low hover:bg-[#282a2c] px-6 py-3 mono text-[10px] tracking-[0.2em] text-gray-400">
              ERRORS_ONLY
            </button>
            <button
              className="bg-surface-container-low hover:bg-[#282a2c] px-6 py-3 mono text-[10px] tracking-[0.2em] text-gray-400">
              ESP32_CAM_NODES
            </button>
            <button
              className="bg-surface-container-low hover:bg-[#282a2c] px-6 py-3 mono text-[10px] tracking-[0.2em] text-gray-400">
              DATABASE_SYSCALLS
            </button>
            <div className="ml-auto flex gap-1">
              <button className="bg-surface-container-low p-3 hover:text-white transition-colors">
                <span className="material-symbols-outlined" data-icon="download">download</span>
              </button>
              <button className="bg-surface-container-low p-3 hover:text-white transition-colors">
                <span className="material-symbols-outlined" data-icon="refresh">refresh</span>
              </button>
            </div>
          </div>
          {/* <!-- Log Stream Table --> */}
          <div className="bg-[#0c0e10] overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-surface-container-low text-left">
                  <th
                    className="px-6 py-4 mono text-[10px] text-gray-500 uppercase tracking-widest font-bold border-b border-surface-container-highest">
                    Timestamp</th>
                  <th
                    className="px-6 py-4 mono text-[10px] text-gray-500 uppercase tracking-widest font-bold border-b border-surface-container-highest">
                    Source Node</th>
                  <th
                    className="px-6 py-4 mono text-[10px] text-gray-500 uppercase tracking-widest font-bold border-b border-surface-container-highest">
                    IP Address</th>
                  <th
                    className="px-6 py-4 mono text-[10px] text-gray-500 uppercase tracking-widest font-bold border-b border-surface-container-highest">
                    Status</th>
                  <th
                    className="px-6 py-4 mono text-[10px] text-gray-500 uppercase tracking-widest font-bold border-b border-surface-container-highest">
                    Payload/Event</th>
                </tr>
              </thead>
              <tbody className="mono text-[11px] tracking-wider divide-y divide-surface-container-highest/30">
                <tr className="hover:bg-surface-container-low/50 transition-colors group">
                  <td className="px-6 py-3 text-gray-400">2023-11-24 14:02:18.423</td>
                  <td className="px-6 py-3 text-on-surface font-bold">CAM_ENTRY_04</td>
                  <td className="px-6 py-3 text-blue-400">192.168.1.104</td>
                  <td className="px-6 py-3">
                    <span
                      className="px-2 py-0.5 bg-[#00FF41]/10 text-[#00FF41] border border-[#00FF41]/20">HEALTHY</span>
                  </td>
                  <td className="px-6 py-3 text-gray-500">
                    <span className="text-white">FR_MATCH:</span> LICENSE_PLATE[ABC-1234] MATCHED IN WH_LIST.
                    GATE_TRIGGER: SUCCESS.
                  </td>
                </tr>
                <tr className="hover:bg-surface-container-low/50 transition-colors bg-surface-container-low/10">
                  <td className="px-6 py-3 text-gray-400">2023-11-24 14:02:17.912</td>
                  <td className="px-6 py-3 text-on-surface font-bold">NODE_ESP32_A2</td>
                  <td className="px-6 py-3 text-blue-400">192.168.1.201</td>
                  <td className="px-6 py-3">
                    <span
                      className="px-2 py-0.5 bg-[#920002]/10 text-[#ffb4a9] border border-[#920002]/40">ALERT</span>
                  </td>
                  <td className="px-6 py-3 text-gray-500">
                    <span className="text-[#ffb4a9]">I2C_TIMEOUT:</span> SENSOR_BME280 UNRESPONSIVE ON BUS 0.
                    ATTEMPTING SOFT_REBOOT...
                  </td>
                </tr>
                <tr className="hover:bg-surface-container-low/50 transition-colors">
                  <td className="px-6 py-3 text-gray-400">2023-11-24 14:02:16.115</td>
                  <td className="px-6 py-3 text-on-surface font-bold">GATEWAY_CORE_01</td>
                  <td className="px-6 py-3 text-blue-400">10.0.0.1</td>
                  <td className="px-6 py-3">
                    <span
                      className="px-2 py-0.5 bg-[#FFB800]/10 text-[#FFB800] border border-[#FFB800]/20">WARN</span>
                  </td>
                  <td className="px-6 py-3 text-gray-500">
                    <span className="text-white">HEARTBEAT_DELAY:</span> PEER[CAM_EXIT_02] RESPONSE TIME &gt;
                    500MS. NETWORK CONGESTION DETECTED.
                  </td>
                </tr>
                <tr className="hover:bg-surface-container-low/50 transition-colors">
                  <td className="px-6 py-3 text-gray-400">2023-11-24 14:02:15.882</td>
                  <td className="px-6 py-3 text-on-surface font-bold">CAM_LEVEL_2_B</td>
                  <td className="px-6 py-3 text-blue-400">192.168.1.115</td>
                  <td className="px-6 py-3">
                    <span
                      className="px-2 py-0.5 bg-[#00FF41]/10 text-[#00FF41] border border-[#00FF41]/20">HEALTHY</span>
                  </td>
                  <td className="px-6 py-3 text-gray-500">
                    <span className="text-white">MD_EVENT:</span> MOTION DETECTED IN ZONE [B4]. INITIATING
                    STREAM_BUFF_UPLINK.
                  </td>
                </tr>
                <tr className="hover:bg-surface-container-low/50 transition-colors bg-surface-container-low/10">
                  <td className="px-6 py-3 text-gray-400">2023-11-24 14:02:14.401</td>
                  <td className="px-6 py-3 text-on-surface font-bold">AUTH_SERVER</td>
                  <td className="px-6 py-3 text-blue-400">172.16.0.12</td>
                  <td className="px-6 py-3">
                    <span
                      className="px-2 py-0.5 bg-[#920002]/10 text-[#ffb4a9] border border-[#920002]/40">ALERT</span>
                  </td>
                  <td className="px-6 py-3 text-gray-500">
                    <span className="text-[#ffb4a9]">UNAUTHORIZED_ACCESS:</span> MULTIPLE FAILED LOGIN ATTEMPTS
                    ON ADMIN_CONSOLE. IP_BLOCKED.
                  </td>
                </tr>
                <tr className="hover:bg-surface-container-low/50 transition-colors">
                  <td className="px-6 py-3 text-gray-400">2023-11-24 14:02:13.002</td>
                  <td className="px-6 py-3 text-on-surface font-bold">CAM_ENTRY_01</td>
                  <td className="px-6 py-3 text-blue-400">192.168.1.101</td>
                  <td className="px-6 py-3">
                    <span
                      className="px-2 py-0.5 bg-[#00FF41]/10 text-[#00FF41] border border-[#00FF41]/20">HEALTHY</span>
                  </td>
                  <td className="px-6 py-3 text-gray-500">
                    <span className="text-white">STREAM_START:</span> 1080P@30FPS H.264 UPLINK ESTABLISHED.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          {/* <!-- Footer Pagination / Live Switcher --> */}
          <div className="mt-1 flex justify-between items-center bg-surface-container-low px-6 py-4">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-5 bg-surface-container-highest relative">
                  <div className="absolute right-1 top-1 bottom-1 w-3 bg-[#920002]"></div>
                </div>
                <span className="mono text-[10px] tracking-widest uppercase">Live Tail</span>
              </div>
              <span className="mono text-[10px] text-gray-500 tracking-widest">SHOWING 15 OF 128.4K EVENTS</span>
            </div>
            <div className="flex gap-1">
              <button
                className="w-10 h-10 flex items-center justify-center bg-[#0c0e10] hover:text-white transition-colors">
                <span className="material-symbols-outlined" data-icon="chevron_left">chevron_left</span>
              </button>
              <button
                className="w-10 h-10 flex items-center justify-center bg-[#1A1C1E] text-white mono text-xs font-bold">1</button>
              <button
                className="w-10 h-10 flex items-center justify-center bg-[#0c0e10] hover:bg-[#1A1C1E] transition-colors mono text-xs">2</button>
              <button
                className="w-10 h-10 flex items-center justify-center bg-[#0c0e10] hover:bg-[#1A1C1E] transition-colors mono text-xs">3</button>
              <button
                className="w-10 h-10 flex items-center justify-center bg-[#0c0e10] hover:text-white transition-colors">
                <span className="material-symbols-outlined" data-icon="chevron_right">chevron_right</span>
              </button>
            </div>
          </div>
        </div>
        {/* <!-- System Diagnostics Side Drawer Overlay --> */}
        <div className="fixed right-8 bottom-8 w-80 industrial-glass border border-white/5 p-6 shadow-2xl">
          <div className="flex justify-between items-center mb-6">
            <span className="mono text-[10px] tracking-widest text-[#920002] font-bold">SYS_HEALTH</span>
            <span className="material-symbols-outlined text-sm cursor-pointer" data-icon="close">close</span>
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="mono text-[10px] uppercase text-gray-400">Database Engine</span>
              <span className="mono text-[10px] text-[#00FF41]">OPTIMAL</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="mono text-[10px] uppercase text-gray-400">Storage Cluster</span>
              <span className="mono text-[10px] text-[#00FF41]">84% FREE</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="mono text-[10px] uppercase text-gray-400">Neural Engine</span>
              <span className="mono text-[10px] text-[#FFB800]">RECALIBRATING</span>
            </div>
          </div>
          <button
            className="w-full mt-6 py-3 border border-[#920002]/30 text-[#ffb4a9] mono text-[10px] uppercase tracking-[0.2em] hover:bg-[#920002]/10 transition-all">
            Run Diagnostics
          </button>
        </div>
      </main>
    </div>
  )
}

export default page