import Header from "@components/Header";
import SideNav from "@/components/SideNav";

export default function Home() {
  return (
    <div>
      <Header />
      <SideNav />
      <main className="md:ml-64 pt-16 min-h-screen bg-[#0F1113]">
        <div className="p-8 max-w-7xl mx-auto space-y-8">
          <header className="flex justify-between items-end border-b border-white/5 pb-6">
            <div>
              <span
                className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.3em] text-[#920002] block mb-2">SYSTEM
                STATE: NOMINAL</span>
              <h1 className="text-4xl font-black tracking-tighter uppercase italic">Control Dashboard</h1>
            </div>
            <div className="text-right">
              <p className="font-mono text-xs text-gray-500 uppercase tracking-widest">Local Server Time</p>
              <p className="font-mono text-xl text-on-surface">14:02:55:09</p>
            </div>
          </header>
          <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-surface-container-low p-6 flex flex-col justify-between h-32 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-2">
                <span className="material-symbols-outlined text-white/10 text-4xl">directions_car</span>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-gray-500">Current Occupancy</span>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-black font-mono">84</span>
                <span className="text-sm font-mono text-gray-600">%</span>
              </div>
              <div className="w-full h-1 bg-surface-container-highest mt-2">
                <div className="h-full bg-[#920002] w-[84%]"></div>
              </div>
            </div>
            <div className="bg-surface-container-low p-6 flex flex-col justify-between h-32 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-2">
                <span className="material-symbols-outlined text-white/10 text-4xl">sensors</span>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-gray-500">Active Sensors</span>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-black font-mono">1,402</span>
                <span className="text-xs font-mono text-green-500">ONLINE</span>
              </div>
            </div>
            <div
              className="bg-surface-container-low p-6 flex flex-col justify-between h-32 relative overflow-hidden border-l-4 border-[#FFB800]">
              <div className="absolute top-0 right-0 p-2">
                <span className="material-symbols-outlined text-[#FFB800]/20 text-4xl">warning</span>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#FFB800]">System Alerts</span>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-black font-mono text-[#FFB800]">03</span>
                <span className="text-xs font-mono text-[#FFB800]/70 uppercase">Action Req</span>
              </div>
            </div>
            <div className="bg-surface-container-low p-6 flex flex-col justify-between h-32 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-2">
                <span className="material-symbols-outlined text-white/10 text-4xl">payments</span>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-gray-500">Hourly Yield</span>
              <div className="flex items-baseline gap-2">
                <span className="text-xs font-mono text-gray-500">$</span>
                <span className="text-4xl font-black font-mono">2,840</span>
              </div>
            </div>
          </section>
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <h3 className="font-black text-xl tracking-tighter uppercase">Live Feed Matrix</h3>
                <div className="flex items-center gap-2 bg-[#920002]/10 px-3 py-1 border border-[#920002]/20">
                  <div className="w-2 h-2 bg-[#920002] rounded-full pulse-red"></div>
                  <span
                    className="text-[10px] font-mono text-[#920002] font-bold tracking-widest uppercase">Network
                    Live</span>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  className="bg-surface-container-high p-2 text-xs font-mono uppercase tracking-widest border border-white/5 hover:bg-surface-bright">Grid
                  View</button>
                <button
                  className="bg-surface-container-low p-2 text-xs font-mono uppercase tracking-widest border border-white/5 hover:bg-surface-bright text-gray-500">Single
                  Feed</button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="group relative aspect-[4/3] bg-surface-container-lowest overflow-hidden">
                <img alt="Main Entrance Feed"
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity grayscale group-hover:grayscale-0"
                  data-alt="security camera perspective of a modern parking garage entrance with glowing digital signage and concrete architecture in low light"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCeIE9J-GAjF1rkFo4MG3cUDA1mikoQAXruIGAqNHVRfeXfzCOT1O7tAVBSzdAEag8E-7fe2J-fpti1dG-95Qwb1xH53KZkO0cyCvt-nzeSlOW8tTAvnz98hjcpUmPCd3fYCs9Pw_o4KPKrS1KCpd4Xjhe0RYNX3AvKRe6RkeggVeCdUTlLVlMEQPgNY2-I6AOk4hupf8108zT5yMPsofL23fHckaN_aLjmyKAZPNucfNLGg6ckLXtwk3BGNiqvBmDQdxIlgS9AmLA" />
                <div
                  className="absolute inset-0 pointer-events-none border border-white/10 group-hover:border-[#920002]/50 transition-colors">
                </div>
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span
                    className="bg-[#920002] text-white font-mono text-[9px] px-2 py-0.5 tracking-tighter">LIVE</span>
                  <span
                    className="bg-black/80 text-white font-mono text-[9px] px-2 py-0.5 tracking-tighter uppercase">CAM-01:
                    Main ENTRY</span>
                </div>
                <div className="absolute top-4 right-4 text-white/50">
                  <span className="material-symbols-outlined text-sm">signal_cellular_alt</span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                  <div className="font-mono text-[9px] text-white/40 leading-none">
                    <div>FPS: 60.0</div>
                    <div>BITRATE: 4.2 MBPS</div>
                  </div>
                  <div className="font-mono text-[10px] text-white font-bold bg-black/40 px-2">
                    2023-10-24 14:02:55
                  </div>
                </div>
              </div>
              <div className="group relative aspect-[4/3] bg-surface-container-lowest overflow-hidden">
                <img alt="Level 2 Parking Feed"
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity grayscale group-hover:grayscale-0"
                  data-alt="CCTV footage of an empty underground parking level with overhead industrial lighting and red pillars"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZXualvi2oxNzYAQTk3vLz25vSHCnYHbwjTjSEiJwGGfbEqbCHpI3nj6RNWj4Odg4jIJH0MnbmRsMgnXM5bKmppNfzgwWU6K8m0ilvhJKYxuL5838R9e7QecJygkFHHSxK-XpnxtZ6Sow3z-50triDORy-y_sWKImzLmwPKrpkyUHIsN7jjil4N8mNyZr5f9EqcAORkMlQRG30ziXUmqaTTSdtiDV2Sw_cYLWcTRyhazh2QGkWqE4zIRZmDqdkVvO7qzG-2GU4W9I" />
                <div
                  className="absolute inset-0 pointer-events-none border border-white/10 group-hover:border-[#920002]/50 transition-colors">
                </div>
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span
                    className="bg-[#920002] text-white font-mono text-[9px] px-2 py-0.5 tracking-tighter">LIVE</span>
                  <span
                    className="bg-black/80 text-white font-mono text-[9px] px-2 py-0.5 tracking-tighter uppercase">CAM-02:
                    LEVEL 2B</span>
                </div>
                <div className="absolute top-4 right-4 text-[#FFB800]">
                  <span className="material-symbols-outlined text-sm">signal_cellular_2_bar</span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                  <div className="font-mono text-[9px] text-white/40 leading-none">
                    <div>FPS: 24.0</div>
                    <div>BITRATE: 1.8 MBPS</div>
                  </div>
                  <div className="font-mono text-[10px] text-white font-bold bg-black/40 px-2">
                    2023-10-24 14:02:55
                  </div>
                </div>
              </div>
              <div className="group relative aspect-[4/3] bg-surface-container-lowest overflow-hidden">
                <img alt="Loading Dock Feed"
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity grayscale group-hover:grayscale-0"
                  data-alt="industrial loading dock area at night with high contrast shadows and yellow safety floor markings"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxxQ8mpllaaEuQ3Aoyn4Bx02beb2Baq3AcoIMy7hrW3UKbubH_f2cGpSlgpxPwOQ_nkTvNzN0SPCI7fYRlnvPxv_UIbN-o1dGK8JqQFp0TXjBoiZmxA6SVkoAOTStiSvOWlBDnjRTML9g3TanMbrKsDze8U-UZYgLYr4YrHs5ICyIc79m8tUwnAFP7cHuQQANFwkJob3wFP6PkHRaO27yfGiySVaO8qgulWl-K3xM9H99zKhwMOiQCivQspw3FtK8AwoJaUru4LWQ" />
                <div
                  className="absolute inset-0 pointer-events-none border border-white/10 group-hover:border-[#920002]/50 transition-colors">
                </div>
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span
                    className="bg-[#920002] text-white font-mono text-[9px] px-2 py-0.5 tracking-tighter">LIVE</span>
                  <span
                    className="bg-black/80 text-white font-mono text-[9px] px-2 py-0.5 tracking-tighter uppercase">CAM-03:
                    LOAD DOCK</span>
                </div>
                <div className="absolute top-4 right-4 text-white/50">
                  <span className="material-symbols-outlined text-sm">signal_cellular_alt</span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                  <div className="font-mono text-[9px] text-white/40 leading-none">
                    <div>FPS: 60.0</div>
                    <div>BITRATE: 5.1 MBPS</div>
                  </div>
                  <div className="font-mono text-[10px] text-white font-bold bg-black/40 px-2">
                    2023-10-24 14:02:55
                  </div>
                </div>
              </div>
              <div className="group relative aspect-[4/3] bg-surface-container-lowest overflow-hidden">
                <img alt="EV Charging Station Feed"
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity grayscale group-hover:grayscale-0"
                  data-alt="electric vehicle charging row in a parking lot with neon blue lighting elements and sleek modern cars"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuASC9NZU4u89tXE3qR83-33Rnc7CZxKlxmCJa1OuJGGlL4NkJ0csvdVzUmNeznNHO8s-HroXuXCrxb6pv6LVBLi2nL68iupHjM_AamNcnqWQx2m4R-2EM4L88zooeEBl2_Q3GUmJasnZp6wVn2iU627toK7LVEQxcVVytgSRgEdMtrvNT_CBg9ZqfbaKhS1PYaLkTOorN7Q56-YzcwFQtwaLRVv62CS3rCLUX4xA3HLf3g-TW0W4Ki5uP2P7NZQ1THNUoqSF08zMN0" />
                <div
                  className="absolute inset-0 pointer-events-none border border-white/10 group-hover:border-[#920002]/50 transition-colors">
                </div>
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span
                    className="bg-[#920002] text-white font-mono text-[9px] px-2 py-0.5 tracking-tighter">LIVE</span>
                  <span
                    className="bg-black/80 text-white font-mono text-[9px] px-2 py-0.5 tracking-tighter uppercase">CAM-04:
                    EV SECTOR</span>
                </div>
                <div className="absolute top-4 right-4 text-white/50">
                  <span className="material-symbols-outlined text-sm">signal_cellular_alt</span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                  <div className="font-mono text-[9px] text-white/40 leading-none">
                    <div>FPS: 45.0</div>
                    <div>BITRATE: 3.2 MBPS</div>
                  </div>
                  <div className="font-mono text-[10px] text-white font-bold bg-black/40 px-2">
                    2023-10-24 14:02:55
                  </div>
                </div>
              </div>
              <div className="group relative aspect-[4/3] bg-surface-container-lowest overflow-hidden">
                <img alt="Rooftop Parking Feed"
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity grayscale group-hover:grayscale-0"
                  data-alt="outdoor rooftop parking area during dusk with streetlights coming on and urban skyline in the distance"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4Q7SmZffmvrbNXbDu5uYz3nlhDmKaUuYXH9YZgcPKv3mqoGD5v4_iVouJLZjE8uObIBo4vE-dLXFowqDB4YWVGBn4l1LrdTiU8dsga7B_RfclQomO3NR1X5Sx0LgPw0DaFXwpgLPKJqmb4rM-hxU3_hoRjJQOMYb0RmLs3iB19mRL9OrsyCqCStp76ncQUlzubRw41E5iqEl8a0zfcnqoBaGrqmbIWOYBMBYCb_xsHGuzGIoKdyiJSPjP9Jbr8Kwcjkh0GKLW5tI" />
                <div
                  className="absolute inset-0 pointer-events-none border border-white/10 group-hover:border-[#920002]/50 transition-colors">
                </div>
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span
                    className="bg-[#920002] text-white font-mono text-[9px] px-2 py-0.5 tracking-tighter">LIVE</span>
                  <span
                    className="bg-black/80 text-white font-mono text-[9px] px-2 py-0.5 tracking-tighter uppercase">CAM-05:
                    ROOF NORTH</span>
                </div>
                <div className="absolute top-4 right-4 text-[#920002]">
                  <span
                    className="material-symbols-outlined text-sm">signal_cellular_connected_no_internet_4_bar</span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                  <div className="font-mono text-[9px] text-white/40 leading-none">
                    <div>FPS: 05.0</div>
                    <div>BITRATE: 0.4 MBPS</div>
                  </div>
                  <div className="font-mono text-[10px] text-white font-bold bg-black/40 px-2">
                    2023-10-24 14:02:55
                  </div>
                </div>
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 pointer-events-none">
                  <span
                    className="font-mono text-[10px] text-[#FFB800] tracking-[0.2em] uppercase font-bold">Signal
                    Degradation Detected</span>
                </div>
              </div>
              <div
                className="group relative aspect-[4/3] bg-surface-container-lowest overflow-hidden border-2 border-[#920002]/30">
                <img alt="Security Hub Feed"
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity grayscale group-hover:grayscale-0"
                  data-alt="interior view of a security booth with multiple monitors glowing in a dark room"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCATzMlIrapngSag3FYf3_fe7_Fin2orys_1dpPYizCZL4UkQFoFkYPKLxyfTZuGp1_z6kpAzmaHbL3GLVM9iAvAkbQiul7vSvHnpO-KHxFXVLdBfZImBoUBzbBd_hen8kWjqBuay1yZIYUwQMzrZwONB1ZS7osEexLHU27v1wA17cpiiKMoxZdx1eerLRmqF1lDHr9mzjGaSiVFXM37H9sp52D-lLt2T3IFF9c8xqCFSykNv_bpYx8-SsqmAE5GgolpOb-NHPEroU" />
                <div
                  className="absolute inset-0 pointer-events-none border border-white/10 group-hover:border-[#920002]/50 transition-colors">
                </div>
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span
                    className="bg-[#920002] text-white font-mono text-[9px] px-2 py-0.5 tracking-tighter">LIVE</span>
                  <span
                    className="bg-black/80 text-white font-mono text-[9px] px-2 py-0.5 tracking-tighter uppercase">CAM-06:
                    SEC HUB</span>
                </div>
                <div className="absolute top-4 right-4 text-white/50">
                  <span className="material-symbols-outlined text-sm">signal_cellular_alt</span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                  <div className="font-mono text-[9px] text-white/40 leading-none">
                    <div>FPS: 60.0</div>
                    <div>BITRATE: 4.8 MBPS</div>
                  </div>
                  <div className="font-mono text-[10px] text-white font-bold bg-black/40 px-2">
                    2023-10-24 14:02:55
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-surface-container-low p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-white/5 pb-2">
                <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-gray-400">Recent System Logs</h4>
                <span className="font-mono text-[10px] text-[#920002]">REF_IDX: 9820-A</span>
              </div>
              <div className="space-y-2 font-mono text-[10px] tracking-wider">
                <div className="flex gap-4 p-2 bg-[#0F1113]">
                  <span className="text-gray-600">14:01:22</span>
                  <span className="text-green-500">[AUTH]</span>
                  <span className="text-gray-300">ADMINISTRATOR LOGIN SUCCESSFUL - TERMINAL_04</span>
                </div>
                <div className="flex gap-4 p-2">
                  <span className="text-gray-600">14:00:45</span>
                  <span className="text-[#FFB800]">[WARN]</span>
                  <span className="text-gray-300">SENSOR_DEGRADATION: LEVEL 4 SECTOR G</span>
                </div>
                <div className="flex gap-4 p-2">
                  <span className="text-gray-600">13:58:12</span>
                  <span className="text-[#920002]">[CRIT]</span>
                  <span className="text-gray-300">GATE_MALFUNCTION: SOUTH ENTRANCE BYPASS ACTIVE</span>
                </div>
                <div className="flex gap-4 p-2">
                  <span className="text-gray-600">13:55:01</span>
                  <span className="text-blue-500">[INFO]</span>
                  <span className="text-gray-300">SYSTEM BACKUP COMPLETED: CORE_DATABASE_V12</span>
                </div>
              </div>
            </div>
            <div className="bg-surface-container-low p-6 flex flex-col gap-4">
              <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-gray-400">Network Topology</h4>
              <div className="flex-1 bg-surface-container-lowest relative">
                <div className="absolute inset-0 opacity-20 grayscale bg-[url('https://replicate.delivery/xpb/map-texture.png')] bg-cover"
                  data-location="Chicago"></div>
                <div className="relative z-10 p-4 space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="font-mono text-[10px] text-gray-500">Latency</span>
                    <span className="font-mono text-[10px] text-green-500">12ms</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-mono text-[10px] text-gray-500">Packet Loss</span>
                    <span className="font-mono text-[10px] text-white">0.00%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-mono text-[10px] text-gray-500">Node Status</span>
                    <span
                      className="font-mono text-[10px] text-white bg-green-900/30 px-2 uppercase">Healthy</span>
                  </div>
                  <div className="pt-4">
                    <div className="h-[2px] w-full bg-white/5 relative">
                      <div className="absolute top-0 left-0 h-full bg-[#920002] w-3/4"></div>
                    </div>
                    <span className="font-mono text-[9px] text-gray-600 mt-1 block">Storage Array: 7.2TB /
                      10TB</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
