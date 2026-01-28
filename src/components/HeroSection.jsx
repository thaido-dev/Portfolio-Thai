export function HeroSection() {
  return (
    <section className="relative px-8 py-20 overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-[#4ade80] rounded-full opacity-20 blur-3xl"></div>
      <div className="absolute top-40 right-0 w-96 h-96 bg-[#4ade80] rounded-full opacity-20 blur-3xl"></div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
        <div>
          <p className="text-gray-400 text-sm uppercase tracking-wider mb-4">
            GROW YOUR SKILL & IMPROVE
          </p>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            An Expert Digital Marketing Product Designer
          </h1>
          <p className="text-gray-400 mb-8 max-w-lg">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nisi sed
            euismod tortor risus vitae.
          </p>
          <div className="flex gap-4">
            <button className="bg-[#4ade80] text-white px-8 py-3 rounded hover:bg-[#3bc970] transition-colors">
              Contact Us
            </button>
            <button className="text-white px-8 py-3 rounded border border-gray-600 hover:border-[#4ade80] transition-colors">
              About Me
            </button>
          </div>
        </div>

        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1758518727984-17b37f2f0562?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBidXNpbmVzcyUyMHN1aXQlMjBjb25maWRlbnQlMjBwb3J0cmFpdHxlbnwxfHx8fDE3Njk1NzM1MDV8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Professional portrait"
            className="w-full h-auto rounded-lg"
          />
        </div>
      </div>
    </section>
  );
}
