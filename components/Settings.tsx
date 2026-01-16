
import React from 'react';
import { User, PremiumInfo, AppView } from '../types';

interface SettingsProps {
  user: User;
  premiumInfo: PremiumInfo;
  onLogout: () => void;
  setActiveView: (view: AppView) => void;
}

const Settings: React.FC<SettingsProps> = ({ user, premiumInfo, onLogout, setActiveView }) => {
  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-in slide-in-from-right-8 duration-700 pb-12">
      <div className="text-center space-y-2 mb-10">
        <h2 className="text-4xl font-black text-slate-800 tracking-tight">Account Settings</h2>
        <p className="text-slate-500 font-medium">Control your profile and subscription.</p>
      </div>

      {/* Profile Card */}
      <div className="bg-white p-8 md:p-10 rounded-[3rem] shadow-xl border border-slate-50 flex flex-col md:flex-row items-center gap-8 group">
        <div className="relative">
          <img 
            src={user.photoUrl} 
            alt="Profile" 
            className="w-28 h-28 rounded-[2.5rem] border-4 border-white shadow-2xl group-hover:scale-105 transition-transform" 
          />
          <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-indigo-600 text-white rounded-2xl flex items-center justify-center text-xs shadow-lg border-2 border-white">
            📸
          </div>
        </div>
        <div className="text-center md:text-left space-y-2 flex-1">
          <h2 className="text-3xl font-black text-slate-800">{user.name}</h2>
          <p className="text-slate-500 font-medium">{user.email}</p>
          <div className="flex flex-wrap justify-center md:justify-start gap-2 pt-2">
            <span className={`text-[10px] font-black px-4 py-2 rounded-full uppercase tracking-widest ${
              premiumInfo.isPremium ? 'bg-indigo-100 text-indigo-600 shadow-sm' : 'bg-slate-100 text-slate-400'
            }`}>
              {premiumInfo.isPremium ? 'Premium Member' : 'Free Plan'}
            </span>
            {user.isAdmin && (
              <span className="text-[10px] font-black px-4 py-2 bg-slate-900 text-white rounded-full uppercase tracking-widest shadow-lg">
                System Admin
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Options List */}
      <div className="grid gap-4">
        {user.isAdmin && (
          <button 
            onClick={() => setActiveView(AppView.ADMIN)} 
            className="w-full p-8 bg-slate-900 text-white rounded-[2.5rem] text-left flex justify-between items-center hover:scale-[1.02] transition-all shadow-2xl shadow-slate-200 group"
          >
            <div>
              <p className="text-xl font-black">Admin Control Panel</p>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Platform management</p>
            </div>
            <span className="text-3xl group-hover:rotate-12 transition-transform">⚙️</span>
          </button>
        )}
        
        <button 
          onClick={() => setActiveView(AppView.PREMIUM)} 
          className="w-full p-8 bg-white border border-slate-100 rounded-[2.5rem] text-left font-bold flex justify-between items-center hover:bg-slate-50 transition-all shadow-sm group"
        >
          <div>
            <p className="text-xl font-black text-slate-800">Upgrade Plan</p>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">₹50/month • Ad-free</p>
          </div>
          <span className="text-3xl group-hover:scale-125 transition-transform">💎</span>
        </button>

        <button 
          onClick={onLogout} 
          className="w-full p-8 bg-rose-50 text-rose-600 border border-rose-100 font-black rounded-[2.5rem] text-left hover:bg-rose-100 transition-all group flex justify-between items-center"
        >
          <div>
            <p className="text-xl">Logout Securely</p>
            <p className="text-xs text-rose-300 font-bold uppercase tracking-widest mt-1">End your current session</p>
          </div>
          <span className="text-3xl group-hover:translate-x-2 transition-transform">🚪</span>
        </button>
      </div>
    </div>
  );
};

export default Settings;
