import Link from "next/link"

const page = () => {
  return (
    <div
      className="bg-background text-on-surface font-body selection:bg-primary-container selection:text-white min-h-screen flex items-center justify-center p-6 industrial-bg">
      {/* <!-- Suppression Check: Login screen, so navigation shells are excluded to prioritize focus --> */}
      <main className="w-full max-w-md relative">
        {/* <!-- Structural Chassis --> */} 
        <div className="bg-surface-container-low p-12 border-l-4 border-primary-container shadow-2xl">
          {/* <!-- Branding Header --> */} 
          <header className="mb-12">
            <div className="flex items-center gap-3 mb-2">
              <span
                className="text-primary-container font-black text-3xl tracking-tighter uppercase font-headline">OMNIPARK</span>
              <div className="h-1 w-12 bg-primary-container"></div>
            </div>
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-on-secondary-container opacity-60">
              Kinetic Monolith V.2.0.4 CORE
            </div>
          </header>
          {/* <!-- Access Control Title --> */}
          <div className="mb-8">
            <h1 className="text-white text-4xl font-black tracking-tight leading-none mb-2">OPERATOR LOGIN</h1>
            <p className="text-on-secondary-container font-mono text-xs uppercase">Secure terminal access required.</p>
          </div>
          {/* <!-- Login Form --> */}
          <form className="space-y-6">
            {/* <!-- Username Input --> */}
            <div className="space-y-2 group">
              <label
                className="font-mono text-[10px] uppercase tracking-wider text-on-secondary-container group-focus-within:text-primary-container transition-colors">
                Terminal Identity
              </label>
              <div className="glow-input relative transition-all duration-150">
                <div
                  className="absolute inset-y-0 left-0 w-1 bg-transparent group-focus-within:bg-primary-container">
                </div>
                <input
                  className="w-full bg-surface-container-highest border-none text-white font-mono text-sm px-4 py-4 placeholder:text-surface-variant focus:ring-0 rounded-none"
                  placeholder="ADMIN_REF_77" type="text" />
              </div>
            </div>
            {/* <!-- Password Input --> */}
            <div className="space-y-2 group">
              <label
                className="font-mono text-[10px] uppercase tracking-wider text-on-secondary-container group-focus-within:text-primary-container transition-colors">
                Auth Key
              </label>
              <div className="glow-input relative transition-all duration-150">
                <div
                  className="absolute inset-y-0 left-0 w-1 bg-transparent group-focus-within:bg-primary-container">
                </div>
                <input
                  className="w-full bg-surface-container-highest border-none text-white font-mono text-sm px-4 py-4 placeholder:text-surface-variant focus:ring-0 rounded-none"
                  placeholder="••••••••••••" type="password" />
              </div>
            </div>
            {/* <!-- Action Button --> */}
            {/* <div className="pt-4">
              <button
                className="w-full bg-primary-container hover:bg-on-primary-fixed-variant active:scale-[0.98] transition-all duration-150 py-5 text-white font-black text-sm uppercase tracking-[0.2em] flex items-center justify-center gap-3"
                type="submit">
                Execute Access
                <span className="material-symbols-outlined text-sm" data-icon="login">login</span>
              </button>
            </div> */}
            <div className="pt-4">
              <Link
              href={"/"}
                className="w-full bg-primary-container hover:bg-on-primary-fixed-variant active:scale-[0.98] transition-all duration-150 py-5 text-white font-black text-sm uppercase tracking-[0.2em] flex items-center justify-center gap-3"
              >
                Execute Access
                <span className="material-symbols-outlined text-sm" data-icon="login">login</span>
              </Link>
            </div>
          </form>
          {/* <!-- System Indicators (Mono Font) --> */}
          <footer className="mt-12 pt-8 border-t border-surface-variant flex flex-col gap-3">
            <div className="flex justify-between items-center font-mono text-[10px] tracking-tighter">
              <span className="text-on-secondary-container">GATEWAY STATUS:</span>
              <span className="text-primary-container flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-primary-container animate-pulse"></span>
                ENCRYPTED CHANNEL 4.3
              </span>
            </div>
            <div className="flex justify-between items-center font-mono text-[10px] tracking-tighter">
              <span className="text-on-secondary-container">NODE LOCATION:</span>
              <span className="text-on-surface uppercase">Sector 7 Central Hub</span>
            </div>
          </footer>
        </div>
        {/* <!-- Decorative Background Element --> */}
        <div className="absolute -z-10 -top-8 -right-8 w-64 h-64 opacity-5 pointer-events-none">
          <img alt="abstract technical schematic" className="w-full h-full object-cover"
            data-alt="Technical schematic of a futuristic server farm with glowing red wires and industrial digital circuit patterns"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCoYnZ2Gi1s-J3eHk_HG0m0bRc7wvywQrfdv5s4PCbG54wOyMscki13xijIYyuAG5pnpXB0SPH88OicKjy9jYZnoFzir3E6sDVSvMDu1vhYlGvAM7_SAQ11lAKtB59RTM-Tk6xUwXJ66j9hUm89RnDLOrJdCLcJeAnf0U0VwxLgMNpVUQOsIW1JmyWOcsk_cpf2RDcF49OjrHFVZm1BXTfz8Le9jdw95PRJMoC_wEIjSAlti4wfl_YxayONlKfbqUQfbF3OpgJfYus" />
        </div>
      </main>
      {/* <!-- Secondary Context Label (Asymmetric Layout) --> */}
      <div className="fixed bottom-12 right-12 hidden lg:block text-right">
        <div className="font-black text-primary-container text-9xl opacity-5 leading-none select-none">LOGIN</div>
        <div className="font-mono text-xs text-on-secondary-container tracking-widest uppercase mt-2">Omnipark Kinetic Core
          Systems</div>
      </div>
    </div>

  )
}

export default page