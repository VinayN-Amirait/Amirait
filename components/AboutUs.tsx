
import React from 'react';

const AboutUs: React.FC = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden bg-black/40">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="inline-block font-mono text-xs text-blue-400 mb-4 tracking-[0.2em] uppercase">
              // Core Philosophy
            </div>
            <h2 className="text-5xl font-display font-bold mb-8">
              Architecting the <br />
              <span className="text-blue-500">Digital Frontier</span>
            </h2>
            <div className="space-y-6 text-gray-400 leading-relaxed max-w-lg">
              <p>
                Amirait was born from the convergence of algorithmic precision and creative intuition. We don't just "market"—we build high-fidelity bridges between complex technologies and human desire.
              </p>
              <p>
                Our mission is to empower enterprises with an industrial-grade digital stack, ensuring that every byte of data translates into tangible growth and every visual pixel resonates with brand authority.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-8">
              <div className="p-6 glass tech-border">
                <div className="text-3xl font-bold text-white mb-2">VISION</div>
                <p className="text-xs text-gray-500 uppercase tracking-widest">Global Digital Sovereignty</p>
              </div>
              <div className="p-6 glass tech-border">
                <div className="text-3xl font-bold text-white mb-2">EXPERTISE</div>
                <p className="text-xs text-gray-500 uppercase tracking-widest">Engineering & AI Synthesis</p>
              </div>
            </div>
          </div>

          <div className="relative">
            {/* Geometric Tech Visual */}
            <div className="aspect-square glass rounded-full border border-blue-500/20 flex items-center justify-center relative p-12">
              <div className="absolute inset-0 rounded-full border border-dashed border-purple-500/10 animate-[spin_20s_linear_infinite]"></div>
              <div className="absolute inset-10 rounded-full border border-blue-500/10 animate-[spin_15s_linear_infinite_reverse]"></div>
              
              <div className="grid grid-cols-2 gap-4 relative z-10 w-full">
                {[
                  { label: "AI SYSTEMS", val: "MODULAR" },
                  { label: "LATENCY", val: "0.02ms" },
                  { label: "SCALABILITY", val: "UNLIMITED" },
                  { label: "SECURITY", val: "ENCRYPTED" }
                ].map((item, idx) => (
                  <div key={idx} className="p-6 bg-black/60 border border-white/5 rounded-2xl flex flex-col items-center justify-center text-center backdrop-blur-md">
                    <span className="text-[10px] font-mono text-blue-400 mb-1 tracking-tighter">{item.label}</span>
                    <span className="text-sm font-bold text-white tracking-widest">{item.val}</span>
                  </div>
                ))}
              </div>
              
              {/* Floating Orbiting elements */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-blue-500 rounded-full shadow-[0_0_15px_#3b82f6] animate-pulse"></div>
            </div>
          </div>
        </div>

        <div className="mt-32 grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Technical Excellence",
              desc: "Our engineering team specializes in distributed systems and high-concurrency architectures.",
              tag: "01"
            },
            {
              title: "AI-First Strategy",
              desc: "Every campaign is optimized through neural networks and predictive behavioral analytics.",
              tag: "02"
            },
            {
              title: "Industrial Design",
              desc: "We prioritize structural integrity and UI precision, ensuring products are both beautiful and functional.",
              tag: "03"
            }
          ].map((item, idx) => (
            <div key={idx} className="p-10 glass hover:bg-white/5 transition-all group">
              <div className="font-mono text-blue-500 mb-6 text-sm">{item.tag} / COMPONENT</div>
              <h3 className="text-xl font-bold mb-4 group-hover:text-blue-400 transition-colors">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
