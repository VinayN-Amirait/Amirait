
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { month: 'Jan', performance: 4000 },
  { month: 'Feb', performance: 3000 },
  { month: 'Mar', performance: 5000 },
  { month: 'Apr', performance: 8000 },
  { month: 'May', performance: 7500 },
  { month: 'Jun', performance: 9500 },
  { month: 'Jul', performance: 12000 },
];

const Stats: React.FC = () => {
  return (
    <section id="stats" className="py-32">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-3 gap-12 items-center">
          <div className="lg:col-span-1">
            <h2 className="text-4xl font-display font-bold mb-6">Proven <span className="text-purple-500">Acceleration</span></h2>
            <p className="text-gray-400 mb-10 leading-relaxed">
              Our campaigns don't just look good—they perform. We utilize real-time analytics and predictive modeling to ensure every dollar spent translates to exponential growth.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              <div>
                <div className="text-3xl font-bold text-white">250%</div>
                <div className="text-sm text-gray-500">Avg. ROI Increase</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white">40+</div>
                <div className="text-sm text-gray-500">Global Partners</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white">1.2M</div>
                <div className="text-sm text-gray-500">Leads Generated</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white">99.9%</div>
                <div className="text-sm text-gray-500">Uptime Reliability</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 glass p-8 rounded-[3rem] border border-white/5 h-[400px]">
            <h3 className="text-lg font-medium text-gray-400 mb-6">Aggregate Client Portfolio Growth (2024)</h3>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorPerformance" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff10" />
                <XAxis 
                  dataKey="month" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#9ca3af', fontSize: 12}} 
                />
                <YAxis 
                  hide={true}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="performance" 
                  stroke="#6366f1" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorPerformance)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;
