const Hero = () => {
  return (
    <div className="max-h-screen w-full rounded-2xl overflow-hidden relative">
      <div className="relative rounded-2xl h-full w-full">
        <video
          className="object-cover rounded-2xl h-full w-full"
          autoPlay
          loop
          muted
          src="/videos/background.mp4"
        />
        <div className="absolute inset-0 bg-black/60" />

        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
          <p className="text-white/70 uppercase tracking-[0.3em] text-sm mb-6 font-light">
            Where imagination meets AI
          </p>

          <h1 className="font-['Lora'] text-white text-5xl md:text-7xl lg:text-8xl font-medium leading-tight">
            Create <span className="italic text-white/90">Stunning</span>
            <br />
            <span className="text-primary">Visuals</span> Instantly
          </h1>

          <p className="font-['Lora'] text-white/60 text-lg md:text-xl mt-8 max-w-2xl italic">
            Transform your ideas into breathtaking images and videos with the
            power of AI. No skills required — just your imagination.
          </p>

          {/* <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <button className="px-8 py-4 bg-white text-black font-medium rounded-full hover:bg-white/90 transition-all hover:scale-105">
              Start Creating Free
            </button>
            <button className="px-8 py-4 border border-white/30 text-white rounded-full hover:bg-white/10 transition-all">
              Watch Demo
            </button>
          </div> */}
        </div>
      </div>
    </div>
  )
}

export default Hero
