
import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Ready to <span className="gradient-text">Scale?</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Connect with our team of specialists for a deep-dive analysis of your digital ecosystem.
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-12">
          {/* Contact Info Sidebar */}
          <div className="lg:col-span-1 space-y-8">
            <div className="glass p-8 rounded-[2.5rem] border border-white/5 h-full flex flex-col justify-center">
              <h3 className="text-2xl font-display font-bold mb-8 text-white">Contact Details</h3>
              
              <div className="space-y-10">
                <div className="flex items-start space-x-6">
                  <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-400 text-2xl border border-blue-500/20">
                    📧
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-1">Email Us</h5>
                    <p className="text-white font-medium">contact@amirait.com</p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="w-12 h-12 bg-purple-500/10 rounded-2xl flex items-center justify-center text-purple-400 text-2xl border border-purple-500/20">
                    📞
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-1">Call Us</h5>
                    <p className="text-white font-medium">+1 (555) AMIRAIT</p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="w-12 h-12 bg-pink-500/10 rounded-2xl flex items-center justify-center text-pink-400 text-2xl border border-pink-500/20">
                    📍
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-1">Visit Us</h5>
                    <p className="text-white font-medium">
                      123 Tech Avenue, Silicon Valley<br />
                      California, CA 94043, USA
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-12 border-t border-white/5">
                <p className="text-xs text-gray-500 leading-relaxed uppercase tracking-tighter">
                  Our response time for priority inquiries is typically under 120 minutes.
                </p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2 glass p-8 md:p-12 rounded-[2.5rem] border border-white/10">
            <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 ml-2 uppercase tracking-widest">Full Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="John Doe" 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-blue-500 transition-all text-sm"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 ml-2 uppercase tracking-widest">Email Address</label>
                <input 
                  type="email" 
                  required
                  placeholder="john@company.com" 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-blue-500 transition-all text-sm"
                />
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-xs font-bold text-gray-500 ml-2 uppercase tracking-widest">Subject</label>
                <input 
                  type="text" 
                  required
                  placeholder="Project Inquiry: App Development" 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-blue-500 transition-all text-sm"
                />
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-xs font-bold text-gray-500 ml-2 uppercase tracking-widest">Message</label>
                <textarea 
                  required
                  placeholder="Briefly describe your requirements..." 
                  className="w-full bg-white/5 border border-white/10 rounded-3xl px-6 py-4 h-40 focus:outline-none focus:border-blue-500 transition-all resize-none text-sm"
                ></textarea>
              </div>
              <div className="md:col-span-2">
                <button 
                  type="submit"
                  className="w-full py-5 bg-white text-black font-bold rounded-2xl text-lg hover:bg-gray-200 transition-all transform hover:scale-[1.01] active:scale-95 shadow-xl shadow-white/5"
                >
                  Initiate Transmission
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
