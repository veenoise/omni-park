import Header from "@/components/Header"
import SideNav from "@/components/SideNav"

const page = () => {
  return (
    <div>
      <Header />
      <SideNav />
      <main className="md:ml-64 pt-20 p-6 min-h-screen bg-surface-container-lowest">
        {/* <!-- Header Controls --> */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <p className="technical-label text-primary-container text-sm mb-1">SYSTEM_STATUS: MONITORING</p>
            <h1 className="text-4xl font-black font-headline tracking-tighter uppercase">Live Feed Matrix</h1>
          </div>
          <div className="flex bg-surface-container h-12">
            <button
              className="px-6 flex items-center gap-2 bg-primary-container text-on-primary-container font-bold technical-label text-xs">
              <span className="material-symbols-outlined text-sm">grid_view</span>
              GRID VIEW
            </button>
            <button
              className="px-6 flex items-center gap-2 hover:bg-surface-container-high transition-colors technical-label text-xs text-gray-400">
              <span className="material-symbols-outlined text-sm">filter_none</span>
              SINGLE FEED
            </button>
          </div>
        </div>
        {/* <!-- Grid Matrix --> */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {/* <!-- Feed 1: Normal --> */}
          <div
            className="aspect-[4/3] bg-surface-container-low relative group overflow-hidden border-l-4 border-primary-container">
            <img className="absolute inset-0 w-full h-auto object-cover opacity-80 group-hover:opacity-100 transition-opacity"
              data-alt="CCTV perspective of a modern dark concrete parking garage with yellow markings and low industrial lighting"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC31_pQcAnUKKLbGuZWUJ0XfGv9JOdBkFENR6ObaSZY8v5MzNocytATA_-tt5uHHDHfFvblr5DDjSfrXy43dt24btZHtM8WqrwwqTo33ZybchL-AnD4YskkawbZzQmZwkkb417ppzrWRdbFwXkD7VDmaWa0rTfstDD7hfZzPX8lpCvJtacVde3gWpmnPpleMbZK0FfjvSBduGr6Oj7nIDi9Ne3UTbbaZ--uRenu3nVbFmeKxLQyMPzA4RWFqwDojU3ZkGtahVBDeZo" />
            <div className="absolute inset-0 scanline-overlay"></div>
            <div className="absolute top-3 left-3 flex items-center gap-2">
              <div
                className="w-2 h-2 rounded-full bg-primary-container animate-pulse shadow-[0_0_8px_rgba(146,0,2,0.8)]">
              </div>
              <span
                className="technical-label text-[10px] font-bold text-white bg-primary-container px-1.5 py-0.5">LIVE</span>
            </div>
            <div className="absolute top-3 right-3">
              <span className="material-symbols-outlined text-tertiary text-sm"
                style={{ fontVariationSettings: 'FILL 1' }}
              >signal_cellular_4_bar</span>
            </div>
            <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-[#0F1113] to-transparent">
              <div className="flex justify-between items-end">
                <div>
                  <p className="technical-label text-xs font-bold text-white mb-1">CAM-01: ENTRY A</p>
                  <div className="flex gap-3 technical-label text-[9px] text-gray-400">
                    <span>3.2 MBPS</span>
                    <span>30 FPS</span>
                  </div>
                </div>
                <span className="technical-label text-[9px] text-gray-500">2023-10-24 14:32:01.04</span>
              </div>
            </div>
          </div>
          {/* <!-- Feed 2: Signal Degradation --> */}
          <div
            className="aspect-[4/3] bg-surface-container-low relative group overflow-hidden border-l-4 border-tertiary">
            <div className="absolute inset-0 bg-[#0F1113] flex flex-col items-center justify-center text-center p-6">
              <span className="material-symbols-outlined text-tertiary text-4xl mb-2">warning</span>
              <p className="technical-label text-sm text-tertiary font-bold">SIGNAL DEGRADATION</p>
              <p className="technical-label text-[10px] text-gray-500 mt-2">CAM-02: LEVEL B_SOUTH</p>
              <div className="mt-4 w-32 h-1 bg-surface-container-high overflow-hidden">
                <div className="h-full bg-tertiary w-2/3 animate-pulse"></div>
              </div>
            </div>
            <div className="absolute top-3 left-3 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-gray-600"></div>
              <span
                className="technical-label text-[10px] font-bold text-white bg-gray-600 px-1.5 py-0.5">DROPPED</span>
            </div>
            <div className="absolute top-3 right-3">
              <span className="material-symbols-outlined text-tertiary text-sm">signal_cellular_1_bar</span>
            </div>
          </div>
          {/* <!-- Feed 3: Normal --> */}
          <div
            className="aspect-[4/3] bg-surface-container-low relative group overflow-hidden border-l-4 border-primary-container">
            <img className="absolute inset-0 w-full h-auto object-cover opacity-80 group-hover:opacity-100 transition-opacity"
              data-alt="High angle security camera view of an outdoor parking lot at dusk with cold blue tones and stark artificial lights"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuANhYVnFscuQqTWHObC4r1i92NgxOTZey9Wc7Wm30E4xeA-Ru5YV4_xTZJrYifZH_MnZ7Wbb9v4Tnx2_3aZjtWfViGYN0YLytbsSE9e4IAG2rM_0ooOirZrp-ILNioN6QHXYqO3AEFI4yD7whuVXQjnFgBozvxK5F3HVnZetxR8cVAjzPJHxcf0nNLNCz4CmK604FZ6QDkBN6XjZGkqknpfa3gprY8hmWUNo-JLfQxbSBt9KD3IkkymU6KbcZ6fMqmJ3cvkfL6WVJE" />
            <div className="absolute inset-0 scanline-overlay"></div>
            <div className="absolute top-3 left-3 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary-container animate-pulse"></div>
              <span
                className="technical-label text-[10px] font-bold text-white bg-primary-container px-1.5 py-0.5">LIVE</span>
            </div>
            <div className="absolute top-3 right-3">
              <span className="material-symbols-outlined text-green-500 text-sm"
                style={{ fontVariationSettings: 'FILL 1' }}
              >signal_cellular_4_bar</span>
            </div>
            <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-[#0F1113] to-transparent">
              <div className="flex justify-between items-end">
                <div>
                  <p className="technical-label text-xs font-bold text-white mb-1">CAM-03: EXIT RAMP</p>
                  <div className="flex gap-3 technical-label text-[9px] text-gray-400">
                    <span>2.8 MBPS</span>
                    <span>24 FPS</span>
                  </div>
                </div>
                <span className="technical-label text-[9px] text-gray-500">2023-10-24 14:32:01.04</span>
              </div>
            </div>
          </div>
          {/* <!-- Feed 4: Normal --> */}
          <div
            className="aspect-[4/3] bg-surface-container-low relative group overflow-hidden border-l-4 border-primary-container">
            <img className="absolute inset-0 w-full h-auto object-cover opacity-80 group-hover:opacity-100 transition-opacity"
              data-alt="Inside view of an empty elevator lobby in a minimalist industrial building with polished concrete floors and dramatic shadows"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKbETs7j97ZX4I6b31lUsHKG8LGQIlw4zfavsOv2-zpnKd3Eq2NfU8WY6H6EfVembMGzkt8TIoAGfm7xHhDNbyKX5yNO8rwJ1FFyU2acxEpmm6m75564RUA_qVnE_6gaNYaHd-iDWi-0IbNwQ6p0fSRqjL6tv3NGRkyLC_D3bxQtADfe3SKAxrcyKE0ETMx_Tue5cgVPKfcZ_VnB67yqZAydzANAqQV6C8_5b-odbYTgzbsoNY_DHIUAuOtFwOBio_pw4NThc88Vw" />
            <div className="absolute inset-0 scanline-overlay"></div>
            <div className="absolute top-3 left-3 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary-container animate-pulse"></div>
              <span
                className="technical-label text-[10px] font-bold text-white bg-primary-container px-1.5 py-0.5">LIVE</span>
            </div>
            <div className="absolute top-3 right-3">
              <span className="material-symbols-outlined text-tertiary text-sm"
                style={{ fontVariationSettings: 'FILL 1' }}
              >network_wifi_3_bar</span>
            </div>
            <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-[#0F1113] to-transparent">
              <div className="flex justify-between items-end">
                <div>
                  <p className="technical-label text-xs font-bold text-white mb-1">CAM-04: LOBBY_01</p>
                  <div className="flex gap-3 technical-label text-[9px] text-gray-400">
                    <span>1.2 MBPS</span>
                    <span>15 FPS</span>
                  </div>
                </div>
                <span className="technical-label text-[9px] text-gray-500">2023-10-24 14:32:01.04</span>
              </div>
            </div>
          </div>
          {/* <!-- Feed 5: Normal --> */}
          <div
            className="aspect-[4/3] bg-surface-container-low relative group overflow-hidden border-l-4 border-primary-container">
            <img className="absolute inset-0 w-full h-auto object-cover opacity-80 group-hover:opacity-100 transition-opacity"
              data-alt="Monochrome surveillance view of a loading dock area with heavy metal doors and industrial cargo crates"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAIB-HX1Sf4dkKsmXOC1MbVDT7ZDSMRIOZKqIyYaQfZ7gNk13oa5-Bfp-XKJzrLIxkklecZmHObse_oOxWQyekrpjQOOclEfiH47Uhm40CjM-VF9ti6PeKIbWrUgbjSkjbBlZpkMr99Osyb6DwroQT0XomCd1_qeYjCDntGptOEfGnoKHLRINnPqzZtzmimQZ9aD1mnnDIL8mL1ks-U6KSZt_vsi4kH5UE8VxWE7YPy7G38bFDXE5uRL9uEaYYfdDMcA2_c6lA26iU" />
            <div className="absolute inset-0 scanline-overlay"></div>
            <div className="absolute top-3 left-3 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary-container animate-pulse"></div>
              <span
                className="technical-label text-[10px] font-bold text-white bg-primary-container px-1.5 py-0.5">LIVE</span>
            </div>
            <div className="absolute top-3 right-3">
              <span className="material-symbols-outlined text-green-500 text-sm"
                style={{ fontVariationSettings: 'FILL 1' }}
              >signal_cellular_4_bar</span>
            </div>
            <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-[#0F1113] to-transparent">
              <div className="flex justify-between items-end">
                <div>
                  <p className="technical-label text-xs font-bold text-white mb-1">CAM-05: LOADING_DOCK</p>
                  <div className="flex gap-3 technical-label text-[9px] text-gray-400">
                    <span>4.5 MBPS</span>
                    <span>60 FPS</span>
                  </div>
                </div>
                <span className="technical-label text-[9px] text-gray-500">2023-10-24 14:32:01.04</span>
              </div>
            </div>
          </div>
          {/* <!-- Feed 6: Normal --> */}
          <div
            className="aspect-[4/3] bg-surface-container-low relative group overflow-hidden border-l-4 border-primary-container">
            <img className="absolute inset-0 w-full h-auto object-cover opacity-80 group-hover:opacity-100 transition-opacity"
              data-alt="Low angle architectural view of a dark glass office building reflecting heavy storm clouds and city lights"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBlG2rLZXijIDiLc_43TWtEMEfgEhoSOv0TkHjlUlHygh_CYsTs3LMTQv9nzZ3qLe-5nLbtaOETLUbRwXRwQR470np8hyf-E-arZdrXP_114LaBRycBrMvmNsn2vhOid4i3PA4AgUrwe2RbJixQrfjRCPr47PIJcMAAO8AATqYjCLMOUfvflWEEovPlFw91UxPMvNbyuR4VYDVoK5ViNB13g76GRm9YSwR5g2hE-W5c985S2T0mDPtFxhZk2A80bFMP7qZT7XiUNf8" />
            <div className="absolute inset-0 scanline-overlay"></div>
            <div className="absolute top-3 left-3 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary-container animate-pulse"></div>
              <span
                className="technical-label text-[10px] font-bold text-white bg-primary-container px-1.5 py-0.5">LIVE</span>
            </div>
            <div className="absolute top-3 right-3">
              <span className="material-symbols-outlined text-tertiary text-sm"
                style={{ fontVariationSettings: 'FILL 1' }}
              >signal_cellular_3_bar</span>
            </div>
            <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-[#0F1113] to-transparent">
              <div className="flex justify-between items-end">
                <div>
                  <p className="technical-label text-xs font-bold text-white mb-1">CAM-06: PERIMETER_NW</p>
                  <div className="flex gap-3 technical-label text-[9px] text-gray-400">
                    <span>2.1 MBPS</span>
                    <span>24 FPS</span>
                  </div>
                </div>
                <span className="technical-label text-[9px] text-gray-500">2023-10-24 14:32:01.04</span>
              </div>
            </div>
          </div>
          {/* <!-- Add Feed Placeholder --> */}
          <div
            className="aspect-[4/3] bg-surface-container border-2 border-dashed border-outline-variant/30 flex flex-col items-center justify-center group cursor-pointer hover:bg-surface-container-high transition-colors">
            <span
              className="material-symbols-outlined text-4xl text-gray-600 group-hover:text-primary-container mb-2">add_a_photo</span>
            <p className="technical-label text-[10px] text-gray-500">REGISTER NEW ESP32-CAM</p>
          </div>
        </div>
        {/* <!-- Footer Data Bar --> */}
        <footer className="mt-8 pt-6 border-t border-outline-variant/10 flex flex-wrap justify-between items-center gap-6">
          <div className="flex gap-8">
            <div>
              <p className="technical-label text-[10px] text-gray-500 mb-1">AGGREGATE_BANDWIDTH</p>
              <p className="technical-label text-lg font-bold text-white">15.0 MBPS</p>
            </div>
            <div>
              <p className="technical-label text-[10px] text-gray-500 mb-1">ACTIVE_NODES</p>
              <p className="technical-label text-lg font-bold text-white">05 / 06</p>
            </div>
            <div>
              <p className="technical-label text-[10px] text-gray-500 mb-1">UPTIME</p>
              <p className="technical-label text-lg font-bold text-white">762:14:03</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="technical-label text-[10px] text-gray-500 mb-1">LAST_SYSTEM_HEARTBEAT</p>
              <p className="technical-label text-xs text-white">RECEIVED: 0.4s AGO</p>
            </div>
            <div className="w-12 h-12 bg-surface-container flex items-center justify-center">
              <div
                className="w-6 h-6 border-2 border-primary-container border-t-transparent rounded-full animate-spin">
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}

export default page