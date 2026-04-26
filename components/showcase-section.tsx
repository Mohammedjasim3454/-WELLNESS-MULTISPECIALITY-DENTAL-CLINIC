export function ShowcaseSection() {
  return (
    <section className="showcase relative flex h-screen w-full items-center justify-center overflow-hidden bg-background">
      {/* Feature text - left */}
      <div className="f-left absolute left-[10%] top-[40%] z-10 -translate-x-[200px] text-3xl font-bold text-foreground opacity-0 md:text-5xl">
        WATER
        <br />
        PROOF
      </div>

      {/* 3 Separate Plywood Sheets */}
      <div className="relative z-[1] flex h-full w-full items-center justify-center">

        {/* Layer 1: 6mm Birch (Left) */}
        <div className="plywood-6mm absolute left-[15%] top-1/2 flex -translate-y-1/2 flex-col items-center gap-4">
          <div className="relative group">
            <img
              src="/images/plywood-6mm.png"
              alt="6mm Birch Plywood"
              className="h-[300px] w-[200px] object-cover border-2 border-white/10 shadow-2xl transition-transform duration-500 group-hover:scale-105 md:h-[450px] md:w-[300px]"
            />
            <div className="absolute -top-4 -left-4 rounded-lg bg-white/10 px-3 py-1 text-xs font-bold text-white backdrop-blur-md border border-white/20">
              BIRCH 6MM
            </div>
          </div>
        </div>

        {/* Layer 2: 12mm Oak (Right) */}
        <div className="plywood-12mm absolute right-[15%] top-1/2 flex -translate-y-1/2 flex-col items-center gap-4">
          <div className="relative group">
            <img
              src="/images/plywood-12mm.png"
              alt="12mm Oak Plywood"
              className="h-[300px] w-[200px] object-cover border-2 border-white/10 shadow-2xl transition-transform duration-500 group-hover:scale-105 md:h-[450px] md:w-[300px]"
            />
            <div className="absolute -top-4 -right-4 rounded-lg bg-white/10 px-3 py-1 text-xs font-bold text-white backdrop-blur-md border border-white/20">
              OAK 12MM
            </div>
          </div>
        </div>

        {/* Layer 3: 19mm Walnut (Bottom/Center) */}
        <div className="plywood-19mm absolute bottom-[10%] left-1/2 flex -translate-x-1/2 flex-col items-center gap-4">
          <div className="relative group">
            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-center whitespace-nowrap">
              <span className="text-xl font-bold tracking-[10px] text-white/70 [-webkit-text-stroke:1px_rgba(0,0,0,0.3)] uppercase md:text-2xl">
                EVERLAST PREMIUM
              </span>
            </div>
            <img
              src="/images/plywood-19mm.png"
              alt="19mm Walnut Plywood"
              className="h-[250px] w-[350px] object-cover border-2 border-white/10 shadow-2xl transition-transform duration-500 group-hover:scale-105 md:h-[350px] md:w-[500px]"
            />
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-lg bg-white/10 px-4 py-1 text-sm font-black text-white backdrop-blur-md border border-white/20">
              WALNUT 19MM
            </div>
          </div>
        </div>

      </div>

      {/* Feature text - right */}
      <div className="f-right absolute bottom-[40%] right-[10%] z-10 translate-x-[200px] text-right text-3xl font-bold text-foreground opacity-0 md:text-5xl">
        MIRROR
        <br />
        FINISH
      </div>
    </section>
  )
}
