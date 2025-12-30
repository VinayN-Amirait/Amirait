
import React from 'react';

const services = [
  {
    title: "Website Development",
    description: "High-performance, responsive websites built with cutting-edge frameworks like Next.js and React for ultimate speed.",
    icon: "🌐"
  },
  {
    title: "SEO Mastery",
    description: "Data-driven search engine optimization to boost your organic visibility and dominate industry keywords.",
    icon: "🚀"
  },
  {
    title: "Social Media Marketing",
    description: "Strategic community management and viral content creation designed to build authentic brand loyalty.",
    icon: "📱"
  },
  {
    title: "Google Ads",
    description: "Highly targeted PPC campaigns that maximize click-through rates and optimize your cost-per-acquisition.",
    icon: "🔍"
  },
  {
    title: "Meta Ads",
    description: "Advanced social advertising using precision-targeting algorithms to find your ideal customers on Facebook & Instagram.",
    icon: "📊"
  },
  {
    title: "Application Development",
    description: "Custom mobile and desktop applications engineered for seamless user experiences and robust scalability.",
    icon: "🛠️"
  },
  {
    title: "Graphic Designing",
    description: "Futuristic visual identities and brand assets that communicate your company's mission with aesthetic precision.",
    icon: "🎨"
  },
  {
    title: "Content Writing",
    description: "SEO-optimized, persuasive storytelling that converts readers into lifelong brand advocates.",
    icon: "✍️"
  },
  {
    title: "Hosting & Domain",
    description: "Secure, lightning-fast hosting solutions with 99.9% uptime and simplified domain management.",
    icon: "☁️"
  },
  {
    title: "IT Support",
    description: "Comprehensive technical support and infrastructure management to keep your business running smoothly 24/7.",
    icon: "💻"
  }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-32 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20">
          <div>
            <h2 className="text-4xl font-display font-bold mb-4">Our Ecosystem of <span className="text-blue-500">Solutions</span></h2>
            <p className="text-gray-400 max-w-xl">From initial brand conception to global scale, we provide the full tech stack your business needs to win.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {services.map((service, idx) => (
            <div 
              key={idx} 
              className="group p-8 glass rounded-3xl border border-white/5 hover:border-blue-500/50 transition-all transform hover:-translate-y-2 flex flex-col h-full"
            >
              <div className="text-4xl mb-6 bg-white/5 w-16 h-16 rounded-2xl flex items-center justify-center group-hover:bg-blue-600/20 transition-colors">
                {service.icon}
              </div>
              <h3 className="text-lg font-bold mb-4">{service.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed flex-grow">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
