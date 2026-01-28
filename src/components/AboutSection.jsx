export function AboutSection() {
  return (
    <section className="px-8 py-20">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <div className="bg-gradient-to-br from-[#4ade80] to-[#22c55e] p-1 rounded-lg inline-block">
            <div className="bg-[#0a1628] p-4">
              <img
                src="https://images.unsplash.com/photo-1625134673337-519d4d10b313?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzc21hbiUyMHBvcnRyYWl0JTIwd2hpdGUlMjBiYWNrZ3JvdW5kfGVufDF8fHx8MTc2OTU3MzQ0Nnww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Professional portrait"
                className="w-full h-auto rounded"
              />
            </div>
          </div>
        </div>

        <div>
          <p className="text-gray-400 text-sm uppercase tracking-wider mb-4">
            ABOUT ME
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Why Hire Me for Your Next Project?
          </h2>
          <p className="text-gray-400 mb-4">
            Nam sit amet velit consequat, viverra augue sagittis ipsum in,
            scelerisque libero. Proin non tortor ac mauris tempus iaculis vitae
            ac metus.
          </p>
          <p className="text-gray-400 mb-8">
            Pellentesque mauris arcu, euismod eu turpis ut, sagittis ornare
            sapien. Vestibulum dictum turpis vitae ultricies aliquam. Etiam nunc
            lacus, pellentesque ut.
          </p>
          <button className="bg-[#4ade80] text-white px-8 py-3 rounded hover:bg-[#3bc970] transition-colors">
            Hire Me
          </button>
        </div>
      </div>
    </section>
  );
}
