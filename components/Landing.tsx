
import React from 'react';
import { APP_NAME } from '../constants';

export default function Landing({ onLogin }: any) {
  return (
    <div className="py-20 text-center animate-fade-in-up">
      <h1 className="text-6xl md:text-8xl font-black text-slate-900 tracking-tighter mb-6">
        Smart AI for <span className="text-indigo-600">Bharat.</span>
      </h1>
      <p className="text-slate-500 text-xl max-w-2xl mx-auto mb-12 font-medium">
        Experience the next generation of interaction with India's smartest AI platform.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button onClick={onLogin} className="px-10 py-5 bg-indigo-600 text-white rounded-[2rem] font-bold text-lg shadow-2xl shadow-indigo-100 hover:scale-105 transition-all">
          Get Started Free
        </button>
        <button onClick={onLogin} className="px-10 py-5 bg-white border border-slate-200 rounded-[2rem] font-bold text-lg flex items-center justify-center gap-3">
          <img src="https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png" className="w-6 h-6" alt="G" />
          Join with Google
        </button>
      </div>
    </div>
  );
}
