
import React from 'react';
import { MenuItem } from '../types';

interface MenuCardProps {
  item: MenuItem;
  onAddToCart: (item: MenuItem) => void;
}

const MenuCard: React.FC<MenuCardProps> = ({ item, onAddToCart }) => {
  return (
    <div className="bg-white rounded-[3rem] p-3 border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_40px_80px_rgba(0,0,0,0.08)] hover:-translate-y-3 transition-all duration-700 group flex flex-col">
      <div className="relative h-64 w-full overflow-hidden rounded-[2.5rem] bg-slate-50">
        <img 
          src={item.image} 
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
        
        <div className="absolute top-5 left-5">
           <span className={`px-5 py-2.5 rounded-[1.25rem] text-[10px] font-black tracking-widest uppercase backdrop-blur-xl shadow-2xl flex items-center gap-2 border border-white/20 ${
             item.isVegetarian ? 'bg-emerald-500/80 text-white' : 'bg-rose-500/80 text-white'
           }`}>
             <i className={`fas ${item.isVegetarian ? 'fa-leaf' : 'fa-drumstick-bite'}`}></i>
             {item.isVegetarian ? 'Veg' : 'Non-Veg'}
           </span>
        </div>

        {item.isAvailable && (
          <div className="absolute bottom-5 right-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
             <button 
                onClick={(e) => {
                  e.stopPropagation();
                  onAddToCart(item);
                }}
                className="bg-white text-slate-900 px-6 py-4 rounded-2xl flex items-center justify-center gap-3 shadow-2xl hover:bg-indigo-600 hover:text-white transition-all font-black text-xs uppercase tracking-widest active:scale-90"
              >
                Add to Tray
                <i className="fas fa-plus"></i>
              </button>
          </div>
        )}
      </div>
      
      <div className="p-8 pt-6 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-3">
          <h3 className="font-black text-slate-900 text-xl tracking-tight leading-tight group-hover:text-indigo-600 transition-colors">{item.name}</h3>
          <span className="font-black text-indigo-600 text-xl bg-indigo-50 px-3 py-1 rounded-xl">₹{item.price}</span>
        </div>
        
        <p className="text-slate-400 text-sm mb-8 line-clamp-2 font-medium leading-relaxed flex-1">{item.description}</p>
        
        <div className="flex items-center justify-between pt-6 border-t border-slate-50">
          <div className="flex items-center gap-2 text-slate-300 font-black text-[10px] uppercase tracking-[0.2em]">
             <i className="fas fa-bolt-lightning text-indigo-500"></i>
             <span>{item.calories} kcal</span>
          </div>
          
          {item.isAvailable ? (
            <div className="flex items-center gap-1.5 text-[10px] font-black text-emerald-500 uppercase tracking-widest">
               <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
               Ready now
            </div>
          ) : (
            <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest bg-slate-50 px-3 py-1.5 rounded-lg">
              Out of stock
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default MenuCard;
