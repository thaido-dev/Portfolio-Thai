import { Link } from 'react-router-dom';

const Blog = () => {
  const posts = [
    { 
      id: 1, 
      title: "Kỹ thuật lắp đặt Inverter tiết kiệm diện tích", 
      desc: "Làm thế nào để bố trí hệ thống biến tần tối ưu cho các hộ gia đình...", 
      date: "22/03/2026", 
      img: "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?w=500" 
    },
    { 
      id: 2, 
      title: "Quy trình bảo trì tấm pin mặt trời định kỳ", 
      desc: "Hướng dẫn các bước vệ sinh và kiểm tra hiệu suất pin định kỳ hàng năm...", 
      date: "20/03/2026", 
      img: "https://images.unsplash.com/photo-1509391366360-feaffa44d51b?w=500" 
    },
  ];

  return (
    <div className="pt-32 pb-20 container mx-auto px-6 min-h-screen bg-[#0a1628]">
      <div className="mb-12 border-l-4 border-[#4ade80] pl-6">
        <p className="text-[#4ade80] font-medium tracking-widest text-sm uppercase mb-2">Kiến thức chuyên ngành</p>
        <h1 className="text-4xl font-bold text-white uppercase">Blog Kỹ Thuật</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {posts.map((post) => (
          <div key={post.id} className="group bg-[#112240] rounded-2xl overflow-hidden border border-gray-800 hover:border-[#4ade80] transition-all duration-300">
            <div className="h-64 overflow-hidden">
              <img src={post.img} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            </div>
            <div className="p-8">
              <p className="text-gray-400 text-sm mb-3">{post.date}</p>
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-[#4ade80]">{post.title}</h3>
              <p className="text-gray-400 mb-6 leading-relaxed">{post.desc}</p>
              <Link to={`/blog/${post.id}`} className="inline-block bg-[#4ade80]/10 text-[#4ade80] px-6 py-2 rounded-full font-semibold hover:bg-[#4ade80] hover:text-[#0a1628] transition-all">
                Xem chi tiết →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blog;