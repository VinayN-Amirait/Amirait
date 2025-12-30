
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden tech-grid">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl">
          <div className="inline-flex items-center space-x-3 px-4 py-1.5 glass rounded border border-blue-500/20 mb-8">
            <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-ping"></span>
            <span className="font-mono text-[10px] font-bold tracking-[0.3em] text-blue-400 uppercase">System Status: Optimal // Core v3.0</span>
          </div>
          
          <h1 className="text-6xl md:text-9xl font-display font-bold leading-[0.9] mb-10 tracking-tighter">
            Digital <br />
            <span className="gradient-text">Industrialism.</span>
          </h1>
          
          <div className="grid md:grid-cols-2 gap-12 items-end">
            <div>
              <p className="text-xl text-gray-400 mb-12 leading-relaxed font-light">
                Engineering high-performance digital ecosystems through AI-synthesis and structural precision. Amirait is the architect of your next phase of growth.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
                <button className="w-full sm:w-auto px-10 py-5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm tracking-widest uppercase transition-all transform hover:-translate-y-1 rounded shadow-lg shadow-blue-500/20">
                  Initialize Project
                </button>
                <button className="w-full sm:w-auto px-10 py-5 glass border border-white/10 text-white font-bold text-sm tracking-widest uppercase hover:bg-white/5 transition-all rounded">
                  View Blueprints
                </button>
              </div>
            </div>

            <div className="hidden md:block">
              <div className="p-8 glass tech-border border-blue-500/10">
                <div className="flex justify-between items-center mb-6">
                  <span className="font-mono text-[10px] text-gray-500">REALTIME_METRICS_STREAM</span>
                  <span className="text-[10px] text-blue-400 animate-pulse">LIVE</span>
                </div>
                <div className="space-y-4">
                  {[
                    { label: "Core Latency", val: "0.04s", width: "w-full" },
                    { label: "AI Throughput", val: "1.2GB/s", width: "w-[85%]" },
                    { label: "System Load", val: "12%", width: "w-[12%]" }
                  ].map((m, i) => (
                    <div key={i}>
                      <div className="flex justify-between text-[10px] font-mono text-gray-400 mb-1 uppercase">
                        <span>{m.label}</span>
                        <span>{m.val}</span>
                      </div>
                      <div className="h-1 bg-white/5 w-full overflow-hidden">
                        <div className={`h-full bg-blue-500/50 ${m.width}`}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Industrial Background elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-900/10 to-transparent pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 p-12 opacity-5 pointer-events-none">
        <span className="text-[200px] font-display font-black leading-none">AMIRAIT</span>
      </div>
    </section>
  );
};

export default Hero;
