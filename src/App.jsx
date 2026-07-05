import React from 'react';
import UmerCipherTool from './UmerCipherTool';

export default function App() {
  return (
    <div className="min-h-screen w-full bg-[#f8fafc] text-slate-800 flex flex-col justify-between selection:bg-cyan-100">
      {/* Main Content Area */}
      <main className="w-full flex-grow">
        <UmerCipherTool />
      </main>
      
      {/* Clean, Minimalist Sticky Footer */}
      <footer className="w-full text-center py-6 border-t border-slate-200/60 text-[11px] text-slate-400 tracking-widest uppercase font-sans bg-white">
        Paradox Cryptographic Engine &middot; Powered by React
      </footer>
    </div>
  );
}