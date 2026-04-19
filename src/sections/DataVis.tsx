import React from 'react';
import { motion } from 'framer-motion';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, BarChart, Bar, Cell 
} from 'recharts';

const LINE_DATA = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 300 },
  { name: 'Mar', value: 600 },
  { name: 'Apr', value: 800 },
  { name: 'May', value: 500 },
  { name: 'Jun', value: 900 },
  { name: 'Jul', value: 1100 },
];

const BAR_DATA = [
  { name: 'A', value: 40, color: '#A855F7' },
  { name: 'B', value: 70, color: '#06B6D4' },
  { name: 'C', value: 50, color: '#EC4899' },
  { name: 'D', value: 90, color: '#A855F7' },
  { name: 'E', value: 60, color: '#06B6D4' },
];

const RadialProgress = ({ value, color, label }: { value: number; color: string; label: string }) => {
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative w-24 h-24">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="48" cy="48" r={radius}
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="8"
            fill="transparent"
          />
          <motion.circle
            cx="48" cy="48" r={radius}
            stroke={color}
            strokeWidth="8"
            fill="transparent"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset: circumference - (value / 100) * circumference }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center font-bold text-xl">
          {value}%
        </div>
      </div>
      <span className="text-xs font-mono text-white/60 uppercase tracking-widest">{label}</span>
    </div>
  );
};

export const DataVis = () => {
  return (
    <section id="section-2" className="min-h-screen w-full py-20 px-10 bg-black/20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-6xl font-bold mb-4"
          >
            Visualized Intelligence
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-white/60 font-mono uppercase tracking-widest"
          >
            Real-time data streams & analytical geometry
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Line Chart */}
          <div className="lg:col-span-2 h-[400px] glass rounded-3xl p-8">
            <h3 className="text-xl font-bold mb-8 font-mono uppercase tracking-tighter">Neural Activity Trend</h3>
            <ResponsiveContainer width="100%" height="80%">
              <AreaChart data={LINE_DATA}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#A855F7" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#A855F7" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.3)" tick={{ fontSize: 12 }} />
                <YAxis stroke="rgba(255,255,255,0.3)" tick={{ fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                  itemStyle={{ color: '#A855F7' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#A855F7" 
                  strokeWidth={3} 
                  fillOpacity={1} 
                  fill="url(#colorValue)" 
                  animationDuration={2000}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Radial Progress */}
          <div className="glass rounded-3xl p-8 flex flex-col justify-center items-center gap-12">
            <h3 className="text-xl font-bold font-mono uppercase tracking-tighter">System Load</h3>
            <div className="flex gap-8">
              <RadialProgress value={85} color="#A855F7" label="CPU" />
              <RadialProgress value={62} color="#06B6D4" label="RAM" />
              <RadialProgress value={45} color="#EC4899" label="GPU" />
            </div>
          </div>

          {/* Bar Chart */}
          <div className="lg:col-span-3 h-[300px] glass rounded-3xl p-8">
            <h3 className="text-xl font-bold mb-8 font-mono uppercase tracking-tighter">Performance Distribution</h3>
            <ResponsiveContainer width="100%" height="80%">
              <BarChart data={BAR_DATA}>
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.3)" tick={{ fontSize: 12 }} />
                <Tooltip 
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                  contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                />
                <Bar dataKey="value" radius={[10, 10, 0, 0]} animationDuration={1500}>
                  {BAR_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
};
