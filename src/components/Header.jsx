export function Header() {
  return (
    <header className="px-8 py-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="text-2xl font-bold">
          <span className="text-white">coach</span>
          <span className="text-[#4ade80]">kit</span>
        </div>
        
        <nav className="hidden md:flex items-center gap-8">
          <a href="#" className="text-white hover:text-[#4ade80] transition-colors">Home</a>
          <a href="#" className="text-gray-300 hover:text-[#4ade80] transition-colors">About</a>
          <a href="#" className="text-gray-300 hover:text-[#4ade80] transition-colors">Service</a>
          <a href="#" className="text-gray-300 hover:text-[#4ade80] transition-colors">Portfolio</a>
          <a href="#" className="text-gray-300 hover:text-[#4ade80] transition-colors">Contact</a>
          <a href="#" className="text-gray-300 hover:text-[#4ade80] transition-colors">Blog</a>
        </nav>
        
        <button className="bg-[#4ade80] text-white px-6 py-2 rounded hover:bg-[#3bc970] transition-colors">
          Contact Us
        </button>
      </div>
    </header>
  );
}