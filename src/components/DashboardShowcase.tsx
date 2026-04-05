'use client';

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { LayoutDashboard, Search, BarChart3, Users, TrendingUp, ArrowRight, ArrowUpRight, Clock } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, AreaChart, Area, XAxis, Tooltip } from 'recharts';

/* ─── Chart Data ─── */
const sentimentData = [
  { name: 'Positive', value: 72, color: '#84cc16' },
  { name: 'Neutral', value: 18, color: '#94a3b8' },
  { name: 'Negative', value: 10, color: '#f97316' },
];

const engagementData = [
  { month: 'Jan', value: 4200 },
  { month: 'Feb', value: 5800 },
  { month: 'Mar', value: 5200 },
  { month: 'Apr', value: 7800 },
  { month: 'May', value: 8900 },
  { month: 'Jun', value: 10200 },
  { month: 'Jul', value: 12400 },
];

const sidebarItems = [
  { icon: LayoutDashboard, label: 'Overview', active: false },
  { icon: Search, label: 'Content Research', active: true },
  { icon: BarChart3, label: 'Strategy', active: false },
  { icon: Users, label: 'Team Dashboard', active: false },
];

export function DashboardShowcase() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <section className="py-28 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-gradient-to-tr from-[#84cc16]/8 to-[#38bdf8]/8 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#84cc16]/10 border border-[#84cc16]/20 text-sm font-bold text-[#65a30d] mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#84cc16]" />
            UI Craftsmanship
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-black tracking-tight text-slate-900 mb-6"
          >
            This is what we craft
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-500 font-medium"
          >
            A glimpse of the interactive, data-driven interfaces our team designs and builds from scratch
          </motion.p>
        </div>

        {/* Dashboard Card */}
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: "spring", stiffness: 60, damping: 20, delay: 0.15 }}
          className="max-w-7xl mx-auto"
        >
          <div className="glass-strong rounded-[28px] shadow-[0_40px_120px_-24px_rgba(0,0,0,0.15)] overflow-hidden">
            <div className="flex min-h-[620px]">
              {/* Sidebar */}
              <div className="hidden lg:flex w-72 bg-slate-50/60 border-r border-slate-200/60 p-6 flex-col gap-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#84cc16] rounded-xl flex items-center justify-center font-black text-white text-lg shadow-lg shadow-[#84cc16]/25">D</div>
                  <span className="font-extrabold text-slate-900 text-xl tracking-tight">DevZ</span>
                </div>

                <div className="flex flex-col gap-2 mt-4">
                  {sidebarItems.map((item, i) => (
                    <div
                      key={i}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all cursor-pointer ${
                        item.active
                          ? 'bg-white shadow-md border border-slate-100 text-slate-900'
                          : 'text-slate-400 hover:bg-white/50 hover:text-slate-700'
                      }`}
                    >
                      <item.icon size={20} className={item.active ? 'text-[#84cc16]' : ''} />
                      <span className="font-semibold text-sm">{item.label}</span>
                    </div>
                  ))}
                </div>

                {/* Bottom stat */}
                <div className="mt-auto p-4 rounded-2xl bg-gradient-to-br from-[#84cc16]/10 to-[#a3e635]/5 border border-[#84cc16]/15">
                  <div className="text-xs font-bold text-[#65a30d] uppercase tracking-wider mb-1">System Health</div>
                  <div className="text-2xl font-black text-slate-900">99.9%</div>
                  <div className="text-xs text-slate-500 font-medium">Uptime this month</div>
                </div>
              </div>

              {/* Main Content */}
              <div className="flex-1 p-6 md:p-10 flex flex-col gap-8 overflow-hidden">
                {/* Top bar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-[0.15em]">Marketing / Content Research</div>
                  <div className="flex items-center gap-3 bg-slate-100/60 px-4 py-2.5 rounded-xl w-full sm:w-72 border border-slate-200/40">
                    <Search size={16} className="text-slate-400" />
                    <span className="text-sm text-slate-400 font-medium">Search strategy...</span>
                  </div>
                </div>

                {/* Title */}
                <div>
                  <h3 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight mb-3">Competitor Content Strategy</h3>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-slate-900 text-white text-xs font-bold rounded-lg uppercase tracking-wide">Research Phase</span>
                    <span className="px-3 py-1 bg-[#a3e635]/20 text-[#65a30d] text-xs font-bold rounded-lg uppercase tracking-wide">Priority High</span>
                  </div>
                </div>

                {/* Metric Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Card 1: Audience Sentiment — Donut Chart */}
                  <motion.div
                    whileHover={{ y: -6, boxShadow: '0 25px 50px -12px rgba(0,0,0,0.12)' }}
                    className="p-6 rounded-[20px] border border-slate-100 bg-white/60 backdrop-blur-sm transition-shadow cursor-default"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="text-sm font-bold text-slate-500 uppercase tracking-wider">Audience Sentiment</div>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs font-bold text-emerald-500 flex items-center gap-0.5"><ArrowUpRight size={12} /> +12%</span>
                          <span className="text-xs text-slate-400 font-medium">vs last month</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
                        <Clock size={12} />
                        Real-time
                      </div>
                    </div>

                    <div className="flex items-center gap-6">
                      <div className="w-36 h-36 flex-shrink-0">
                        {isMounted && (
                          <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                              <Pie
                                data={sentimentData}
                                cx="50%"
                                cy="50%"
                                innerRadius={38}
                                outerRadius={62}
                                paddingAngle={4}
                                dataKey="value"
                                strokeWidth={0}
                              >
                                {sentimentData.map((entry, index) => (
                                  <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                              </Pie>
                            </PieChart>
                          </ResponsiveContainer>
                        )}
                      </div>
                      <div className="flex flex-col gap-3">
                        {sentimentData.map((item) => (
                          <div key={item.name} className="flex items-center gap-3">
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                            <div>
                              <div className="text-sm font-bold text-slate-700">{item.value}% {item.name}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>

                  {/* Card 2: Social Engagement — Area Chart */}
                  <motion.div
                    whileHover={{ y: -6, boxShadow: '0 25px 50px -12px rgba(0,0,0,0.12)' }}
                    className="p-6 rounded-[20px] border border-slate-100 bg-white/60 backdrop-blur-sm transition-shadow cursor-default"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="text-sm font-bold text-slate-500 uppercase tracking-wider">Social Engagement</div>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs font-bold text-emerald-500 flex items-center gap-0.5"><ArrowUpRight size={12} /> +24%</span>
                          <span className="text-xs text-slate-400 font-medium">growth rate</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
                        <Clock size={12} />
                        Updated live
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3 mb-4">
                      {[
                        { label: 'Likes', value: '12.4K' },
                        { label: 'Shares', value: '3.2K' },
                        { label: 'Comments', value: '890' },
                      ].map((stat) => (
                        <div key={stat.label} className="text-center p-2 rounded-xl bg-slate-50/80">
                          <div className="text-lg font-black text-slate-900">{stat.value}</div>
                          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{stat.label}</div>
                        </div>
                      ))}
                    </div>

                    <div className="h-24">
                      {isMounted && (
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={engagementData}>
                            <defs>
                              <linearGradient id="engagementGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#84cc16" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#84cc16" stopOpacity={0} />
                              </linearGradient>
                            </defs>
                            <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                            <Tooltip
                              contentStyle={{
                                background: 'rgba(255,255,255,0.9)',
                                border: '1px solid #e2e8f0',
                                borderRadius: '12px',
                                fontSize: '12px',
                                fontWeight: 600,
                                boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
                              }}
                            />
                            <Area type="monotone" dataKey="value" stroke="#84cc16" strokeWidth={2.5} fill="url(#engagementGradient)" />
                          </AreaChart>
                        </ResponsiveContainer>
                      )}
                    </div>
                  </motion.div>
                </div>

                {/* Bottom SEO Progress */}
                <div className="mt-auto p-5 bg-gradient-to-r from-[#84cc16]/10 to-[#a3e635]/5 rounded-2xl border border-[#84cc16]/15 flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <TrendingUp size={16} className="text-[#65a30d]" />
                      <span className="text-sm font-bold text-[#65a30d] uppercase tracking-wider">SEO Keyword Benchmarking</span>
                    </div>
                    <div className="h-2.5 w-full max-w-md bg-[#84cc16]/15 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: '78%' }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
                        className="h-full bg-gradient-to-r from-[#84cc16] to-[#a3e635] rounded-full"
                      />
                    </div>
                  </div>
                  <ArrowRight size={20} className="text-[#65a30d] ml-4" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
