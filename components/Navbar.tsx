
import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
             <span className="text-white font-bold text-xs">UL</span>
          </div>
          <h1 className="text-xl font-bold tracking-tighter text-slate-50">
            UPEL <span className="text-blue-500">LABS</span>
          </h1>
        </div>
        
        <div className="hidden md:flex items-center gap-6 text-sm text-slate-400 font-medium">
          <a href="#" className="hover:text-white transition-colors">Workspace</a>
          <a href="#" className="hover:text-white transition-colors">Showcase</a>
          <a href="#" className="hover:text-white transition-colors">Documentation</a>
        </div>

        <div className="flex items-center gap-4">
          <span className="px-3 py-1 bg-slate-800 rounded-full text-[10px] uppercase font-bold tracking-widest text-slate-400 border border-slate-700">
            v2.5 Flash
          </span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
