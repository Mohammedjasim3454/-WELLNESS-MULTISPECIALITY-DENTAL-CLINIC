export function HeroSection() {
  return (
    <section className="hero relative flex h-screen w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_center,_#2a2a2a_0%,_#000_100%)]">
      <h1 className="brand-name translate-y-[100px] text-[12vw] font-black uppercase leading-none tracking-tighter text-wood opacity-0">
        EVERLAST
      </h1>
      <p className="tagline mt-5 text-xl uppercase tracking-[5px] text-muted-foreground opacity-0 md:text-2xl">
        Built for Repetition
      </p>
    </section>
  )
}
