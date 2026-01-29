
import React from 'react';
import { User } from '../types';

interface HeaderProps {
  cartCount: number;
  user: User | null;
  onOpenCart: () => void;
  onOpenOrders: () => void;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ cartCount, user, onOpenCart, onOpenOrders, onLogout }) => {
  return (
    <header className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl pointer-events-none">
      <div className="bg-white/80 backdrop-blur-3xl border border-white/50 shadow-[0_20px_50px_rgba(0,0,0,0.08)] rounded-[2.5rem] flex items-center justify-between px-6 py-3 pointer-events-auto">
        <div 
          className="flex items-center gap-3 cursor-pointer group pl-2" 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <div className="w-10 h-10 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-indigo-600/20 group-hover:rotate-12 transition-all">
            <i className="fas fa-bolt-lightning text-sm"></i>
          </div>
          <span className="text-sm font-black tracking-tighter text-slate-900 hidden sm:block uppercase">CAMPUSBITE</span>
        </div>

        <nav className="flex items-center gap-1 sm:gap-2">
          {user && (
            <div className="flex items-center gap-3 pr-4 mr-2 border-r border-slate-100 hidden md:flex">
               <div className="flex flex-col items-end">
                 <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Active User</span>
                 <span className="text-xs font-black text-slate-900">{user.name}</span>
               </div>
               <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center text-white font-black text-xs shadow-md">
                 {user.name.charAt(0)}
               </div>
            </div>
          )}

          <button 
            onClick={onOpenOrders}
            className="flex items-center gap-2 px-4 py-2.5 text-slate-500 hover:text-indigo-600 font-bold transition-all rounded-2xl hover:bg-indigo-50 group"
          >
            <i className="fas fa-ticket text-sm opacity-50 group-hover:opacity-100"></i>
            <span className="text-xs hidden lg:inline">Tokens</span>
          </button>
          
          <button 
            onClick={onOpenCart}
            className="relative flex items-center gap-3 px-5 py-2.5 bg-slate-900 text-white rounded-2xl hover:bg-indigo-600 transition-all shadow-xl active:scale-95 group"
          >
            <i className="fas fa-cart-shopping text-sm"></i>
            {cartCount > 0 && (
              <span className="bg-indigo-500 text-white text-[9px] font-black w-4 h-4 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </button>

          <button 
            onClick={onLogout}
            className="w-10 h-10 flex items-center justify-center text-slate-300 hover:text-rose-500 transition-colors ml-2"
          >
            <i className="fas fa-arrow-right-from-bracket text-sm"></i>
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
