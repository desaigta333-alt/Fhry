
import React from 'react';
import { AppView, User } from '../types';
import { APP_NAME } from '../constants';

export default function Layout({ children, activeView, setActiveView, user, isPremium, onLogout }: any) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <nav className="glass sticky top-0 z-50 px-6 py-4 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveView(user ? AppView.DASHBOARD : AppView.LANDING)}>
          <div className="w-9 h-9 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">B</div>
          <span className="font-extrabold text-xl text-slate-800">{APP_NAME}</span>
        </div>
        {user && (
          <div className="flex gap-4">
            <button onClick={() => setActiveView(AppView.EMOJI_LAB)} className="p-2 hover:bg-slate-100 rounded-xl">🎭</button>
            <button onClick={() => setActiveView(AppView.SETTINGS)} className="p-2 hover:bg-slate-100 rounded-xl">⚙️</button>
            <img src={user.photoUrl} className="w-9 h-9 rounded-full border border-white shadow-sm" alt="U" onClick={() => setActiveView(AppView.SETTINGS)} />
          </div>
        )}
      </nav>
      <main className="flex-1 p-4 max-w-5xl mx-auto w-full">{children}</main>
      <footer className="py-6 text-center text-slate-400 text-xs font-bold uppercase tracking-widest border-t">
        © 2026 BharatSmart • Designed for Bharat 🇮🇳
      </footer>
    </div>
  );
}
