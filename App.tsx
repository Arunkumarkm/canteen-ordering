
import React, { useState, useMemo, useEffect } from 'react';
import Header from './components/Header';
import MenuCard from './components/MenuCard';
import AIConcierge from './components/AIConcierge';
import { MENU_ITEMS } from './constants';
import { MenuItem, CartItem, Order, User } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [authFormData, setAuthFormData] = useState({ name: '', email: '', password: '' });
  
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  const [isGeneratingToken, setIsGeneratingToken] = useState(false);
  const [showOrderSuccess, setShowOrderSuccess] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem('cb_user');
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    const loggedUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: authMode === 'signup' ? authFormData.name : authFormData.email.split('@')[0],
      email: authFormData.email
    };
    setUser(loggedUser);
    localStorage.setItem('cb_user', JSON.stringify(loggedUser));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('cb_user');
    setCart([]);
    setOrders([]);
  };

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(i => {
      if (i.id === id) {
        const newQty = Math.max(0, i.quantity + delta);
        return { ...i, quantity: newQty };
      }
      return i;
    }).filter(i => i.quantity > 0));
  };

  const subtotal = useMemo(() => cart.reduce((acc, item) => acc + (item.price * item.quantity), 0), [cart]);
  const fee = 5;
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + fee + tax;

  const handleGenerateBill = async () => {
    setIsGeneratingToken(true);
    // Simulate generation of the digital bill
    await new Promise(resolve => setTimeout(resolve, 1200));
    
    const newOrder: Order = {
      id: `CB-${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
      token: `${Math.floor(Math.random() * 900) + 100}`,
      items: [...cart],
      subtotal,
      tax,
      fee,
      total,
      status: 'Pending',
      paymentStatus: 'Unpaid',
      paymentMethod: 'Offline',
      timestamp: Date.now()
    };
    
    setOrders(prev => [newOrder, ...prev]);
    setCart([]);
    setIsGeneratingToken(false);
    setIsCartOpen(false);
    setShowOrderSuccess(true);
    
    setTimeout(() => {
      setShowOrderSuccess(false);
      setIsOrdersOpen(true);
    }, 2000);
  };

  const filteredMenu = useMemo(() => {
    return MENU_ITEMS.filter(item => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const categories = ['All', 'Breakfast', 'Lunch', 'Snacks', 'Drinks'];

  if (!user) {
    return (
      <div className="min-h-screen bg-[#FDFDFF] flex items-center justify-center p-6">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
           <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-500/10 blur-[120px] rounded-full"></div>
           <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-500/10 blur-[120px] rounded-full"></div>
        </div>
        <div className="w-full max-w-lg relative animate-in fade-in zoom-in-95 duration-700">
          <div className="text-center mb-12">
            <div className="w-20 h-20 bg-slate-900 rounded-[2rem] flex items-center justify-center text-white text-3xl shadow-2xl mx-auto mb-8 animate-float">
              <i className="fas fa-bolt-lightning"></i>
            </div>
            <h1 className="text-5xl font-black text-slate-900 tracking-tighter mb-3">Welcome Back</h1>
            <p className="text-slate-400 font-bold uppercase tracking-[0.3em] text-[10px]">Your Campus Dining Elite Platform</p>
          </div>
          <div className="bg-white/80 backdrop-blur-xl rounded-[3.5rem] p-12 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.1)] border border-white/50">
            <div className="flex gap-4 mb-10 p-1.5 bg-slate-50 rounded-2xl">
               <button onClick={() => setAuthMode('login')} className={`flex-1 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${authMode === 'login' ? 'bg-white text-indigo-600 shadow-md' : 'text-slate-400 hover:text-slate-600'}`}>Login</button>
               <button onClick={() => setAuthMode('signup')} className={`flex-1 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${authMode === 'signup' ? 'bg-white text-indigo-600 shadow-md' : 'text-slate-400 hover:text-slate-600'}`}>Sign Up</button>
            </div>
            <form onSubmit={handleAuth} className="space-y-6">
              {authMode === 'signup' && (
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Student Name</label>
                  <input required type="text" placeholder="John Doe" value={authFormData.name} onChange={(e) => setAuthFormData({...authFormData, name: e.target.value})} className="w-full px-6 py-5 bg-slate-50/50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 outline-none transition-all font-bold" />
                </div>
              )}
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">College ID / Email</label>
                <input required type="email" placeholder="student@university.edu" value={authFormData.email} onChange={(e) => setAuthFormData({...authFormData, email: e.target.value})} className="w-full px-6 py-5 bg-slate-50/50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 outline-none transition-all font-bold" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Security Code</label>
                <input required type="password" placeholder="••••••••" className="w-full px-6 py-5 bg-slate-50/50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 outline-none transition-all font-bold" />
              </div>
              <button type="submit" className="w-full bg-slate-900 text-white py-6 rounded-3xl font-black text-lg hover:bg-indigo-600 transition-all shadow-2xl shadow-slate-200 active:scale-[0.98] mt-6">Enter CampusBite</button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen text-slate-900 pb-32">
      <Header user={user} cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)} onOpenCart={() => setIsCartOpen(true)} onOpenOrders={() => setIsOrdersOpen(true)} onLogout={handleLogout} />

      <main className="max-w-7xl mx-auto px-6 lg:px-12 pt-40">
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
           <div className="animate-in slide-in-from-left duration-700">
              <span className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.4em] mb-4 block">Student Dashboard</span>
              <h1 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter leading-none">Good {new Date().getHours() < 12 ? 'Morning' : 'Afternoon'}, <br/><span className="text-indigo-600">{user.name.split(' ')[0]}.</span></h1>
           </div>
           <div className="flex gap-4 animate-in slide-in-from-right duration-700">
              <div className="bg-white p-5 rounded-[2rem] border border-slate-100 shadow-sm flex items-center gap-4">
                 <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center"><i className="fas fa-clock"></i></div>
                 <div><p className="text-[10px] font-black text-slate-400 uppercase leading-none mb-1">Canteen Wait</p><p className="text-sm font-black text-slate-900">~8 Mins</p></div>
              </div>
              <div className="bg-white p-5 rounded-[2rem] border border-slate-100 shadow-sm flex items-center gap-4">
                 <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center"><i className="fas fa-fire"></i></div>
                 <div><p className="text-[10px] font-black text-slate-400 uppercase leading-none mb-1">Trending</p><p className="text-sm font-black text-slate-900">Masala Dosa</p></div>
              </div>
           </div>
        </div>

        <section id="menu" className="mb-16">
          <div className="flex flex-col lg:flex-row gap-8 items-center justify-between">
            <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar w-full lg:w-auto">
              {categories.map(cat => (
                <button key={cat} onClick={() => setActiveCategory(cat)} className={`px-8 py-4 rounded-3xl text-sm font-black transition-all ${activeCategory === cat ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/20 -translate-y-1' : 'bg-white text-slate-400 hover:text-slate-900 border border-slate-100'}`}>{cat}</button>
              ))}
            </div>
            <div className="relative w-full lg:w-80 group">
              <i className="fas fa-search absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-600 transition-colors"></i>
              <input type="text" placeholder="I'm craving..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-14 pr-8 py-4 bg-white border border-slate-100 rounded-3xl focus:ring-8 focus:ring-indigo-50 outline-none transition-all shadow-sm font-bold" />
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          {filteredMenu.map(item => <MenuCard key={item.id} item={item} onAddToCart={addToCart} />)}
        </div>
      </main>

      {/* Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[60]">
          <div className="absolute inset-0 bg-slate-900/30 backdrop-blur-sm" onClick={() => setIsCartOpen(false)}></div>
          <div className="absolute inset-y-0 right-0 w-full max-w-md bg-white shadow-[-20px_0_80px_rgba(0,0,0,0.1)] flex flex-col animate-in slide-in-from-right duration-500 rounded-l-[3.5rem]">
            <div className="p-10 pb-6 flex items-center justify-between">
              <h2 className="text-4xl font-black text-slate-900 tracking-tighter">Basket</h2>
              <button onClick={() => setIsCartOpen(false)} className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center hover:bg-slate-100 transition-all"><i className="fas fa-xmark text-slate-400"></i></button>
            </div>
            <div className="flex-1 overflow-y-auto px-10 py-6 space-y-8 scroll-smooth">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-30"><i className="fas fa-bowl-food text-4xl"></i><p className="font-bold text-lg">Your tray is empty.</p></div>
              ) : (
                cart.map(item => (
                  <div key={item.id} className="flex gap-6 items-center group">
                    <div className="w-20 h-20 rounded-3xl overflow-hidden bg-slate-100 flex-shrink-0"><img src={item.image} alt={item.name} className="w-full h-full object-cover" /></div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-black text-slate-900">{item.name}</h4>
                        <span className="text-indigo-600 font-black text-sm">₹{item.price}</span>
                      </div>
                      <div className="flex items-center gap-3 bg-slate-50 p-1.5 rounded-xl border border-slate-100 w-fit">
                        <button onClick={() => updateQuantity(item.id, -1)} className="w-7 h-7 rounded-lg bg-white shadow-sm flex items-center justify-center text-slate-400"><i className="fas fa-minus text-[8px]"></i></button>
                        <span className="text-xs font-black min-w-[20px] text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)} className="w-7 h-7 rounded-lg bg-white shadow-sm flex items-center justify-center text-slate-400"><i className="fas fa-plus text-[8px]"></i></button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
            {cart.length > 0 && (
              <div className="p-10 bg-slate-50/50 border-t border-slate-100 rounded-tl-[4rem] space-y-6">
                <div className="space-y-4">
                   <div className="flex justify-between text-xs font-black text-slate-400 uppercase"><span>Subtotal</span><span>₹{subtotal}</span></div>
                   <div className="flex justify-between text-xs font-black text-slate-400 uppercase"><span>Taxes & Fees</span><span>₹{tax + fee}</span></div>
                   <div className="flex justify-between items-end"><span className="text-slate-900 font-black text-3xl tracking-tighter">Total Bill</span><span className="text-indigo-600 font-black text-4xl">₹{total}</span></div>
                </div>
                <div className="pt-2">
                  <button 
                    onClick={handleGenerateBill} 
                    disabled={isGeneratingToken} 
                    className="w-full bg-slate-900 text-white py-6 rounded-[2rem] font-black text-lg hover:bg-indigo-600 transition-all flex items-center justify-center gap-4 shadow-2xl active:scale-[0.98] disabled:opacity-50"
                  >
                    {isGeneratingToken ? (
                      <>Generating Bill... <i className="fas fa-spinner animate-spin"></i></>
                    ) : (
                      <>Confirm Order & Get Bill <i className="fas fa-receipt"></i></>
                    )}
                  </button>
                  <p className="text-center text-[9px] font-black text-slate-400 uppercase tracking-widest mt-4">Present bill at counter to complete payment</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Floating Success Toast */}
      {showOrderSuccess && (
        <div className="fixed top-12 left-1/2 -translate-x-1/2 z-[200] bg-slate-900 text-white px-10 py-5 rounded-[2rem] shadow-[0_20px_60px_rgba(0,0,0,0.3)] flex items-center gap-5 animate-in slide-in-from-top-12 duration-700">
           <div className="w-8 h-8 bg-emerald-500 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <i className="fas fa-check text-xs"></i>
           </div>
           <div className="flex flex-col">
              <span className="font-black text-sm uppercase tracking-widest leading-none mb-1">Bill Generated</span>
              <span className="text-slate-400 font-bold text-[9px] uppercase tracking-[0.1em]">Your token is ready in the dashboard</span>
           </div>
        </div>
      )}

      {/* Orders (Tokens) View */}
      {isOrdersOpen && (
        <div className="fixed inset-0 z-[60]">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md transition-opacity" onClick={() => setIsOrdersOpen(false)}></div>
          <div className="absolute inset-y-0 right-0 w-full max-w-md bg-white shadow-2xl flex flex-col animate-in slide-in-from-right duration-500 rounded-l-[3.5rem] overflow-hidden">
            <div className="p-10 border-b border-slate-50 flex items-center justify-between">
              <h2 className="text-4xl font-black text-slate-900 tracking-tighter">My Tokens</h2>
              <button onClick={() => setIsOrdersOpen(false)} className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center hover:bg-slate-100 border border-slate-100 transition-all active:scale-90">
                <i className="fas fa-xmark text-slate-400"></i>
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-8 space-y-12 no-scrollbar">
              {orders.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-20">
                  <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-8 border border-slate-100">
                     <i className="fas fa-receipt text-5xl"></i>
                  </div>
                  <p className="font-black text-lg uppercase tracking-widest">No Active Bills</p>
                </div>
              ) : (
                orders.map(order => (
                  <div key={order.id} className="relative bg-white rounded-[3.5rem] overflow-hidden shadow-[0_30px_70px_-20px_rgba(0,0,0,0.1)] border border-slate-100 flex flex-col group transition-transform hover:-translate-y-2 duration-500">
                    <div className="p-10 flex flex-col items-center text-center relative z-10">
                       <div className="absolute top-0 left-0 right-0 h-2 bg-indigo-600"></div>
                       <p className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.5em] mb-8 pt-4">Campus Dining Elite</p>
                       <div className="text-8xl font-black text-slate-900 tracking-tighter mb-4 animate-in slide-in-from-top-4 duration-1000">#{order.token}</div>
                       
                       <div className="flex gap-2 mb-8">
                          <span className="px-5 py-2 rounded-2xl text-[9px] font-black uppercase tracking-[0.2em] shadow-sm flex items-center gap-2 bg-rose-500 text-white shadow-rose-200">
                             <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></div>
                             {order.paymentStatus}
                          </span>
                          <span className="px-5 py-2 rounded-2xl bg-slate-100 text-slate-400 text-[9px] font-black uppercase tracking-[0.2em] border border-slate-200">
                             Pay at Counter
                          </span>
                       </div>

                       <div className="w-full flex justify-between items-center px-8 py-6 bg-slate-50 rounded-[2.5rem] mb-10 border border-slate-100 shadow-inner">
                          <div className="text-left">
                             <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Due Amount</p>
                             <p className="text-3xl font-black text-slate-900 tracking-tighter">₹{order.total}</p>
                          </div>
                          <div className="px-5 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest bg-slate-900 text-white flex items-center gap-2 shadow-xl shadow-slate-200">
                            <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-pulse"></div>
                            {order.status}
                          </div>
                       </div>

                       <div className="w-full space-y-3 text-left mb-12 px-2">
                          {order.items.map(i => (
                            <div key={i.id} className="flex justify-between items-center text-xs font-bold">
                               <span className="text-slate-400 uppercase tracking-widest">{i.name} <span className="text-slate-200 mx-2">×</span> {i.quantity}</span>
                               <span className="text-slate-900">₹{i.price * i.quantity}</span>
                            </div>
                          ))}
                       </div>

                       <div className="w-36 h-36 bg-slate-50 rounded-[3rem] flex items-center justify-center border-2 border-dashed border-slate-100 group-hover:border-indigo-100 transition-all p-6 group-hover:scale-105 duration-700">
                          <i className="fas fa-qrcode text-6xl text-slate-100 group-hover:text-indigo-400 transition-colors"></i>
                       </div>
                       <p className="text-[9px] font-black text-slate-200 mt-8 uppercase tracking-[0.4em] group-hover:text-slate-400 transition-colors">Digital Verification Code</p>
                    </div>

                    <div className="h-8 w-full flex items-center justify-between px-[-16px] relative overflow-hidden">
                       <div className="w-8 h-8 rounded-full bg-slate-50 -ml-4 border border-slate-100 shadow-inner"></div>
                       <div className="flex-1 h-px border-t-2 border-dashed border-slate-200 mx-3 opacity-50"></div>
                       <div className="w-8 h-8 rounded-full bg-slate-50 -mr-4 border border-slate-100 shadow-inner"></div>
                    </div>

                    <div className="bg-slate-50/50 p-8 flex items-center justify-between border-t border-slate-100">
                       <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-[10px] font-black text-indigo-600 shadow-sm">
                             {user.name.charAt(0)}
                          </div>
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">{user.name}</span>
                       </div>
                       <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{new Date(order.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      <AIConcierge />
      
      {/* Navigation Tab */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 w-[90%] sm:hidden z-50">
         <div className="bg-slate-950/90 backdrop-blur-2xl rounded-[3rem] h-20 flex items-center justify-around px-8 shadow-2xl border border-white/10 shadow-indigo-950/20">
            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-white flex flex-col items-center gap-1.5 transition-all active:scale-90">
               <i className="fas fa-compass text-lg opacity-40 hover:opacity-100 transition-opacity"></i>
               <span className="text-[7px] font-black uppercase tracking-[0.2em] opacity-30">Menu</span>
            </button>
            <button onClick={() => setIsCartOpen(true)} className="relative text-white flex flex-col items-center gap-1.5 transition-all active:scale-90">
               <i className="fas fa-bag-shopping text-lg opacity-40 hover:opacity-100 transition-opacity"></i>
               {cart.length > 0 && <span className="absolute -top-1 -right-1 bg-indigo-500 text-white text-[8px] font-black w-4.5 h-4.5 rounded-full flex items-center justify-center border-2 border-slate-950">{cart.length}</span>}
               <span className="text-[7px] font-black uppercase tracking-[0.2em] opacity-30">Basket</span>
            </button>
            <button onClick={() => setIsOrdersOpen(true)} className="text-white flex flex-col items-center gap-1.5 transition-all active:scale-90">
               <i className="fas fa-bolt-lightning text-lg opacity-100 text-indigo-400"></i>
               <span className="text-[7px] font-black uppercase tracking-[0.2em] opacity-60">Bills</span>
            </button>
         </div>
      </div>
    </div>
  );
};

export default App;
