
import React, { useState } from 'react';
import { getMarketingConsultation } from '../services/geminiService';

const AIConsultant: React.FC = () => {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setLoading(true);
    setResponse(null);
    const result = await getMarketingConsultation(input);
    setResponse(result);
    setLoading(false);
  };

  return (
    <section id="consulting" className="py-32 bg-gradient-to-b from-transparent to-blue-900/10">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto glass p-8 md:p-12 rounded-[3rem] border border-blue-500/20 relative overflow-hidden">
          {/* Background Glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 blur-[100px] -z-10"></div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block px-4 py-1.5 bg-blue-500/20 rounded-full text-blue-400 text-sm font-bold mb-6">
                AMIRAIT AI STRATEGIST v2.5
              </div>
              <h2 className="text-4xl font-display font-bold mb-6 leading-tight">
                Instant Marketing <br />
                <span className="text-purple-400">Consultation</span>
              </h2>
              <p className="text-gray-400 mb-8">
                Ask our AI assistant for a custom growth strategy, SEO advice, or tech stack recommendations. It's trained on Amirait's proprietary methodology.
              </p>
              
              <ul className="space-y-4">
                {["Get a 3-month SEO roadmap", "Optimize your Meta Ads budget", "App vs Web decision matrix"].map((item, i) => (
                  <li key={i} className="flex items-center text-sm text-gray-300">
                    <svg className="w-5 h-5 text-blue-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-black/40 rounded-3xl p-6 border border-white/5">
              <form onSubmit={handleSubmit} className="mb-6">
                <div className="relative">
                  <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="E.g. How can I increase my e-commerce sales by 20% in 3 months?"
                    className="w-full h-32 bg-white/5 border border-white/10 rounded-2xl p-4 text-sm focus:outline-none focus:border-blue-500 transition-colors resize-none"
                  />
                  <button 
                    disabled={loading}
                    className="absolute bottom-4 right-4 p-2 bg-blue-600 rounded-xl hover:bg-blue-500 disabled:opacity-50 transition-all"
                  >
                    {loading ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    )}
                  </button>
                </div>
              </form>

              {response && (
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10 animate-fade-in">
                  <p className="text-sm text-gray-300 whitespace-pre-wrap leading-relaxed">
                    {response}
                  </p>
                </div>
              )}

              {!response && !loading && (
                <div className="h-24 flex items-center justify-center text-gray-500 text-sm border border-dashed border-white/10 rounded-2xl">
                  Strategy response will appear here...
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIConsultant;
