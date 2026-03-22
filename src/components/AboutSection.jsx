export default function AboutSection() {
  return (
    <section className="px-8 py-20 bg-[#0a1628]">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div className="space-y-6">
          <p className="text-[#4ade80] text-sm uppercase tracking-wider font-bold">Về tôi</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">Tại sao nên chọn tôi cho dự án của bạn?</h2>
          <p className="text-gray-400 text-lg leading-relaxed">
            Tôi là một kỹ sư điện hiện trường có năng lực chuyên môn vững chắc. Sự kết hợp giữa kỹ năng quản lý và kiến thức kỹ thuật chuyên sâu giúp tôi luôn đảm bảo dự án vận hành an toàn nhất.
          </p>
          <ul className="space-y-4">
            {['Chuyên gia thiết kế Solar', 'Quản lý dự án', 'Kỹ sư vận hành & bảo trì', 'Điều phối nhà thầu EPC'].map((item, idx) => (
              <li key={idx} className="flex items-center gap-3 text-white font-medium">
                <span className="w-2 h-2 bg-[#4ade80] rounded-full"></span> {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="grid grid-cols-2 gap-4">
           {/* Phần này giả lập ảnh công trường (Portfolio Highlights) của bạn */}
           <div className="h-64 bg-gray-800 rounded-xl overflow-hidden"><img src="https://images.unsplash.com/photo-1509391366360-feaffa44d51b?w=400" className="w-full h-full object-cover" /></div>
           <div className="h-64 bg-gray-800 rounded-xl mt-8 overflow-hidden"><img src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=400" className="w-full h-full object-cover" /></div>
        </div>
      </div>
    </section>
  );
}