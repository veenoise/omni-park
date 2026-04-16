import Header from "@/components/Header"
import SideNav from "@/components/SideNav"

const page = () => {
  return (
    <div>
      <Header />
      <SideNav />
      <main className="md:ml-64 flex-1 overflow-y-auto bg-[#0F1113] pt-24 px-8 pb-8 space-y-12">
        {/* <!-- SECTION 1: General Settings --> */}
        <section id="general-config">
          <div className="mb-6 flex items-center gap-3">
            <div className="w-1 h-6 bg-[#920002]"></div>
            <h2 className="text-lg font-black tracking-tight uppercase">System Configuration</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#1A1C1E] p-6 col-span-2">
              <label className="block text-[10px] uppercase tracking-widest text-gray-500 mb-2 mono-text">01.
                Identity_Name</label>
              <input
                className="w-full bg-surface-container-highest border-none border-l-4 border-[#920002] focus:ring-0 text-on-surface p-3 mono-text text-sm"
                type="text" defaultValue="OMNIPARK_CENTRAL_01" />
              <div className="grid grid-cols-2 gap-6 mt-6">
                <div>
                  <label
                    className="block text-[10px] uppercase tracking-widest text-gray-500 mb-2 mono-text">02.
                    Geo_Timezone</label>
                  <select
                    className="w-full bg-surface-container-highest border-none focus:ring-0 text-on-surface p-3 mono-text text-sm">
                    <option>UTC-05:00 Eastern Time</option>
                    <option>UTC+00:00 Greenwich</option>
                  </select>
                </div>
                <div>
                  <label
                    className="block text-[10px] uppercase tracking-widest text-gray-500 mb-2 mono-text">03.
                    Heartbeat_ms</label>
                  <input
                    className="w-full bg-surface-container-highest border-none focus:ring-0 text-on-surface p-3 mono-text text-sm"
                    type="number" defaultValue="1500" />
                </div>
              </div>
            </div>
            <div className="bg-[#1A1C1E] p-6 flex flex-col justify-between">
              <div>
                <span
                  className="block text-[10px] uppercase tracking-widest text-[#920002] mb-1 font-bold">System
                  Status</span>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
                  <span className="mono-text text-xl font-bold">OPERATIONAL</span>
                </div>
              </div>
              <button
                className="w-full bg-[#920002] text-white py-3 font-bold uppercase tracking-widest text-xs hover:brightness-110 active:scale-[0.98] transition-all">Update
                Kernel</button>
            </div>
          </div>
        </section>
        {/* <!-- SECTION 2: IoT Node Management --> */}
        <section id="iot-matrix">
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-1 h-6 bg-[#920002]"></div>
              <h2 className="text-lg font-black tracking-tight uppercase">IoT Node Matrix (ESP32-CAM)</h2>
            </div>
            <span className="mono-text text-xs text-gray-500">Active Nodes: 04 / Total: 08</span>
          </div>
          <div className="bg-[#1A1C1E] overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr
                  className="bg-surface-container-high mono-text text-[10px] text-gray-400 uppercase tracking-tighter">
                  <th className="p-4 border-b border-[#5b403c]/15">ID</th>
                  <th className="p-4 border-b border-[#5b403c]/15">IP_ADDRESS</th>
                  <th className="p-4 border-b border-[#5b403c]/15">MAC_ID</th>
                  <th className="p-4 border-b border-[#5b403c]/15">STREAM_HD</th>
                  <th className="p-4 border-b border-[#5b403c]/15">MOTION_TRG</th>
                  <th className="p-4 border-b border-[#5b403c]/15">STATUS</th>
                </tr>
              </thead>
              <tbody className="mono-text text-sm">
                <tr className="hover:bg-[#282a2c] transition-colors border-b border-[#5b403c]/10">
                  <td className="p-4 font-bold text-[#920002]">NODE_A1</td>
                  <td className="p-4">192.168.1.104</td>
                  <td className="p-4 text-gray-500">BC:DD:C2:88:E1:02</td>
                  <td className="p-4">
                    <div className="w-10 h-5 bg-[#920002] relative cursor-pointer">
                      <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white"></div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="w-10 h-5 bg-surface-container-highest relative cursor-pointer">
                      <div className="absolute left-0.5 top-0.5 w-4 h-4 bg-gray-500"></div>
                    </div>
                  </td>
                  <td className="p-4 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-primary"></span>
                    <span className="text-[10px] uppercase">Online</span>
                  </td>
                </tr>
                <tr className="hover:bg-[#282a2c] transition-colors border-b border-[#5b403c]/10">
                  <td className="p-4 font-bold text-[#920002]">NODE_A2</td>
                  <td className="p-4">192.168.1.105</td>
                  <td className="p-4 text-gray-500">BC:DD:C2:88:E1:44</td>
                  <td className="p-4">
                    <div className="w-10 h-5 bg-surface-container-highest relative cursor-pointer">
                      <div className="absolute left-0.5 top-0.5 w-4 h-4 bg-gray-500"></div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="w-10 h-5 bg-[#920002] relative cursor-pointer">
                      <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white"></div>
                    </div>
                  </td>
                  <td className="p-4 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-primary"></span>
                    <span className="text-[10px] uppercase">Online</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
        {/* <!-- SECTION 3: User Access Grid --> */}
        <section id="access-control">
          <div className="mb-6 flex items-center gap-3">
            <div className="w-1 h-6 bg-[#920002]"></div>
            <h2 className="text-lg font-black tracking-tight uppercase">Authorized Personnel</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* <!-- User Card 1 --> */}
            <div className="bg-[#1A1C1E] p-4 flex flex-col gap-4 relative overflow-hidden group">
              <div className="flex items-center gap-4">
                <img className="w-12 h-12 grayscale group-hover:grayscale-0 transition-all object-cover"
                  data-alt="professional portrait of a system administrator in industrial setting with neutral lighting and sharp focus"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVWYoTl3Ml6AmzBBhF0kmUBU-XQ0pxzv5_ZjSoGWMcM_hDLH0eMkdYHoTF2hTpCfWEKNllM6TrGTe5JxMtykBF_F0QDG8TxjLDeMT_DRT8r4ZylDywRCeEywShuvVCB3DWJWrBL9emRGxU4d2gtAjvJgq09R105CqIFPALME-WWpBhujYZB5LWzNOQ3-y6S-lmzxUTB6Tbqs9O6takSNPqk_OIv80e4waS0m26bcO_W1cEjXngfSLQqG7MyKg6SxL0Y9lrJaq8fD8" />
                <div className="flex flex-col">
                  <span className="font-bold text-sm">MARCUS_VANE</span>
                  <span className="mono-text text-[10px] text-gray-500">ID: 8842-X</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span
                  className="bg-[#920002]/20 text-[#920002] px-2 py-0.5 text-[10px] font-bold uppercase mono-text">SUPER_ADMIN</span>
                <span
                  className="material-symbols-outlined text-sm text-gray-600 cursor-pointer hover:text-white">edit</span>
              </div>
              <div className="absolute -right-2 -bottom-2 opacity-5 text-6xl font-black mono-text select-none">
                ROOT</div>
            </div>
            {/* <!-- User Card 2 --> */}
            <div className="bg-[#1A1C1E] p-4 flex flex-col gap-4 relative overflow-hidden group">
              <div className="flex items-center gap-4">
                <img className="w-12 h-12 grayscale group-hover:grayscale-0 transition-all object-cover"
                  data-alt="technical specialist woman in data center with blue ambient lighting and focused expression"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAp2g-eQJqELcmqaFXap3NoKhUs7acu4JrvBiaBE7TeQqLFpkerAx03wyBso-Ua86hqZ3TT9XsFUpZ2m1GOFCJCd-nIiUFzVbQxP_RkJJql8nAh5Sls4cK-m4gNk6eVvx2UF4f8mr-akXSqK8UIfJKZOBlc3MFqD-gbPBDdE2Z6p0lhjmhM2qS5wEnml-R2a1e5AsaEW98Itdgfi_LhrDriko8sPpsBB4YNirQeDVZZ0xHWAQ1sVIeVtQwsFVpH0rfrpe_4xY6EKwc" />
                <div className="flex flex-col">
                  <span className="font-bold text-sm">ELARA_KENT</span>
                  <span className="mono-text text-[10px] text-gray-500">ID: 8843-X</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span
                  className="bg-surface-container-highest text-gray-400 px-2 py-0.5 text-[10px] font-bold uppercase mono-text">OPERATOR_LV2</span>
                <span
                  className="material-symbols-outlined text-sm text-gray-600 cursor-pointer hover:text-white">edit</span>
              </div>
            </div>
          </div>
        </section>
        {/* <!-- SECTION 4: Notification Logic --> */}
        <section className="pb-12" id="alert-logic">
          <div className="mb-6 flex items-center gap-3">
            <div className="w-1 h-6 bg-[#920002]"></div>
            <h2 className="text-lg font-black tracking-tight uppercase">Notification Logic &amp; Thresholds</h2>
          </div>
          <div className="bg-[#1A1C1E] p-8 space-y-12">
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <div>
                  <h3 className="font-bold text-sm uppercase">Saturation Warning</h3>
                  <p className="text-xs text-gray-500">Trigger alert when parking capacity exceeds defined
                    percentage.</p>
                </div>
                <span className="mono-text text-2xl font-black text-[#920002]">90%</span>
              </div>
              <div className="h-2 bg-surface-container-highest w-full relative">
                <div className="h-full bg-[#920002]" style={{ width: "90%" }}></div>
                <div className="absolute -top-2 left-[90%] w-1 h-6 bg-white shadow-xl"></div>
              </div>
              <div className="flex justify-between mono-text text-[10px] text-gray-600">
                <span>0%_EMPTY</span>
                <span>100%_FULL</span>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-4">
                <div className="flex justify-between items-end">
                  <h3 className="font-bold text-xs uppercase">Node Offline Delay (s)</h3>
                  <span className="mono-text text-lg font-bold">120s</span>
                </div>
                <div className="h-1.5 bg-surface-container-highest w-full relative">
                  <div className="h-full bg-gray-500" style={{ width: "40%" }}></div>
                  <div className="absolute -top-1.5 left-[40%] w-1 h-4 bg-[#920002]"></div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-end">
                  <h3 className="font-bold text-xs uppercase">Motion Log Frequency</h3>
                  <span className="mono-text text-lg font-bold">HIGH</span>
                </div>
                <div className="flex gap-1">
                  <div className="flex-1 h-1.5 bg-[#920002]"></div>
                  <div className="flex-1 h-1.5 bg-[#920002]"></div>
                  <div className="flex-1 h-1.5 bg-[#920002]"></div>
                  <div className="flex-1 h-1.5 bg-surface-container-highest"></div>
                  <div className="flex-1 h-1.5 bg-surface-container-highest"></div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default page