
import React from 'react';

const testimonials = [
  {
    name: "Alex Rivers",
    role: "CTO at NexaFlow",
    content: "Amirait transformed our digital ecosystem in record time. Their technical prowess in web development is unmatched.",
    avatar: "AR"
  },
  {
    name: "Sarah Chen",
    role: "Marketing Director at Lumin",
    content: "Their AI-driven approach to Meta ads gave us a 4x ROAS within the first month. Simply incredible results.",
    avatar: "SC"
  },
  {
    name: "Marcus Thorne",
    founder: "Founder of Zenith",
    content: "The SEO strategy they implemented is nothing short of surgical. Our organic traffic has grown by 300%.",
    avatar: "MT"
  },
  {
    name: "Elena Rodriguez",
    role: "COO at VeloCloud",
    content: "Robust IT support and seamless hosting. We never worry about uptime anymore. A true partner in growth.",
    avatar: "ER"
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-32 bg-white/[0.02]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-display font-bold mb-4">Client <span className="text-purple-500">Signals</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Real feedback from global industry leaders who have scaled their operations with Amirait.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="p-8 glass rounded-[2.5rem] border border-white/5 relative">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center font-bold text-sm">
                  {t.avatar}
                </div>
                <div>
                  <h4 className="font-bold text-white leading-none mb-1">{t.name}</h4>
                  <p className="text-xs text-blue-400 font-medium uppercase tracking-wider">{t.role || t.founder}</p>
                </div>
              </div>
              <div className="text-4xl text-white/10 absolute top-8 right-8">"</div>
              <p className="text-gray-400 text-sm leading-relaxed italic">
                "{t.content}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
