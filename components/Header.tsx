
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white/90 py-10 px-10 sticky top-0 z-40 backdrop-blur-2xl border-b-4 border-pink-50">
      <div className="max-w-2xl mx-auto flex items-center justify-between" dir="rtl">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-rose-600 rounded-[2rem] flex items-center justify-center text-white font-black text-3xl shadow-2xl shadow-pink-200 border-4 border-white rotate-3">
            A
          </div>
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight leading-none mb-2">عربي إنجليزي</h1>
            <div className="flex items-center gap-2 bg-pink-50 px-3 py-1 rounded-full w-fit">
              <span className="w-2.5 h-2.5 bg-pink-500 rounded-full animate-ping"></span>
              <p className="text-[11px] text-pink-600 font-black uppercase tracking-[0.1em]">Cartoon Video Lab</p>
            </div>
          </div>
        </div>
        <div className="p-4 bg-slate-50 rounded-[1.5rem] border-2 border-slate-100 text-slate-400 hover:text-pink-600 hover:bg-pink-50 transition-all cursor-pointer shadow-sm">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
      </div>
    </header>
  );
};

export default Header;
