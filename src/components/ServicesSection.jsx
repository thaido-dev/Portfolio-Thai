import {
  Palette,
  TrendingUp,
  Smartphone,
  Cloud,
  BarChart3,
  Code,
} from "lucide-react";

function ServiceCard({ icon, title, description }) {
  return (
    <div className="bg-[#0d1b2e] border border-gray-800 p-8 rounded-lg hover:border-[#4ade80] transition-colors group">
      <div className="text-gray-400 group-hover:text-[#4ade80] transition-colors mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
    </div>
  );
}

export function ServicesSection() {
  return (
    <section className="px-8 py-20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-gray-400 text-sm uppercase tracking-wider mb-4">
            SERVICES
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Service And Solutions
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <ServiceCard
            icon={<Palette size={48} />}
            title="Final Production"
            description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scelerisque pellentesque."
          />
          <ServiceCard
            icon={<TrendingUp size={48} />}
            title="Digital Marketing"
            description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scelerisque pellentesque."
          />
          <ServiceCard
            icon={<Smartphone size={48} />}
            title="App Development"
            description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scelerisque pellentesque."
          />
          <ServiceCard
            icon={<Cloud size={48} />}
            title="Graphics Design"
            description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scelerisque pellentesque."
          />
          <ServiceCard
            icon={<BarChart3 size={48} />}
            title="SEO Marketing"
            description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scelerisque pellentesque."
          />
          <ServiceCard
            icon={<Code size={48} />}
            title="Web Development"
            description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scelerisque pellentesque."
          />
        </div>
      </div>
    </section>
  );
}
