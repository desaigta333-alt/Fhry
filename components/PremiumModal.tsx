
import React, { useState } from 'react';
import { PAYMENT_PHONE, PREMIUM_PRICE_INR } from '../constants';

interface PremiumModalProps {
  onSuccess: () => void;
}

const PremiumModal: React.FC<PremiumModalProps> = ({ onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handlePay = () => {
    setLoading(true);
    // Simulate payment verification flow
    setTimeout(() => {
      setSuccess(true);
      setTimeout(() => onSuccess(), 2000);
    }, 2000);
  };

  if (success) {
    return (
      <div className="bg-white p-16 rounded-[4rem] text-center space-y-6 shadow-2xl border border-emerald-100 animate-in zoom-in-95 duration-500">
        <div className="w-24 h-24 bg-emerald-500 text-white rounded-[2rem] flex items-center justify-center text-5xl mx-auto shadow-xl shadow-emerald-100 animate-bounce">
          ✓
        </div>
        <h2 className="text-4xl font-black text-slate-800">Premium Activated!</h2>
        <p className="text-slate-500 font-medium max-w-xs mx-auto">Welcome to the inner circle. Enjoy your ad-free, high-speed BharatSmart experience.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-[4rem] p-10 md:p-14 shadow-2xl max-w-lg w-full border border-slate-50 text-center space-y-8 animate-in slide-in-from-bottom-12 duration-700">
      <div className="space-y-2">
        <h2 className="text-4xl font-black text-slate-800 tracking-tight">Premium <span className="text-indigo-600">Access</span></h2>
        <p className="text-slate-400 font-medium">Upgrade to the elite version of BharatSmart.</p>
      </div>

      <div className="bg-indigo-600 p-10 rounded-[3rem] text-white shadow-2xl shadow-indigo-200 relative overflow-hidden group">
        <div className="relative z-10">
          <p className="text-6xl font-black tracking-tighter mb-1 group-hover:scale-105 transition-transform">₹{PREMIUM_PRICE_INR}</p>
          <p className="text-indigo-200 text-xs font-bold uppercase tracking-[0.2em]">One Month Access</p>
        </div>
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
      </div>

      <div className="space-y-4 text-left px-4">
        <div className="flex items-center gap-4 group">
          <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center text-xl shadow-inner group-hover:scale-110 transition-transform">🚫</div>
          <div>
            <p className="font-bold text-slate-800">Zero Ads</p>
            <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Completely ad-free experience</p>
          </div>
        </div>
        <div className="flex items-center gap-4 group">
          <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center text-xl shadow-inner group-hover:scale-110 transition-transform">⚡</div>
          <div>
            <p className="font-bold text-slate-800">2x Response Speed</p>
            <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Priority AI compute resources</p>
          </div>
        </div>
        <div className="flex items-center gap-4 group">
          <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center text-xl shadow-inner group-hover:scale-110 transition-transform">💎</div>
          <div>
            <p className="font-bold text-slate-800">Exclusive Features</p>
            <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Early access to new emoji filters</p>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white text-left space-y-4 shadow-xl border border-slate-800">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1">UPI ID / Paytm Number</p>
            <p className="text-3xl font-black tracking-widest">{PAYMENT_PHONE}</p>
          </div>
          <div className="flex gap-2">
            <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center text-xs">P</div>
            <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center text-xs">G</div>
          </div>
        </div>
        <p className="text-[10px] text-slate-500 font-bold leading-relaxed">Please pay via GPay, PhonePe, or Paytm and click verify to activate your account instantly.</p>
      </div>

      <button 
        onClick={handlePay} 
        disabled={loading}
        className="w-full py-6 bg-indigo-600 text-white font-black rounded-3xl shadow-2xl shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95 disabled:opacity-50"
      >
        {loading ? "Verifying Transaction..." : `Pay ₹${PREMIUM_PRICE_INR} & Activate`}
      </button>
      
      <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em]">Secure Encryption • Satisfaction Guaranteed</p>
    </div>
  );
};

export default PremiumModal;
