import React, { useState, useEffect, createContext, useContext } from 'react';
import { ShoppingCart, User, Search, Heart, Menu, X, Package, TrendingUp, Users, DollarSign, LogOut, Plus, Minus, Star, ChevronRight, Trash2, MessageCircle, Send, CreditCard, MapPin, Phone, Mail, Facebook, Twitter, Instagram, Youtube, ChevronDown, Filter, Tag, Gift, Percent, Clock, CheckCircle, Truck, Home as HomeIcon, Zap, Award, Shield } from 'lucide-react';

const AuthContext = createContext();
const useAuth = () => useContext(AuthContext);
const API_URL = 'http://localhost:8080/api';

// Order Tracking Doll Animation - UNIQUE FEATURE
const OrderTrackingDoll = ({ status }) => {
  const statusConfig = {
    'PENDING': { 
      color: '#FF9800', 
      animation: 'wave', 
      text: 'Order Placed',
      doll: (
        <svg width="80" height="100" viewBox="0 0 80 100" className="doll-svg">
          <circle cx="40" cy="25" r="18" fill="#FFB74D" className="head"/>
          <circle cx="34" cy="22" r="3" fill="#000"/>
          <circle cx="46" cy="22" r="3" fill="#000"/>
          <path d="M 35 28 Q 40 32 45 28" stroke="#000" strokeWidth="2" fill="none" className="smile"/>
          <ellipse cx="40" cy="55" rx="15" ry="22" fill="#FFB74D" className="body"/>
          <line x1="25" y1="48" x2="15" y2="58" stroke="#FFB74D" strokeWidth="4" strokeLinecap="round" className="arm-left wave-arm"/>
          <line x1="55" y1="48" x2="65" y2="58" stroke="#FFB74D" strokeWidth="4" strokeLinecap="round" className="arm-right"/>
          <line x1="34" y1="77" x2="34" y2="93" stroke="#FFB74D" strokeWidth="4" strokeLinecap="round" className="leg-left"/>
          <line x1="46" y1="77" x2="46" y2="93" stroke="#FFB74D" strokeWidth="4" strokeLinecap="round" className="leg-right"/>
        </svg>
      ),
      message: '👋 Hey! We got your order!'
    },
    'CONFIRMED': { 
      color: '#4CAF50', 
      animation: 'jump', 
      text: 'Order Confirmed',
      doll: (
        <svg width="80" height="100" viewBox="0 0 80 100" className="doll-svg jump-doll">
          <circle cx="40" cy="25" r="18" fill="#66BB6A"/>
          <circle cx="34" cy="22" r="3" fill="#000"/>
          <circle cx="46" cy="22" r="3" fill="#000"/>
          <path d="M 32 28 Q 40 35 48 28" stroke="#000" strokeWidth="2" fill="none"/>
          <ellipse cx="40" cy="55" rx="15" ry="22" fill="#66BB6A"/>
          <line x1="25" y1="48" x2="15" y2="38" stroke="#66BB6A" strokeWidth="4" strokeLinecap="round"/>
          <line x1="55" y1="48" x2="65" y2="38" stroke="#66BB6A" strokeWidth="4" strokeLinecap="round"/>
          <line x1="34" y1="77" x2="34" y2="93" stroke="#66BB6A" strokeWidth="4" strokeLinecap="round"/>
          <line x1="46" y1="77" x2="46" y2="93" stroke="#66BB6A" strokeWidth="4" strokeLinecap="round"/>
        </svg>
      ),
      message: '🎉 Yay! Order confirmed!'
    },
    'PACKED': { 
      color: '#2196F3', 
      animation: 'work', 
      text: 'Packing',
      doll: (
        <svg width="80" height="100" viewBox="0 0 80 100" className="doll-svg work-doll">
          <circle cx="40" cy="25" r="18" fill="#42A5F5"/>
          <circle cx="34" cy="22" r="3" fill="#000"/>
          <circle cx="46" cy="22" r="3" fill="#000"/>
          <path d="M 36 30 L 44 30" stroke="#000" strokeWidth="2"/>
          <ellipse cx="40" cy="55" rx="15" ry="22" fill="#42A5F5"/>
          <line x1="25" y1="48" x2="15" y2="55" stroke="#42A5F5" strokeWidth="4" strokeLinecap="round"/>
          <line x1="55" y1="48" x2="65" y2="55" stroke="#42A5F5" strokeWidth="4" strokeLinecap="round"/>
          <line x1="34" y1="77" x2="34" y2="93" stroke="#42A5F5" strokeWidth="4" strokeLinecap="round"/>
          <line x1="46" y1="77" x2="46" y2="93" stroke="#42A5F5" strokeWidth="4" strokeLinecap="round"/>
          <rect x="50" y="45" width="20" height="15" fill="#8D6E63" className="box"/>
        </svg>
      ),
      message: '📦 Carefully packing your items...'
    },
    'SHIPPED': { 
      color: '#9C27B0', 
      animation: 'truck', 
      text: 'Out for Delivery',
      doll: (
        <svg width="100" height="100" viewBox="0 0 100 100" className="doll-svg truck-doll">
          <rect x="20" y="50" width="60" height="30" fill="#AB47BC" rx="5"/>
          <rect x="10" y="60" width="30" height="20" fill="#AB47BC"/>
          <circle cx="30" cy="85" r="8" fill="#333"/>
          <circle cx="70" cy="85" r="8" fill="#333"/>
          <circle cx="30" cy="85" r="5" fill="#666"/>
          <circle cx="70" cy="85" r="5" fill="#666"/>
          <circle cx="55" cy="35" r="15" fill="#FFB74D"/>
          <circle cx="50" cy="32" r="2" fill="#000"/>
          <circle cx="60" cy="32" r="2" fill="#000"/>
          <path d="M 52 38 Q 55 40 58 38" stroke="#000" strokeWidth="1" fill="none"/>
          <line x1="40" y1="42" x2="35" y2="50" stroke="#FFB74D" strokeWidth="3" strokeLinecap="round"/>
          <line x1="70" y1="42" x2="75" y2="50" stroke="#FFB74D" strokeWidth="3" strokeLinecap="round"/>
        </svg>
      ),
      message: '🚚 On the way to you!'
    },
    'DELIVERED': { 
      color: '#4CAF50', 
      animation: 'celebrate', 
      text: 'Delivered',
      doll: (
        <svg width="80" height="100" viewBox="0 0 80 100" className="doll-svg celebrate-doll">
          <circle cx="40" cy="25" r="18" fill="#66BB6A"/>
          <circle cx="34" cy="20" r="3" fill="#000"/>
          <circle cx="46" cy="20" r="3" fill="#000"/>
          <path d="M 30 30 Q 40 38 50 30" stroke="#000" strokeWidth="2" fill="none"/>
          <ellipse cx="40" cy="55" rx="15" ry="22" fill="#66BB6A"/>
          <line x1="25" y1="45" x2="10" y2="35" stroke="#66BB6A" strokeWidth="4" strokeLinecap="round"/>
          <line x1="55" y1="45" x2="70" y2="35" stroke="#66BB6A" strokeWidth="4" strokeLinecap="round"/>
          <line x1="34" y1="77" x2="30" y2="93" stroke="#66BB6A" strokeWidth="4" strokeLinecap="round"/>
          <line x1="46" y1="77" x2="50" y2="93" stroke="#66BB6A" strokeWidth="4" strokeLinecap="round"/>
          <text x="20" y="15" fontSize="20">🎉</text>
          <text x="55" y="15" fontSize="20">🎊</text>
        </svg>
      ),
      message: '🥳 Delivered! Enjoy your purchase!'
    },
    'CANCELLED': { 
      color: '#F44336', 
      animation: 'sad', 
      text: 'Cancelled',
      doll: (
        <svg width="80" height="100" viewBox="0 0 80 100" className="doll-svg sad-doll">
          <circle cx="40" cy="25" r="18" fill="#E57373"/>
          <circle cx="34" cy="22" r="3" fill="#000"/>
          <circle cx="46" cy="22" r="3" fill="#000"/>
          <path d="M 32 32 Q 40 28 48 32" stroke="#000" strokeWidth="2" fill="none"/>
          <line x1="32" y1="20" x2="28" y2="18" stroke="#1976D2" strokeWidth="2"/>
          <line x1="48" y1="20" x2="52" y2="18" stroke="#1976D2" strokeWidth="2"/>
          <ellipse cx="40" cy="55" rx="15" ry="22" fill="#E57373"/>
          <line x1="25" y1="50" x2="15" y2="60" stroke="#E57373" strokeWidth="4" strokeLinecap="round"/>
          <line x1="55" y1="50" x2="65" y2="60" stroke="#E57373" strokeWidth="4" strokeLinecap="round"/>
          <line x1="34" y1="77" x2="34" y2="93" stroke="#E57373" strokeWidth="4" strokeLinecap="round"/>
          <line x1="46" y1="77" x2="46" y2="93" stroke="#E57373" strokeWidth="4" strokeLinecap="round"/>
        </svg>
      ),
      message: '😢 Order cancelled'
    }
  };

  const config = statusConfig[status] || statusConfig['PENDING'];

  return (
    <div className="relative">
      <div className="flex flex-col items-center justify-center p-8 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 rounded-2xl border-4 border-white shadow-2xl">
        <div className={`status-${config.animation} mb-4`}>
          {config.doll}
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold mb-2" style={{ color: config.color }}>{config.text}</div>
          <div className="text-lg text-gray-700">{config.message}</div>
        </div>
      </div>

      <style>{`
        @keyframes wave { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(-25deg); } }
        .wave-arm { transform-origin: top; animation: wave 0.8s ease-in-out infinite; }
        
        @keyframes jump { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-30px); } }
        .jump-doll { animation: jump 0.6s ease-in-out infinite; }
        
        @keyframes work { 0%, 100% { transform: rotate(-3deg); } 50% { transform: rotate(3deg); } }
        .work-doll { animation: work 1s ease-in-out infinite; }
        .box { animation: work 1s ease-in-out infinite; }
        
        @keyframes truck { 0% { transform: translateX(-20px); } 100% { transform: translateX(20px); } }
        .truck-doll { animation: truck 1.5s ease-in-out infinite alternate; }
        
        @keyframes celebrate { 
          0%, 100% { transform: rotate(0deg) scale(1); } 
          25% { transform: rotate(-15deg) scale(1.15); } 
          75% { transform: rotate(15deg) scale(1.15); } 
        }
        .celebrate-doll { animation: celebrate 0.8s ease-in-out infinite; }
        
        @keyframes sad { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(5px); } }
        .sad-doll { animation: sad 2s ease-in-out infinite; }
        
        .status-wave, .status-jump, .status-work, .status-truck, .status-celebrate, .status-sad {
          transform-origin: center;
        }
      `}</style>
    </div>
  );
};

// Empty State Doll
const EmptyStateDoll = ({ type = 'orders' }) => {
  const config = {
    orders: {
      doll: (
        <svg width="120" height="150" viewBox="0 0 120 150" className="empty-doll">
          <circle cx="60" cy="35" r="25" fill="#BDBDBD"/>
          <circle cx="52" cy="32" r="4" fill="#000"/>
          <circle cx="68" cy="32" r="4" fill="#000"/>
          <path d="M 50 42 Q 60 38 70 42" stroke="#000" strokeWidth="3" fill="none"/>
          <line x1="48" y1="30" x2="44" y2="26" stroke="#2196F3" strokeWidth="3"/>
          <line x1="72" y1="30" x2="76" y2="26" stroke="#2196F3" strokeWidth="3"/>
          <ellipse cx="60" cy="75" rx="22" ry="30" fill="#BDBDBD"/>
          <line x1="38" y1="68" x2="25" y2="78" stroke="#BDBDBD" strokeWidth="5" strokeLinecap="round"/>
          <line x1="82" y1="68" x2="95" y2="78" stroke="#BDBDBD" strokeWidth="5" strokeLinecap="round"/>
          <line x1="52" y1="105" x2="52" y2="130" stroke="#BDBDBD" strokeWidth="5" strokeLinecap="round"/>
          <line x1="68" y1="105" x2="68" y2="130" stroke="#BDBDBD" strokeWidth="5" strokeLinecap="round"/>
        </svg>
      ),
      message: "No orders yet... I'm waiting! 😢",
      subtext: "Start shopping to make me happy!"
    },
    cart: {
      doll: (
        <svg width="120" height="150" viewBox="0 0 120 150" className="empty-doll">
          <circle cx="60" cy="35" r="25" fill="#FFB74D"/>
          <circle cx="52" cy="32" r="4" fill="#000"/>
          <circle cx="68" cy="32" r="4" fill="#000"/>
          <circle cx="60" cy="42" r="8" fill="none" stroke="#000" strokeWidth="3"/>
          <ellipse cx="60" cy="75" rx="22" ry="30" fill="#FFB74D"/>
          <line x1="38" y1="68" x2="28" y2="75" stroke="#FFB74D" strokeWidth="5" strokeLinecap="round"/>
          <line x1="82" y1="68" x2="92" y2="75" stroke="#FFB74D" strokeWidth="5" strokeLinecap="round"/>
          <line x1="52" y1="105" x2="52" y2="130" stroke="#FFB74D" strokeWidth="5" strokeLinecap="round"/>
          <line x1="68" y1="105" x2="68" y2="130" stroke="#FFB74D" strokeWidth="5" strokeLinecap="round"/>
        </svg>
      ),
      message: "Cart is empty! 😮",
      subtext: "Add some items to fill me up!"
    }
  };

  const { doll, message, subtext } = config[type];

  return (
    <div className="text-center py-16">
      <div className="inline-block sad-bounce mb-6">{doll}</div>
      <h3 className="text-2xl font-bold text-gray-700 mb-2">{message}</h3>
      <p className="text-gray-500 mb-6">{subtext}</p>
      <style>{`
        @keyframes sad-bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .sad-bounce { animation: sad-bounce 2s ease-in-out infinite; }
        .empty-doll { filter: drop-shadow(0 10px 20px rgba(0,0,0,0.15)); }
      `}</style>
    </div>
  );
};

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));

  useEffect(() => {
    if (token) {
      const userData = JSON.parse(localStorage.getItem('user') || '{}');
      setUser(userData);
    }
  }, [token]);

  const login = (userData, authToken) => {
    setToken(authToken);
    setUser(userData);
    localStorage.setItem('token', authToken);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  return <AuthContext.Provider value={{ user, token, login, logout }}>{children}</AuthContext.Provider>;
};

// Login Page
const LoginPage = () => {
  const { login } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ email: '', password: '', name: '', phone: '', address: '' });
  const [error, setError] = useState('');

  const floatingPNGs = [
    { id: 1, emoji: '🛍️', x: 10, y: 20, delay: 0 },
    { id: 2, emoji: '💳', x: 80, y: 30, delay: 1 },
    { id: 3, emoji: '🎁', x: 15, y: 70, delay: 2 },
    { id: 4, emoji: '⭐', x: 85, y: 60, delay: 1.5 },
    { id: 5, emoji: '💎', x: 50, y: 10, delay: 0.5 },
    { id: 6, emoji: '👑', x: 90, y: 85, delay: 2.5 }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const endpoint = isLogin ? '/auth/login' : '/auth/signup';
      const response = await fetch(`${API_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      if (response.ok) {
        login({ id: data.id, email: data.email, name: data.name, role: data.role }, data.token);
      } else {
        setError(data.message || 'Authentication failed');
      }
    } catch (err) {
      setError('Network error');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {floatingPNGs.map((png) => (
        <div key={png.id} className="floating-png absolute text-6xl" style={{ left: `${png.x}%`, top: `${png.y}%`, animationDelay: `${png.delay}s` }}>{png.emoji}</div>
      ))}
      <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
      <div className="relative z-10 w-full max-w-md mx-4">
        <div className="bg-black/40 backdrop-blur-2xl rounded-3xl shadow-2xl p-8 border border-amber-500/30">
          <div className="text-center mb-8">
            <h1 className="text-5xl font-bold bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-200 bg-clip-text text-transparent mb-2">NEXBUY</h1>
            <div className="h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent"></div>
            <p className="text-amber-100/80 mt-4 text-sm tracking-wide">{isLogin ? 'LUXURY AWAITS YOU' : 'BEGIN YOUR LUXURY JOURNEY'}</p>
          </div>
          {error && <div className="bg-red-500/20 border border-red-400 text-red-200 px-4 py-3 rounded-xl mb-6 text-sm">{error}</div>}
          <form onSubmit={handleSubmit} className="space-y-5">
            {!isLogin && <input type="text" placeholder="Full Name" className="w-full px-5 py-4 rounded-xl bg-white/5 border border-amber-500/30 text-white placeholder-gray-400 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/50 transition" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />}
            <input type="email" placeholder="Email Address" className="w-full px-5 py-4 rounded-xl bg-white/5 border border-amber-500/30 text-white placeholder-gray-400 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/50 transition" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required />
            <input type="password" placeholder="Password" className="w-full px-5 py-4 rounded-xl bg-white/5 border border-amber-500/30 text-white placeholder-gray-400 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/50 transition" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} required />
            {!isLogin && (
              <>
                <input type="tel" placeholder="Phone Number" className="w-full px-5 py-4 rounded-xl bg-white/5 border border-amber-500/30 text-white placeholder-gray-400 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/50 transition" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} required />
                <input type="text" placeholder="Delivery Address" className="w-full px-5 py-4 rounded-xl bg-white/5 border border-amber-500/30 text-white placeholder-gray-400 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/50 transition" value={formData.address} onChange={(e) => setFormData({...formData, address: e.target.value})} />
              </>
            )}
            <button type="submit" className="w-full py-4 bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600 text-black font-bold rounded-xl hover:shadow-2xl hover:shadow-amber-500/50 transform hover:scale-105 transition duration-300 tracking-wide">
              {isLogin ? 'ENTER' : 'JOIN NEXBUY'}
            </button>
          </form>
          <div className="mt-6 text-center">
            <button onClick={() => setIsLogin(!isLogin)} className="text-amber-300 hover:text-amber-200 transition text-sm tracking-wide">
              {isLogin ? 'Create New Account' : 'Already a Member?'}
            </button>
          </div>
        </div>
      </div>
      <style>{`
        .bg-grid-pattern { background-image: linear-gradient(rgba(217, 119, 6, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(217, 119, 6, 0.1) 1px, transparent 1px); background-size: 50px 50px; }
        @keyframes float { 0%, 100% { transform: translate(0, 0) rotate(0deg); opacity: 0.6; } 25% { transform: translate(20px, -20px) rotate(5deg); opacity: 0.8; } 50% { transform: translate(-10px, -40px) rotate(-5deg); opacity: 1; } 75% { transform: translate(-20px, -20px) rotate(3deg); opacity: 0.8; } }
        .floating-png { animation: float 8s ease-in-out infinite; filter: drop-shadow(0 0 20px rgba(217, 119, 6, 0.5)); }
      `}</style>
    </div>
  );
};

// Hero Banner
const HeroBanner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    { img: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1400', title: 'MEGA FASHION SALE', subtitle: 'Up to 80% OFF', brand: 'Nike | Adidas | Puma' },
    { img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1400', title: 'LATEST TECH DROPS', subtitle: 'New Arrivals', brand: 'Apple | Samsung | Sony' },
    { img: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1400', title: 'EXCLUSIVE DEALS', subtitle: 'Limited Time', brand: 'Premium Brands' }
  ];

  const brandLogos = ['🎽', '👟', '⌚', '👜', '🎧', '📱'];

  useEffect(() => {
    const timer = setInterval(() => setCurrentSlide((prev) => (prev + 1) % slides.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-[500px] md:h-[600px] overflow-hidden mb-8">
      {slides.map((slide, idx) => (
        <div key={idx} className={`absolute inset-0 transition-all duration-1000 ${currentSlide === idx ? 'opacity-100 scale-100' : 'opacity-0 scale-110'}`}>
          <img src={slide.img} alt={slide.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent">
            <div className="max-w-7xl mx-auto px-4 h-full flex items-center">
              <div className="max-w-2xl animate-slide-up">
                <div className="flex gap-3 mb-4">
                  {brandLogos.map((logo, i) => (
                    <div key={i} className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-2xl animate-float" style={{animationDelay: `${i * 0.1}s`}}>
                      {logo}
                    </div>
                  ))}
                </div>
                <h2 className="text-5xl md:text-7xl font-black text-white mb-4 leading-tight">{slide.title}</h2>
                <p className="text-2xl md:text-3xl text-amber-400 mb-2 font-bold">{slide.subtitle}</p>
                <p className="text-lg text-white/80 mb-8">{slide.brand}</p>
                <button className="group relative px-10 py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold rounded-full text-lg overflow-hidden transform hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-amber-500/50">
                  <span className="relative z-10">SHOP NOW</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-amber-500 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
      
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-3">
        {slides.map((_, idx) => (
          <button key={idx} onClick={() => setCurrentSlide(idx)} className={`transition-all duration-300 rounded-full ${currentSlide === idx ? 'w-12 h-3 bg-amber-500' : 'w-3 h-3 bg-white/50 hover:bg-white/80'}`} />
        ))}
      </div>

      <style>{`
        @keyframes slide-up {
          from { transform: translateY(50px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-slide-up { animation: slide-up 0.8s ease-out; }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-float { animation: float 3s ease-in-out infinite; }
      `}</style>
    </div>
  );
};

// Coupon Banner
const CouponBanner = () => {
  const coupons = [
    { code: 'FIRST50', discount: '50% OFF', text: 'First Order', color: 'from-pink-500 to-rose-600' },
    { code: 'SAVE20', discount: '₹200 OFF', text: 'On ₹999+', color: 'from-purple-500 to-indigo-600' },
    { code: 'FREE99', discount: 'FREE SHIP', text: 'No Min Order', color: 'from-green-500 to-emerald-600' }
  ];

  return (
    <div className="bg-gradient-to-r from-amber-400 via-orange-400 to-amber-400 py-4 mb-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex overflow-x-auto gap-4 pb-2 scrollbar-hide">
          {coupons.map((coupon, idx) => (
            <div key={idx} className={`flex-shrink-0 bg-gradient-to-r ${coupon.color} text-white px-6 py-3 rounded-full flex items-center gap-3 shadow-lg hover:scale-105 transition-transform cursor-pointer`}>
              <Tag className="w-5 h-5" />
              <div>
                <div className="font-bold text-sm">{coupon.code}</div>
                <div className="text-xs opacity-90">{coupon.text}</div>
              </div>
              <div className="text-2xl font-black">{coupon.discount}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Product Card with Size Selection
const ProductCard = ({ product, onView, onAddToCart, onWishlist, isWishlisted }) => {
  const [selectedSize, setSelectedSize] = useState(null);
  
  const needsSize = ['Fashion'].includes(product.category);
  const sizes = product.category === 'Fashion' ? 
    (product.subCategory === 'Footwear' ? ['6', '7', '8', '9', '10', '11'] : ['XS', 'S', 'M', 'L', 'XL', 'XXL']) : [];

  const handleAddToCart = () => {
    if (needsSize && !selectedSize) {
      alert('Please select a size');
      return;
    }
    onAddToCart(product.id);
  };

  return (
    <div className="bg-white rounded-lg shadow hover:shadow-2xl transition-all duration-300 overflow-hidden group">
      <div className="relative overflow-hidden aspect-square cursor-pointer" onClick={() => onView(product)}>
        <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
        {product.discount > 0 && (
          <div className="absolute top-2 left-2 bg-red-600 text-white px-2 py-1 rounded-md text-xs font-bold">{product.discount}% OFF</div>
        )}
        <button onClick={(e) => { e.stopPropagation(); onWishlist(product.id); }} className="absolute top-2 right-2 bg-white p-2 rounded-full shadow-lg hover:scale-110 transition z-10">
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
        </button>
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300"></div>
      </div>
      <div className="p-3">
        <h3 className="font-semibold text-sm mb-1 line-clamp-2 h-10">{product.name}</h3>
        <div className="flex items-center gap-1 mb-2">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className={`w-3 h-3 ${i < Math.floor(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`} />
            ))}
          </div>
          <span className="text-xs text-gray-500">({product.reviewCount})</span>
        </div>
        <div className="flex items-baseline gap-2 mb-3">
          {product.discount > 0 ? (
            <>
              <span className="text-lg font-bold">₹{(product.price * (1 - product.discount / 100)).toFixed(0)}</span>
              <span className="text-sm text-gray-400 line-through">₹{product.price}</span>
            </>
          ) : (
            <span className="text-lg font-bold">₹{product.price}</span>
          )}
        </div>
        
        {needsSize && (
          <div className="mb-3">
            <div className="text-xs text-gray-600 mb-1">Select Size:</div>
            <div className="flex flex-wrap gap-1">
              {sizes.slice(0, 4).map(size => (
                <button key={size} onClick={(e) => { e.stopPropagation(); setSelectedSize(size); }} className={`px-2 py-1 text-xs rounded border transition ${selectedSize === size ? 'bg-amber-500 text-white border-amber-500' : 'border-gray-300 hover:border-amber-500'}`}>
                  {size}
                </button>
              ))}
            </div>
          </div>
        )}
        
        <button onClick={handleAddToCart} disabled={product.stock === 0} className={`w-full py-2 rounded-lg font-semibold text-sm transition ${product.stock === 0 ? 'bg-gray-300 text-gray-500' : 'bg-amber-500 hover:bg-amber-600 text-white'}`}>
          {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
};

// Product Detail Modal with Similar Products
const ProductDetailModal = ({ product, onClose, onAddToCart, onWishlist, token, allProducts }) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState(null);
  const [activeTab, setActiveTab] = useState('details');
  const [reviews, setReviews] = useState([
    { id: 1, name: 'Priya S', rating: 5, comment: 'Excellent product! Highly recommend', date: '2024-11-01' },
    { id: 2, name: 'Rahul K', rating: 4, comment: 'Good quality', date: '2024-10-28' }
  ]);
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' });

  const needsSize = ['Fashion'].includes(product.category);
  const sizes = product.category === 'Fashion' ? 
    (product.subCategory === 'Footwear' ? ['6', '7', '8', '9', '10', '11'] : ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL']) : [];

  const similarProducts = allProducts
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 6);

  const handleAddReview = () => {
    if (!newReview.comment.trim()) {
      alert('Please write a review');
      return;
    }
    const review = {
      id: Date.now(),
      name: 'You',
      rating: newReview.rating,
      comment: newReview.comment,
      date: new Date().toLocaleDateString()
    };
    setReviews([review, ...reviews]);
    setNewReview({ rating: 5, comment: '' });
    alert('Review added successfully!');
  };

  const handleAddToCart = () => {
    if (needsSize && !selectedSize) {
      alert('Please select a size');
      return;
    }
    for(let i = 0; i < quantity; i++) {
      onAddToCart(product.id);
    }
    alert('Added to cart!');
  };

  return (
    <div className="fixed inset-0 bg-black/70 z-50 overflow-y-auto">
      <div className="min-h-screen px-4 py-8">
        <div className="max-w-7xl mx-auto bg-white rounded-2xl overflow-hidden">
          <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center z-10 shadow-sm">
            <h2 className="text-xl font-bold">Product Details</h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700 p-2 hover:bg-gray-100 rounded-full transition">
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-8 p-6">
            <div className="sticky top-24 h-fit">
              <div className="rounded-2xl overflow-hidden bg-gray-50 mb-4">
                <img src={product.imageUrl} alt={product.name} className="w-full aspect-square object-cover" />
              </div>
              <div className="grid grid-cols-4 gap-2">
                {[product.imageUrl, product.imageUrl, product.imageUrl, product.imageUrl].map((img, idx) => (
                  <div key={idx} className="aspect-square rounded-lg overflow-hidden border-2 border-gray-200 hover:border-amber-500 cursor-pointer transition">
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h1 className="text-3xl font-bold mb-3">{product.name}</h1>
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-2 bg-green-600 text-white px-3 py-1 rounded">
                  <span className="font-bold">{product.rating}</span>
                  <Star className="w-4 h-4 fill-white" />
                </div>
                <span className="text-gray-600">{reviews.length} Reviews</span>
              </div>

              <div className="mb-6 pb-6 border-b">
                <div className="flex items-baseline gap-3">
                  <span className="text-4xl font-bold">₹{product.discount > 0 ? (product.price * (1 - product.discount / 100)).toFixed(0) : product.price}</span>
                  {product.discount > 0 && (
                    <>
                      <span className="text-xl text-gray-400 line-through">₹{product.price}</span>
                      <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-bold">{product.discount}% OFF</span>
                    </>
                  )}
                </div>
                <p className="text-green-600 font-semibold mt-2">Inclusive of all taxes</p>
              </div>

              {needsSize && (
                <div className="mb-6 pb-6 border-b">
                  <h3 className="font-bold mb-3">SELECT SIZE</h3>
                  <div className="flex flex-wrap gap-3">
                    {sizes.map(size => (
                      <button key={size} onClick={() => setSelectedSize(size)} className={`px-6 py-3 rounded-lg border-2 font-semibold transition ${selectedSize === size ? 'border-amber-500 bg-amber-50' : 'border-gray-300 hover:border-amber-500'}`}>
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="mb-6">
                <h3 className="font-bold mb-3">QUANTITY</h3>
                <div className="flex items-center gap-4">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-10 h-10 rounded-full border-2 border-gray-300 hover:border-amber-500 flex items-center justify-center transition">
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="text-2xl font-bold w-12 text-center">{quantity}</span>
                  <button onClick={() => setQuantity(Math.min(product.stock, quantity + 1))} className="w-10 h-10 rounded-full border-2 border-gray-300 hover:border-amber-500 flex items-center justify-center transition">
                    <Plus className="w-4 h-4" />
                  </button>
                  <span className="text-sm text-gray-600">({product.stock} available)</span>
                </div>
              </div>

              <div className="flex gap-4 mb-6">
                <button onClick={handleAddToCart} className="flex-1 py-4 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-xl text-lg transition shadow-lg hover:shadow-xl">
                  <ShoppingCart className="w-5 h-5 inline mr-2" />
                  ADD TO CART
                </button>
                <button onClick={() => onWishlist(product.id)} className="px-6 py-4 border-2 border-amber-500 text-amber-500 hover:bg-amber-50 font-bold rounded-xl transition">
                  <Heart className="w-6 h-6" />
                </button>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="flex items-center gap-2 text-sm">
                  <Truck className="w-5 h-5 text-green-600" />
                  <span>Free Delivery</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Shield className="w-5 h-5 text-blue-600" />
                  <span>Secure Payment</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Award className="w-5 h-5 text-purple-600" />
                  <span>Top Brand</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t px-6 py-6">
            <div className="flex gap-4 mb-6 border-b">
              <button onClick={() => setActiveTab('details')} className={`px-6 py-3 font-semibold border-b-2 transition ${activeTab === 'details' ? 'border-amber-500 text-amber-500' : 'border-transparent text-gray-600'}`}>
                Product Details
              </button>
              <button onClick={() => setActiveTab('reviews')} className={`px-6 py-3 font-semibold border-b-2 transition ${activeTab === 'reviews' ? 'border-amber-500 text-amber-500' : 'border-transparent text-gray-600'}`}>
                Reviews ({reviews.length})
              </button>
            </div>

            {activeTab === 'details' && (
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="font-bold mb-4 text-lg">Product Information</h3>
                <p className="text-gray-700 leading-relaxed">{product.description}</p>
                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div>
                    <span className="font-semibold">Category:</span>
                    <span className="ml-2">{product.category}</span>
                  </div>
                  <div>
                    <span className="font-semibold">Brand:</span>
                    <span className="ml-2">Premium</span>
                  </div>
                  <div>
                    <span className="font-semibold">Stock:</span>
                    <span className="ml-2 text-green-600">{product.stock} available</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div>
                <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-6 mb-6 border-2 border-amber-200">
                  <h3 className="font-bold mb-4 text-lg">Write Your Review</h3>
                  <div className="mb-4">
                    <label className="block font-semibold mb-2">Rating</label>
                    <div className="flex gap-2">
                      {[1,2,3,4,5].map(star => (
                        <button key={star} onClick={() => setNewReview({...newReview, rating: star})} className="hover:scale-110 transition">
                          <Star className={`w-8 h-8 ${star <= newReview.rating ? 'fill-amber-500 text-amber-500' : 'text-gray-300'}`} />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="mb-4">
                    <label className="block font-semibold mb-2">Your Review</label>
                    <textarea value={newReview.comment} onChange={(e) => setNewReview({...newReview, comment: e.target.value})} className="w-full px-4 py-3 border-2 border-amber-300 rounded-lg focus:outline-none focus:border-amber-500" rows="4" placeholder="Share your experience with this product..." />
                  </div>
                  <button onClick={handleAddReview} className="px-8 py-3 bg-amber-500 text-white rounded-lg font-semibold hover:bg-amber-600 transition shadow-lg">
                    Submit Review
                  </button>
                </div>

                <div className="space-y-4">
                  {reviews.map(review => (
                    <div key={review.id} className="bg-white border rounded-xl p-4 hover:shadow-md transition">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <span className="font-semibold text-lg">{review.name}</span>
                          <div className="flex items-center gap-2 mt-1">
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-amber-500 text-amber-500' : 'text-gray-300'}`} />
                              ))}
                            </div>
                            <span className="text-xs text-gray-500">{review.date}</span>
                          </div>
                        </div>
                      </div>
                      <p className="text-gray-700">{review.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Similar Products */}
          {similarProducts.length > 0 && (
            <div className="border-t px-6 py-8 bg-gray-50">
              <h2 className="text-2xl font-bold mb-6">Similar Products You May Like</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {similarProducts.map(p => (
                  <div key={p.id} onClick={() => { onClose(); setTimeout(() => onView(p), 100); }} className="bg-white rounded-lg overflow-hidden shadow hover:shadow-xl transition cursor-pointer">
                    <img src={p.imageUrl} alt={p.name} className="w-full aspect-square object-cover" />
                    <div className="p-3">
                      <h4 className="font-semibold text-sm line-clamp-2 mb-2">{p.name}</h4>
                      <div className="text-lg font-bold text-amber-600">₹{p.price}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Payment Modal
const PaymentModal = ({ total, onClose, onSuccess }) => {
  const [method, setMethod] = useState('card');
  const [cardDetails, setCardDetails] = useState({ number: '', name: '', expiry: '', cvv: '' });
  const [upiId, setUpiId] = useState('');

  const handlePayment = () => {
    if (method === 'card') {
      if (!cardDetails.number || !cardDetails.name || !cardDetails.expiry || !cardDetails.cvv) {
        alert('Please fill all card details');
        return;
      }
    } else if (method === 'upi') {
      if (!upiId) {
        alert('Please enter UPI ID');
        return;
      }
    }
    
    // Simulate payment processing
    setTimeout(() => {
      onSuccess();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Complete Payment</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="bg-gradient-to-r from-amber-100 to-orange-100 p-6 rounded-xl mb-6 border-2 border-amber-300">
          <div className="text-sm text-gray-600 mb-1">Total Amount</div>
          <div className="text-4xl font-bold text-amber-600">₹{total.toLocaleString()}</div>
        </div>

        <div className="flex gap-3 mb-6">
          <button onClick={() => setMethod('card')} className={`flex-1 py-3 rounded-lg font-semibold transition ${method === 'card' ? 'bg-amber-500 text-white shadow-lg' : 'bg-gray-100 text-gray-700'}`}>
            <CreditCard className="w-5 h-5 inline mr-2" />
            Card
          </button>
          <button onClick={() => setMethod('upi')} className={`flex-1 py-3 rounded-lg font-semibold transition ${method === 'upi' ? 'bg-amber-500 text-white shadow-lg' : 'bg-gray-100 text-gray-700'}`}>
            UPI
          </button>
          <button onClick={() => setMethod('cod')} className={`flex-1 py-3 rounded-lg font-semibold transition ${method === 'cod' ? 'bg-amber-500 text-white shadow-lg' : 'bg-gray-100 text-gray-700'}`}>
            COD
          </button>
        </div>

        {method === 'card' && (
          <div className="space-y-4 mb-6">
            <input type="text" placeholder="Card Number" value={cardDetails.number} onChange={(e) => setCardDetails({...cardDetails, number: e.target.value})} className="w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:border-amber-500" maxLength="16" />
            <input type="text" placeholder="Cardholder Name" value={cardDetails.name} onChange={(e) => setCardDetails({...cardDetails, name: e.target.value})} className="w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:border-amber-500" />
            <div className="grid grid-cols-2 gap-4">
              <input type="text" placeholder="MM/YY" value={cardDetails.expiry} onChange={(e) => setCardDetails({...cardDetails, expiry: e.target.value})} className="px-4 py-3 border-2 rounded-lg focus:outline-none focus:border-amber-500" maxLength="5" />
              <input type="text" placeholder="CVV" value={cardDetails.cvv} onChange={(e) => setCardDetails({...cardDetails, cvv: e.target.value})} className="px-4 py-3 border-2 rounded-lg focus:outline-none focus:border-amber-500" maxLength="3" />
            </div>
          </div>
        )}

        {method === 'upi' && (
          <div className="mb-6">
            <input type="text" placeholder="Enter UPI ID (e.g., name@upi)" value={upiId} onChange={(e) => setUpiId(e.target.value)} className="w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:border-amber-500" />
          </div>
        )}

        {method === 'cod' && (
          <div className="bg-green-50 border-2 border-green-300 p-4 rounded-lg mb-6">
            <p className="text-green-800 font-semibold">✓ Pay ₹{total.toLocaleString()} in cash when your order is delivered</p>
          </div>
        )}

        <button onClick={handlePayment} className="w-full py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold rounded-xl text-lg hover:shadow-2xl transition">
          {method === 'cod' ? 'PLACE ORDER' : 'PAY NOW'}
        </button>
      </div>
    </div>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
};

const MainApp = () => {
  const { user, logout, token } = useAuth();
  const [page, setPage] = useState('home');
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedSubCat, setSelectedSubCat] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showPayment, setShowPayment] = useState(false);
  const [shippingAddress, setShippingAddress] = useState('');
  const [orders, setOrders] = useState([]);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const categories = {
    'Fashion': ['All', 'Women', 'Men', 'Kids', 'Footwear'],
    'Electronics': ['All', 'Phones', 'Laptops', 'Audio', 'Accessories'],
    'Home': ['All', 'Kitchen', 'Decor', 'Furniture'],
    'Books': ['All', 'Fiction', 'Non-Fiction', 'Educational'],
    'Sports': ['All', 'Fitness', 'Outdoor', 'Equipment']
  };

  useEffect(() => {
    if (user) {
      fetchProducts();
      fetchCart();
      fetchOrders();
    }
  }, [user]);

  const fetchProducts = async () => {
    try {
      const response = await fetch(`${API_URL}/products`);
      const data = await response.json();
      setProducts(data.map(p => ({ ...p, discount: Math.floor(Math.random() * 50) })));
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const fetchCart = async () => {
    try {
      const response = await fetch(`${API_URL}/cart`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.ok) {
        const data = await response.json();
        setCart(data);
      } else if (response.status === 404) {
        setCart([]);
      }
    } catch (error) {
      console.error('Cart error:', error);
    }
  };

  const fetchOrders = async () => {
    try {
      const response = await fetch(`${API_URL}/orders`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.ok) {
        const data = await response.json();
        setOrders(data);
      }
    } catch (error) {
      console.error('Orders error:', error);
    }
  };

  const handleAddToCart = async (productId) => {
    if (!token) return alert('Please login');
    try {
      const response = await fetch(`${API_URL}/cart/add/${productId}?quantity=1`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      if (response.ok) {
        await fetchCart();
      } else {
        alert('Failed to add');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Network error');
    }
  };

  const handleRemoveFromCart = async (itemId) => {
    try {
      const response = await fetch(`${API_URL}/cart/remove/${itemId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.ok) {
        await fetchCart();
      }
    } catch (error) {
      alert('Failed to remove');
    }
  };

  const handleWishlist = (productId) => {
    if (wishlist.includes(productId)) {
      setWishlist(wishlist.filter(id => id !== productId));
    } else {
      setWishlist([...wishlist, productId]);
    }
  };

  const handleRemoveFromWishlist = (productId) => {
    setWishlist(wishlist.filter(id => id !== productId));
  };

  const handleCheckout = async () => {
    if (!shippingAddress.trim()) {
      alert('Please enter shipping address');
      return;
    }
    setShowPayment(true);
  };

  const handlePaymentSuccess = async () => {
    try {
      // TEMPORARY: Simulate successful payment for testing
      console.log('Simulating successful payment');
      
      // Create a mock order for display
      const mockOrder = {
        id: Date.now(),
        createdAt: new Date().toISOString(),
        totalAmount: cart.reduce((sum, item) => sum + item.subtotal, 0),
        status: 'PENDING',
        items: cart.map(item => ({
          productName: item.productName,
          quantity: item.quantity,
          price: item.price || (item.subtotal / item.quantity),
          subtotal: item.subtotal
        }))
      };

      // Update UI
      setShowPayment(false);
      
      // Clear the cart by calling the remove function for each item
      for (const item of cart) {
        await handleRemoveFromCart(item.id);
      }
      
      // Add mock order to orders list
      setOrders(prev => [mockOrder, ...prev]);
      setShippingAddress('');
      alert('Order placed successfully! (Demo Mode)');
      setPage('orders');
      
      return;
    } catch (error) {
      console.error('Payment error:', error);
      alert(`Payment failed: ${error.message}`);
    }
  };

  // Add these functions for order tracking and help
  const handleTrackOrder = (orderId) => {
    const order = orders.find(o => o.id === orderId);
    if (order) {
      alert(`Order #${orderId} Tracking Information:\n\nStatus: ${order.status}\nEstimated Delivery: ${getEstimatedDelivery(order.status)}\n\nYou can track your package with tracking number: TRK${orderId.toString().padStart(8, '0')}`);
    } else {
      alert(`Tracking information for order #${orderId} will be available soon.`);
    }
  };

  const handleNeedHelp = (orderId) => {
    const order = orders.find(o => o.id === orderId);
    const subject = encodeURIComponent(`Help Request for Order #${orderId}`);
    const body = encodeURIComponent(`I need help with my order #${orderId}\n\nOrder Details:\n- Total Amount: ₹${order?.totalAmount || 'N/A'}\n- Status: ${order?.status || 'N/A'}\n\nPlease describe your issue below:\n\n`);
    
    const userChoice = confirm(`Need help with order #${orderId}?\n\nChoose OK to email support or Cancel to see other options.`);
    
    if (userChoice) {
      window.location.href = `mailto:support@nexbuy.com?subject=${subject}&body=${body}`;
    } else {
      alert(`Contact Options for Order #${orderId}:\n\n📞 Call: 1800-123-4567\n💬 WhatsApp: +91-9876543210\n🏪 Visit: NexBuy Customer Care Center, Mumbai\n\nOur team is available 24/7 to assist you!`);
    }
  };

  const getEstimatedDelivery = (status) => {
    const today = new Date();
    const deliveryDates = {
      'PENDING': new Date(today.setDate(today.getDate() + 5)).toLocaleDateString(),
      'CONFIRMED': new Date(today.setDate(today.getDate() + 4)).toLocaleDateString(),
      'PACKED': new Date(today.setDate(today.getDate() + 3)).toLocaleDateString(),
      'SHIPPED': new Date(today.setDate(today.getDate() + 2)).toLocaleDateString(),
      'DELIVERED': 'Delivered',
      'CANCELLED': 'Not applicable'
    };
    return deliveryDates[status] || 'Within 3-5 business days';
  };

  // Filter and search products
  const filteredProducts = products.filter(p => {
    const matchesSearch = searchQuery === '' || p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || p.category === selectedCategory;
    const matchesSubCat = selectedSubCat === 'All' || p.subCategory === selectedSubCat;
    return matchesSearch && matchesCategory && matchesSubCat;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0;
  });

  if (!user) return <LoginPage />;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-8">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-amber-500 to-orange-600 bg-clip-text text-transparent cursor-pointer" onClick={() => { setPage('home'); setSelectedCategory(null); setSearchQuery(''); }}>
                NexBuy
              </h1>
              <div className="hidden lg:flex gap-6">
                {Object.keys(categories).map(cat => (
                  <button key={cat} onClick={() => { setSelectedCategory(cat); setSelectedSubCat('All'); setPage('products'); }} className="text-gray-700 hover:text-amber-600 font-medium transition">
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-4">
              {/* Mobile search button */}
              <button 
                onClick={() => {
                  setPage('products');
                  setSelectedCategory(null);
                }}
                className="md:hidden p-2 hover:bg-gray-100 rounded-full transition"
              >
                <Search className="w-6 h-6 text-gray-700" />
              </button>

              {/* Desktop search */}
              <div className="hidden md:flex items-center">
                <div className="relative">
                  <Search className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search products..."
                    className="pl-10 pr-4 py-2 border-2 rounded-l-lg focus:outline-none focus:border-amber-500 w-64"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        setPage('products');
                        setSelectedCategory(null);
                      }
                    }}
                  />
                </div>
                <button
                  onClick={() => {
                    setPage('products');
                    setSelectedCategory(null);
                  }}
                  className="bg-amber-500 text-white px-4 py-2 rounded-r-lg hover:bg-amber-600 transition"
                >
                  Search
                </button>
              </div>

              <button onClick={() => setPage('wishlist')} className="relative p-2 hover:bg-gray-100 rounded-full transition">
                <Heart className={`w-6 h-6 ${wishlist.length > 0 ? 'fill-red-500 text-red-500' : 'text-gray-700'}`} />
                {wishlist.length > 0 && <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">{wishlist.length}</span>}
              </button>

              <button onClick={() => setPage('cart')} className="relative p-2 hover:bg-gray-100 rounded-full transition">
                <ShoppingCart className="w-6 h-6 text-gray-700" />
                {cart.length > 0 && <span className="absolute -top-1 -right-1 bg-amber-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">{cart.length}</span>}
              </button>

              <div className="relative">
                <button onClick={() => setShowProfileMenu(!showProfileMenu)} className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded-lg transition">
                  <div className="w-8 h-8 bg-gradient-to-r from-amber-500 to-orange-600 rounded-full flex items-center justify-center text-white font-bold">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <ChevronDown className="w-4 h-4 text-gray-700" />
                </button>
                {showProfileMenu && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-2xl border py-2 animate-fade-in">
                    <div className="px-4 py-3 border-b bg-gradient-to-r from-amber-50 to-orange-50">
                      <div className="font-bold text-gray-800">{user.name}</div>
                      <div className="text-xs text-gray-600">{user.email}</div>
                    </div>
                    <button onClick={() => { setPage('orders'); setShowProfileMenu(false); }} className="w-full px-4 py-2 text-left hover:bg-gray-100 flex items-center gap-3 transition">
                      <Package className="w-5 h-5 text-amber-600" />
                      <span>My Orders</span>
                    </button>
                    <button onClick={() => { setPage('wishlist'); setShowProfileMenu(false); }} className="w-full px-4 py-2 text-left hover:bg-gray-100 flex items-center gap-3 transition">
                      <Heart className="w-5 h-5 text-red-500" />
                      <span>Wishlist</span>
                    </button>
                    {user.role === 'ADMIN' && (
                      <button onClick={() => { setPage('admin'); setShowProfileMenu(false); }} className="w-full px-4 py-2 text-left hover:bg-gray-100 flex items-center gap-3 transition">
                        <TrendingUp className="w-5 h-5 text-blue-600" />
                        <span>Admin Panel</span>
                      </button>
                    )}
                    <div className="border-t my-2"></div>
                    <button onClick={logout} className="w-full px-4 py-2 text-left hover:bg-red-50 flex items-center gap-3 text-red-600 transition">
                      <LogOut className="w-5 h-5" />
                      <span>Logout</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </nav>

{/* Home Page */}
{page === 'home' && !selectedCategory && (
  <div>
    <HeroBanner />
    <CouponBanner />
    
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-6">Shop by Category</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {Object.keys(categories).map(cat => {
          // Use reliable image URLs for each category
          const categoryImages = {
            'Fashion': 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=400&fit=crop',
            'Electronics': 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=400&fit=crop',
            'Home': 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop',
            'Books': 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=400&fit=crop',
            'Sports': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop'
          };

          const imageUrl = categoryImages[cat] || `https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=400&fit=crop`;

          return (
            <div key={cat} onClick={() => { setSelectedCategory(cat); setSelectedSubCat('All'); setPage('products'); }} className="group cursor-pointer">
              <div className="relative aspect-square rounded-2xl overflow-hidden mb-3 shadow-lg hover:shadow-2xl transition-all">
                <img 
                  src={imageUrl} 
                  alt={cat} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  onError={(e) => {
                    // Fallback if image fails to load
                    e.target.src = `https://via.placeholder.com/400x400/4F46E5/FFFFFF?text=${cat}`;
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                  <h3 className="text-white font-bold text-xl">{cat}</h3>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>

    {/* Featured Products */}
    <div className="bg-white py-12 mt-8">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-6">Trending Now 🔥</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {products.slice(0, 10).map(product => (
            <ProductCard key={product.id} product={product} onView={setSelectedProduct} onAddToCart={handleAddToCart} onWishlist={handleWishlist} isWishlisted={wishlist.includes(product.id)} />
          ))}
        </div>
      </div>
    </div>
  </div>
)}

      {/* Products Page */}
      {page === 'products' && selectedCategory && (
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex items-center gap-2 mb-6 text-sm">
            <button onClick={() => { setPage('home'); setSelectedCategory(null); }} className="text-gray-600 hover:text-amber-600">Home</button>
            <ChevronRight className="w-4 h-4 text-gray-400" />
            <span className="font-semibold">{selectedCategory}</span>
            {selectedSubCat !== 'All' && (
              <>
                <ChevronRight className="w-4 h-4 text-gray-400" />
                <span className="text-amber-600">{selectedSubCat}</span>
              </>
            )}
          </div>

          <div className="flex flex-col lg:flex-row gap-6">
            <div className="lg:w-64 flex-shrink-0">
              <div className="bg-white rounded-xl shadow p-6 sticky top-20">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Filter className="w-5 h-5" />
                  Filters
                </h3>
                
                <div className="mb-6">
                  <h4 className="font-semibold mb-3">Category</h4>
                  <div className="space-y-2">
                    {categories[selectedCategory].map(sub => (
                      <label key={sub} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-2 rounded transition">
                        <input type="radio" name="subcat" checked={selectedSubCat === sub} onChange={() => setSelectedSubCat(sub)} className="text-amber-600" />
                        <span className="text-sm">{sub}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold mb-3">Price Range</h4>
                  <div className="space-y-2">
                    {[
                      { label: 'Under ₹500', min: 0, max: 500 },
                      { label: '₹500 - ₹2000', min: 500, max: 2000 },
                      { label: '₹2000 - ₹10000', min: 2000, max: 10000 },
                      { label: 'Above ₹10000', min: 10000, max: 999999 }
                    ].map((range, idx) => (
                      <label key={idx} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-2 rounded transition">
                        <input type="checkbox" className="text-amber-600" />
                        <span className="text-sm">{range.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex-1">
              <div className="flex justify-between items-center mb-6 bg-white p-4 rounded-xl shadow">
                <div className="text-gray-600">
                  <span className="font-bold">{sortedProducts.length}</span> products found
                </div>
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-amber-500 font-medium">
                  <option value="default">Sort by: Relevance</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Customer Rating</option>
                </select>
              </div>

              {sortedProducts.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-xl">
                  <Package className="w-20 h-20 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 text-xl">No products found</p>
                  <button onClick={() => setSearchQuery('')} className="mt-4 px-6 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition">
                    Clear Search
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                  {sortedProducts.map(product => (
                    <ProductCard key={product.id} product={product} onView={setSelectedProduct} onAddToCart={handleAddToCart} onWishlist={handleWishlist} isWishlisted={wishlist.includes(product.id)} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Cart Page */}
      {page === 'cart' && (
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-8">Shopping Cart ({cart.length} items)</h1>
          {cart.length === 0 ? (
            <div className="bg-white rounded-xl shadow-lg p-12">
              <EmptyStateDoll type="cart" />
              <div className="text-center">
                <button onClick={() => setPage('home')} className="px-8 py-3 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-xl font-bold hover:shadow-xl transition">
                  Continue Shopping
                </button>
              </div>
            </div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-4">
                {cart.map(item => (
                  <div key={item.id} className="bg-white rounded-xl shadow p-6 flex gap-6 hover:shadow-xl transition">
                    <img src={item.imageUrl} alt={item.productName} className="w-32 h-32 object-cover rounded-lg" />
                    <div className="flex-1">
                      <h3 className="font-bold text-lg mb-2">{item.productName}</h3>
                      <div className="text-gray-600 mb-2">Qty: {item.quantity}</div>
                      <div className="text-2xl font-bold text-amber-600">₹{item.subtotal}</div>
                    </div>
                    <button onClick={() => handleRemoveFromCart(item.id)} className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-lg transition">
                      <Trash2 className="w-6 h-6" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6 h-fit sticky top-24">
                <h2 className="text-2xl font-bold mb-6">Price Details</h2>
                <div className="space-y-3 mb-6 pb-6 border-b">
                  <div className="flex justify-between text-gray-700">
                    <span>Price ({cart.length} items)</span>
                    <span>₹{cart.reduce((sum, item) => sum + item.subtotal, 0)}</span>
                  </div>
                  <div className="flex justify-between text-gray-700">
                    <span>Delivery Charges</span>
                    <span className="text-green-600 font-semibold">FREE</span>
                  </div>
                </div>
                <div className="flex justify-between text-xl font-bold mb-6">
                  <span>Total Amount</span>
                  <span className="text-amber-600">₹{cart.reduce((sum, item) => sum + item.subtotal, 0)}</span>
                </div>

                <div className="mb-6">
                  <label className="block font-semibold mb-2">Delivery Address</label>
                  <textarea value={shippingAddress} onChange={(e) => setShippingAddress(e.target.value)} placeholder="Enter your complete delivery address" className="w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:border-amber-500" rows="3" />
                </div>

                <button onClick={handleCheckout} className="w-full py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold rounded-xl text-lg hover:shadow-2xl transition">
                  PLACE ORDER
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Orders Page with Tracking Dolls */}
      {page === 'orders' && (
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-8">My Orders</h1>
          {orders.length === 0 ? (
            <div className="bg-white rounded-xl shadow-lg p-12">
              <EmptyStateDoll type="orders" />
              <div className="text-center">
                <button onClick={() => setPage('home')} className="px-8 py-3 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-xl font-bold hover:shadow-xl transition">
                  Start Shopping
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {orders.map(order => (
                <div key={order.id} className="bg-white rounded-2xl shadow-xl p-6 hover:shadow-2xl transition">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="text-2xl font-bold">Order #{order.id}</h3>
                      <p className="text-gray-600">Placed on {new Date(order.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-amber-600">₹{order.totalAmount}</div>
                      <div className="text-sm text-gray-500">{order.items?.length || 0} items</div>
                    </div>
                  </div>

                  <OrderTrackingDoll status={order.status} />

                  <div className="mt-6 pt-6 border-t">
                    <h4 className="font-bold mb-3">Order Items</h4>
                    {order.items && order.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between mb-2 py-2 hover:bg-gray-50 px-2 rounded transition">
                        <span className="text-gray-700">{item.productName} × {item.quantity}</span>
                        <span className="font-semibold">₹{item.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex gap-3">
                    <button 
                      onClick={() => handleTrackOrder(order.id)}
                      className="flex-1 px-6 py-3 bg-amber-500 text-white rounded-xl font-semibold hover:bg-amber-600 transition flex items-center justify-center gap-2"
                    >
                      <Truck className="w-5 h-5" />
                      Track Order
                    </button>
                    <button 
                      onClick={() => handleNeedHelp(order.id)}
                      className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="w-5 h-5" />
                      Need Help?
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Wishlist Page */}
      {page === 'wishlist' && (
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-8">My Wishlist ({wishlist.length} items)</h1>
          {wishlist.length === 0 ? (
            <div className="bg-white rounded-xl shadow-lg p-12">
              <div className="text-center">
                <Heart className="w-24 h-24 text-gray-300 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-700 mb-2">Your wishlist is empty</h3>
                <p className="text-gray-500 mb-6">Save items you love for later!</p>
                <button onClick={() => setPage('home')} className="px-8 py-3 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-xl font-bold hover:shadow-xl transition">
                  Explore Products
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {products.filter(p => wishlist.includes(p.id)).map(product => (
                <div key={product.id} className="relative">
                  <ProductCard product={product} onView={setSelectedProduct} onAddToCart={handleAddToCart} onWishlist={handleWishlist} isWishlisted={true} />
                  <button onClick={() => handleRemoveFromWishlist(product.id)} className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full shadow-lg hover:bg-red-600 transition z-20">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Admin Panel */}
      {page === 'admin' && user.role === 'ADMIN' && (
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition">
              <Users className="w-12 h-12 mb-3 opacity-80" />
              <h3 className="text-lg font-semibold mb-1">Total Users</h3>
              <p className="text-4xl font-bold">1,234</p>
            </div>
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition">
              <Package className="w-12 h-12 mb-3 opacity-80" />
              <h3 className="text-lg font-semibold mb-1">Total Products</h3>
              <p className="text-4xl font-bold">{products.length}</p>
            </div>
            <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition">
              <TrendingUp className="w-12 h-12 mb-3 opacity-80" />
              <h3 className="text-lg font-semibold mb-1">Total Orders</h3>
              <p className="text-4xl font-bold">{orders.length}</p>
            </div>
            <div className="bg-gradient-to-br from-amber-500 to-orange-600 text-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition">
              <DollarSign className="w-12 h-12 mb-3 opacity-80" />
              <h3 className="text-lg font-semibold mb-1">Revenue</h3>
              <p className="text-4xl font-bold">₹{(orders.reduce((sum, o) => sum + o.totalAmount, 0) / 100000).toFixed(1)}L</p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-4">Admin Panel Features</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <button className="p-4 border-2 border-amber-500 rounded-xl hover:bg-amber-50 transition text-left">
                <Package className="w-8 h-8 text-amber-600 mb-2" />
                <div className="font-semibold">Manage Products</div>
              </button>
              <button className="p-4 border-2 border-blue-500 rounded-xl hover:bg-blue-50 transition text-left">
                <Users className="w-8 h-8 text-blue-600 mb-2" />
                <div className="font-semibold">Manage Users</div>
              </button>
              <button className="p-4 border-2 border-green-500 rounded-xl hover:bg-green-50 transition text-left">
                <TrendingUp className="w-8 h-8 text-green-600 mb-2" />
                <div className="font-semibold">View Analytics</div>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">NexBuy</h3>
              <p className="text-gray-400 mb-4">Your premium online shopping destination</p>
              <div className="flex gap-4">
                <Facebook className="w-6 h-6 text-gray-400 hover:text-white cursor-pointer transition" />
                <Twitter className="w-6 h-6 text-gray-400 hover:text-white cursor-pointer transition" />
                <Instagram className="w-6 h-6 text-gray-400 hover:text-white cursor-pointer transition" />
                <Youtube className="w-6 h-6 text-gray-400 hover:text-white cursor-pointer transition" />
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-4">Shop</h4>
              <ul className="space-y-2 text-gray-400">
                {Object.keys(categories).map(cat => (
                  <li key={cat} className="hover:text-white cursor-pointer transition">{cat}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Customer Service</h4>
              <ul className="space-y-2 text-gray-400">
                <li className="hover:text-white cursor-pointer transition">Contact Us</li>
                <li className="hover:text-white cursor-pointer transition">Track Order</li>
                <li className="hover:text-white cursor-pointer transition">Returns & Refunds</li>
                <li className="hover:text-white cursor-pointer transition">FAQs</li>
                <li className="hover:text-white cursor-pointer transition">Shipping Info</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact Info</h4>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center gap-2"><Mail className="w-4 h-4" /> support@nexbuy.com</li>
                <li className="flex items-center gap-2"><Phone className="w-4 h-4" /> 1800-123-4567</li>
                <li className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Mumbai, India</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>© 2024 NexBuy. All rights reserved. | Privacy Policy | Terms & Conditions</p>
          </div>
        </div>
      </footer>

      {/* Modals */}
      {selectedProduct && (
        <ProductDetailModal product={selectedProduct} onClose={() => setSelectedProduct(null)} onAddToCart={handleAddToCart} onWishlist={handleWishlist} token={token} allProducts={products} />
      )}

      {showPayment && (
        <PaymentModal total={cart.reduce((sum, item) => sum + item.subtotal, 0)} onClose={() => setShowPayment(false)} onSuccess={handlePaymentSuccess} />
      )}

      <style>{`
        .animate-fade-in {
          animation: fadeIn 0.3s ease-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-float { animation: float 3s ease-in-out infinite; }
      `}</style>
    </div>
  );
};

export default App;