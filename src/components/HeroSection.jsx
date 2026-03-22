export default function HeroSection() {
  return (
    <section className="pt-40 pb-20 px-8">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-[#4ade80] font-medium tracking-widest mb-4 uppercase text-sm">Chuyên gia năng lượng mặt trời</p>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Chào bạn, tôi là <br />
            <span className="text-[#4ade80]">Đỗ Quang Thái</span>
          </h1>
          <h2 className="text-2xl text-gray-300 mb-6 font-semibold italic">Kỹ sư hiện trường (Solar Site Engineer)</h2>
          <p className="text-gray-400 text-lg mb-10 max-w-lg leading-relaxed">
            Kỹ sư điện hiện trường dày dặn kinh nghiệm với chuyên môn vững chắc về giám sát công trường, lắp đặt hệ thống điện và quản lý kỹ thuật. Cam kết về chất lượng, an toàn và hiệu quả dự án.
          </p>
          <div className="flex gap-4">
            <button className="bg-[#4ade80] text-[#b2becf] font-bold px-8 py-4 rounded-lg hover:shadow-[0_0_20px_rgba(74,222,128,0.4)] transition-all">
              Lưu liên hệ
            </button>
            <button className="border border-gray-700 text-white px-8 py-4 rounded-lg hover:bg-white/5 transition-all">
              Tải hồ sơ năng lực
            </button>
          </div>
        </div>
        <div className="relative group">
          <div className="w-full h-[500px] bg-[#112240] rounded-3xl border border-gray-800 flex items-center justify-center overflow-hidden">
             {/* Bạn hãy thay ảnh mặc áo bảo hộ công trường của mình vào đây */}
             <img src="https://images.unsplash.com/photo-1508514177221-18d1427d5a42?w=800" alt="Solar Project" className="w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-700" />
             <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                <span className="text-[#4ade80] text-xl font-bold mb-2">Thaihuytech.io</span>
                <span className="text-white text-5xl font-black opacity-10 uppercase tracking-tighter italic">SOLAR ENERGY</span>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}