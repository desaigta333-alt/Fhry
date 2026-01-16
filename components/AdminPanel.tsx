
import React from 'react';

const AdminPanel: React.FC = () => {
  const stats = [
    { label: "Total Platform Users", val: "12,482", icon: "👥", color: "bg-blue-50 text-blue-600", trend: "+12%" },
    { label: "Premium Subscribers", val: "842", icon: "💎", color: "bg-indigo-50 text-indigo-600", trend: "+5%" },
    { label: "Total Revenue", val: "₹42,100", icon: "💰", color: "bg-emerald-50 text-emerald-600", trend: "+18%" },
  ];

  return (
    <div className="space-y-10 pb-16 animate-in slide-in-from-bottom-8 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black text-slate-800 tracking-tight">Website <span className="text-indigo-600">Admin</span></h2>
          <p className="text-slate-500 font-medium">Global platform control and user insights.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-6 py-3 bg-indigo-600 text-white rounded-2xl text-xs font-black uppercase tracking-[0.2em] shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all">Export Logs</button>
          <button className="px-6 py-3 bg-white border border-slate-200 rounded-2xl text-xs font-black uppercase tracking-[0.2em] hover:bg-slate-50 transition-all">Refresh Data</button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
        {stats.map((s, i) => (
          <div key={i} className="bg-white p-10 rounded-[3rem] shadow-xl border border-slate-50 hover:shadow-2xl hover:-translate-y-2 transition-all">
            <div className="flex justify-between items-start mb-6">
              <div className={`w-16 h-16 ${s.color} rounded-3xl flex items-center justify-center text-3xl shadow-inner`}>
                {s.icon}
              </div>
              <span className="text-[10px] bg-emerald-100 text-emerald-700 px-3 py-1.5 rounded-full font-black uppercase tracking-widest">{s.trend}</span>
            </div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{s.label}</p>
            <p className="text-4xl font-black text-slate-800 mt-2 tracking-tighter">{s.val}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Transactions Table */}
        <div className="bg-white rounded-[3.5rem] shadow-xl border border-slate-100 overflow-hidden">
          <div className="px-10 py-8 bg-slate-50/50 border-b border-slate-100 flex justify-between items-center">
            <h3 className="font-black text-slate-800 tracking-tight">Recent UPI Payments</h3>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500 text-white text-[10px] font-black rounded-full uppercase tracking-widest animate-pulse">
              <div className="w-1.5 h-1.5 bg-white rounded-full"></div> Live
            </span>
          </div>
          <div className="divide-y divide-slate-50 px-4">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="px-6 py-5 flex justify-between items-center hover:bg-slate-50/50 transition-colors rounded-2xl">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-sm font-black text-slate-400">#US{i}</div>
                  <div>
                    <p className="font-black text-slate-800">User_Alpha_{300 + i}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Verified via 9725077910</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-black text-slate-800">₹50.00</p>
                  <p className="text-[10px] text-emerald-500 font-black uppercase tracking-[0.2em]">Confirmed</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full py-6 text-indigo-600 font-black text-xs uppercase tracking-widest hover:bg-indigo-50 transition-all border-t border-slate-50">View Full Transaction Log →</button>
        </div>

        {/* System Health */}
        <div className="bg-slate-900 rounded-[3.5rem] p-12 text-white shadow-2xl relative overflow-hidden flex flex-col justify-between group">
          <div className="relative z-10">
            <h3 className="text-2xl font-black mb-8 tracking-tight">AI Infrastructure Health</h3>
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-black text-slate-500 uppercase tracking-widest">
                  <span>Gemini API Load</span>
                  <span>42%</span>
                </div>
                <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-500 w-[42%] transition-all duration-1000"></div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-black text-slate-500 uppercase tracking-widest">
                  <span>Server Response Time</span>
                  <span>118ms</span>
                </div>
                <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 w-[15%] transition-all duration-1000"></div>
                </div>
              </div>
              <div className="pt-6 space-y-4">
                 <div className="flex items-center gap-3 p-4 bg-white/5 rounded-2xl border border-white/10 group-hover:bg-white/10 transition-all">
                   <div className="w-8 h-8 bg-amber-500/20 text-amber-500 rounded-xl flex items-center justify-center">⚠️</div>
                   <p className="text-xs font-bold text-slate-400">Scheduled maintenance in 4 hours.</p>
                 </div>
                 <div className="flex items-center gap-3 p-4 bg-white/5 rounded-2xl border border-white/10 group-hover:bg-white/10 transition-all">
                   <div className="w-8 h-8 bg-indigo-500/20 text-indigo-500 rounded-xl flex items-center justify-center">📢</div>
                   <p className="text-xs font-bold text-slate-400">New Premium filter deployed successfully.</p>
                 </div>
              </div>
            </div>
          </div>
          <button className="w-full mt-10 py-4 bg-indigo-600 rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-500/20">System Settings</button>
          
          {/* Decorative Circle */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-[80px] translate-x-1/2 -translate-y-1/2"></div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
