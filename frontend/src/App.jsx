import React, { useState, useEffect, createContext, useContext } from 'react';
import { ShoppingCart, User, Search, Heart, X, Package, TrendingUp, Users, DollarSign, LogOut, Plus, Minus, Star, ChevronRight, Trash2, MessageCircle, Send, CreditCard } from 'lucide-react';

const AuthContext = createContext();
const useAuth = () => useContext(AuthContext);
const API_URL = 'http://localhost:8080/api';

// Animated Doll Component
const OrderDoll = ({ orderStatus, gender = 'female' }) => {
  const dollConfig = {
    'PENDING': { expression: '😊', action: 'wave', message: 'Processing your order...' },
    'CONFIRMED': { expression: '🤗', action: 'jump', message: 'Order confirmed!' },
    'PACKED': { expression: '😓', action: 'work', message: 'Packing with care...' },
    'SHIPPED': { expression: '🎉', action: 'dance', message: 'On the way to you!' },
    'DELIVERED': { expression: '🥳', action: 'celebrate', message: 'Delivered! Enjoy!' },
    'CANCELLED': { expression: '😔', action: 'sad', message: 'Order cancelled' },
    'RETURNED': { expression: '😌', action: 'calm', message: 'Return processed' }
  };

  const config = dollConfig[orderStatus] || dollConfig['PENDING'];
  const dollColor = gender === 'female' ? '#FF6B9D' : '#4A90E2';

  return (
    <div className="flex items-center gap-3 bg-gradient-to-r from-amber-50 to-rose-50 p-4 rounded-2xl border-2 border-amber-200">
      <div className={`doll-container ${config.action}`}>
        <svg width="60" height="80" viewBox="0 0 60 80" className="doll-svg">
          <circle cx="30" cy="20" r="15" fill={dollColor} opacity="0.9"/>
          <circle cx="25" cy="18" r="2" fill="#000"/>
          <circle cx="35" cy="18" r="2" fill="#000"/>
          <ellipse cx="30" cy="45" rx="12" ry="18" fill={dollColor} opacity="0.8"/>
          <line x1="20" y1="40" x2="10" y2="50" stroke={dollColor} strokeWidth="3" strokeLinecap="round" className="arm-left"/>
          <line x1="40" y1="40" x2="50" y2="50" stroke={dollColor} strokeWidth="3" strokeLinecap="round" className="arm-right"/>
          <line x1="25" y1="63" x2="25" y2="75" stroke={dollColor} strokeWidth="3" strokeLinecap="round"/>
          <line x1="35" y1="63" x2="35" y2="75" stroke={dollColor} strokeWidth="3" strokeLinecap="round"/>
        </svg>
      </div>
      <div>
        <div className="text-3xl mb-1">{config.expression}</div>
        <div className="text-sm font-semibold text-gray-700">{config.message}</div>
      </div>
      
      <style>{`
        .doll-container { position: relative; }
        .wave .arm-right { animation: wave 0.8s ease-in-out infinite; }
        .jump { animation: jump 0.6s ease-in-out infinite; }
        .work { animation: tilt 1s ease-in-out infinite; }
        .dance { animation: dance 0.5s ease-in-out infinite; }
        .celebrate { animation: celebrate 0.7s ease-in-out infinite; }
        .sad { animation: sad 2s ease-in-out infinite; }
        .calm { opacity: 0.9; }
        
        @keyframes wave { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(-20deg); } }
        @keyframes jump { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
        @keyframes tilt { 0%, 100% { transform: rotate(-5deg); } 50% { transform: rotate(5deg); } }
        @keyframes dance { 0%, 100% { transform: translateX(0) rotate(0deg); } 25% { transform: translateX(-5px) rotate(-5deg); } 75% { transform: translateX(5px) rotate(5deg); } }
        @keyframes celebrate { 0%, 100% { transform: scale(1) rotate(0deg); } 50% { transform: scale(1.1) rotate(10deg); } }
        @keyframes sad { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(3px); } }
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

// Premium Login Page (ORIGINAL DESIGN)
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

  const handleSubmit = async () => {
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
        <div key={png.id} className="floating-png absolute text-6xl" style={{ left: `${png.x}%`, top: `${png.y}%`, animationDelay: `${png.delay}s` }}>
          {png.emoji}
        </div>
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
          <div className="space-y-5">
            {!isLogin && <input type="text" placeholder="Full Name" className="w-full px-5 py-4 rounded-xl bg-white/5 border border-amber-500/30 text-white placeholder-gray-400 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/50 transition" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />}
            <input type="email" placeholder="Email Address" className="w-full px-5 py-4 rounded-xl bg-white/5 border border-amber-500/30 text-white placeholder-gray-400 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/50 transition" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
            <input type="password" placeholder="Password" className="w-full px-5 py-4 rounded-xl bg-white/5 border border-amber-500/30 text-white placeholder-gray-400 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/50 transition" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} />
            {!isLogin && (
              <>
                <input type="tel" placeholder="Phone Number" className="w-full px-5 py-4 rounded-xl bg-white/5 border border-amber-500/30 text-white placeholder-gray-400 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/50 transition" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} />
                <input type="text" placeholder="Delivery Address" className="w-full px-5 py-4 rounded-xl bg-white/5 border border-amber-500/30 text-white placeholder-gray-400 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/50 transition" value={formData.address} onChange={(e) => setFormData({...formData, address: e.target.value})} />
              </>
            )}
            <button onClick={handleSubmit} className="w-full py-4 bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600 text-black font-bold rounded-xl hover:shadow-2xl hover:shadow-amber-500/50 transform hover:scale-105 transition duration-300 tracking-wide">
              {isLogin ? 'ENTER' : 'JOIN NEXBUY'}
            </button>
          </div>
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

const CategoryCard = ({ category, onClick }) => {
  const categoryImages = {
    'Fashion': 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=600',
    'Electronics': 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600',
    'Home': 'https://images.unsplash.com/photo-1556912173-46c336c7fd55?w=600',
    'Books': 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=600',
    'Sports': 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600'
  };

  return (
    <div onClick={onClick} className="group relative overflow-hidden rounded-3xl cursor-pointer transform hover:scale-105 transition-all duration-300 h-80">
      <img src={categoryImages[category]} alt={category} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-end p-8">
        <div>
          <h3 className="text-4xl font-bold text-white mb-2">{category}</h3>
          <p className="text-amber-300 flex items-center gap-2">Explore Now <ChevronRight className="w-5 h-5" /></p>
        </div>
      </div>
    </div>
  );
};

const ProductCard = ({ product, onAddToCart, onView, onAddToWishlist, isInWishlist }) => {
  const [currentImage, setCurrentImage] = useState(0);
  const images = product.images || [product.imageUrl];

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group">
      <div className="relative h-72 bg-gray-50 overflow-hidden cursor-pointer" onClick={() => onView(product)}>
        <img src={images[currentImage] || 'https://via.placeholder.com/400'} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
        <button onClick={(e) => { e.stopPropagation(); onAddToWishlist(product.id); }} className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-lg hover:bg-red-50 transition z-10">
          <Heart className={`w-5 h-5 ${isInWishlist ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
        </button>
        {images.length > 1 && (
          <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-1">
            {images.map((_, idx) => (
              <button key={idx} onClick={(e) => { e.stopPropagation(); setCurrentImage(idx); }} className={`w-2 h-2 rounded-full transition ${currentImage === idx ? 'bg-amber-500 w-6' : 'bg-white/60'}`} />
            ))}
          </div>
        )}
        {product.discount && product.discount > 0 && (
          <div className="absolute top-3 left-3 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">{product.discount}% OFF</div>
        )}
      </div>

      <div className="p-5">
        <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-1">{product.name}</h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
        
        <div className="flex items-center gap-2 mb-3">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`} />
            ))}
          </div>
          <span className="text-sm text-gray-600">({product.reviewCount})</span>
        </div>

        <div className="flex items-baseline gap-2 mb-4">
          {product.discount && product.discount > 0 ? (
            <>
              <span className="text-2xl font-bold text-amber-600">₹{(product.price * (1 - product.discount / 100)).toFixed(0)}</span>
              <span className="text-lg text-gray-400 line-through">₹{product.price}</span>
            </>
          ) : (
            <span className="text-2xl font-bold text-amber-600">₹{product.price}</span>
          )}
        </div>

        <div className="flex gap-2">
          <button onClick={() => onView(product)} className="flex-1 py-2 border-2 border-amber-600 text-amber-600 rounded-xl font-semibold hover:bg-amber-50 transition">View</button>
          <button onClick={(e) => { e.stopPropagation(); onAddToCart(product.id); }} disabled={product.stock === 0} className={`flex-1 py-2 rounded-xl font-semibold transition ${product.stock === 0 ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'bg-gradient-to-r from-amber-600 to-yellow-500 text-white hover:shadow-lg'}`}>
            {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
};

// Product Detail Modal with Write Review
const ProductDetailModal = ({ product, onClose, onAddToCart }) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [activeTab, setActiveTab] = useState('details');
  const [reviews, setReviews] = useState([
    { id: 1, name: 'Priya S', rating: 5, comment: 'Excellent product! Highly recommend', date: '2024-10-20' },
    { id: 2, name: 'Rahul K', rating: 4, comment: 'Good quality, fast delivery', date: '2024-10-18' }
  ]);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' });
  const images = [product.imageUrl, product.imageUrl];

  const handleSubmitReview = () => {
    if (!newReview.comment.trim()) {
      alert('Please write a comment');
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
    setShowReviewForm(false);
    alert('Review submitted successfully!');
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center z-10">
          <h2 className="text-2xl font-bold">Product Details</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700"><X className="w-6 h-6" /></button>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 p-6">
          <div>
            <div className="mb-4 rounded-2xl overflow-hidden bg-gray-50 h-96">
              <img src={images[selectedImage]} alt={product.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex gap-3">
              {images.map((img, idx) => (
                <button key={idx} onClick={() => setSelectedImage(idx)} className={`flex-1 rounded-xl overflow-hidden border-2 transition ${selectedImage === idx ? 'border-amber-500' : 'border-gray-200'}`}>
                  <img src={img} alt="" className="w-full h-20 object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-3">{product.name}</h1>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`} />
                ))}
              </div>
              <span className="text-gray-600">({reviews.length} reviews)</span>
            </div>

            <div className="mb-6">
              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-bold text-amber-600">₹{product.discount > 0 ? (product.price * (1 - product.discount / 100)).toFixed(0) : product.price}</span>
                {product.discount > 0 && (
                  <>
                    <span className="text-2xl text-gray-400 line-through">₹{product.price}</span>
                    <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-bold">{product.discount}% OFF</span>
                  </>
                )}
              </div>
            </div>

            <p className="text-gray-700 mb-6 leading-relaxed">{product.description}</p>

            <div className="mb-6">
              <label className="block text-sm font-semibold mb-2">Quantity</label>
              <div className="flex items-center gap-3">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-2 border-2 border-amber-600 rounded-lg hover:bg-amber-50"><Minus className="w-4 h-4 text-amber-600" /></button>
                <span className="text-xl font-bold w-12 text-center">{quantity}</span>
                <button onClick={() => setQuantity(Math.min(product.stock, quantity + 1))} className="p-2 border-2 border-amber-600 rounded-lg hover:bg-amber-50"><Plus className="w-4 h-4 text-amber-600" /></button>
                <span className="text-sm text-gray-600">({product.stock} available)</span>
              </div>
            </div>

            <div className="flex gap-4 mb-6">
              <button onClick={() => { for(let i = 0; i < quantity; i++) onAddToCart(product.id); onClose(); }} className="flex-1 py-4 bg-gradient-to-r from-amber-600 to-yellow-500 text-white font-bold rounded-xl hover:shadow-2xl transition">Add to Cart</button>
              <button className="px-6 py-4 border-2 border-amber-600 text-amber-600 font-bold rounded-xl hover:bg-amber-50 transition"><Heart className="w-6 h-6" /></button>
            </div>

            <div className="border-t pt-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div><span className="text-gray-600">Category:</span><span className="ml-2 font-semibold">{product.category}</span></div>
                <div><span className="text-gray-600">Sub-Category:</span><span className="ml-2 font-semibold">{product.subCategory || 'General'}</span></div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t px-6 py-4">
          <div className="flex gap-4 mb-4">
            <button onClick={() => setActiveTab('details')} className={`px-6 py-2 rounded-lg font-semibold transition ${activeTab === 'details' ? 'bg-amber-600 text-white' : 'bg-gray-100 text-gray-700'}`}>Details</button>
            <button onClick={() => setActiveTab('reviews')} className={`px-6 py-2 rounded-lg font-semibold transition ${activeTab === 'reviews' ? 'bg-amber-600 text-white' : 'bg-gray-100 text-gray-700'}`}>Reviews ({reviews.length})</button>
          </div>

          {activeTab === 'details' && (
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="font-bold mb-4">Product Details</h3>
              <p className="text-gray-700">{product.description}</p>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-lg">Customer Reviews</h3>
                <button onClick={() => setShowReviewForm(!showReviewForm)} className="px-6 py-2 bg-gradient-to-r from-amber-600 to-yellow-500 text-white font-semibold rounded-xl hover:shadow-lg transition">
                  Write Review
                </button>
              </div>

              {showReviewForm && (
                <div className="bg-gray-50 rounded-xl p-6 mb-6">
                  <h4 className="font-semibold mb-4">Write Your Review</h4>
                  <div className="mb-4">
                    <label className="block text-sm font-medium mb-2">Rating</label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map(star => (
                        <button key={star} onClick={() => setNewReview({...newReview, rating: star})} className="focus:outline-none">
                          <Star className={`w-8 h-8 ${star <= newReview.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`} />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="mb-4">
                    <label className="block text-sm font-medium mb-2">Your Review</label>
                    <textarea value={newReview.comment} onChange={(e) => setNewReview({...newReview, comment: e.target.value})} className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:outline-none focus:border-amber-500 min-h-32" placeholder="Share your experience with this product..." />
                  </div>
                  <div className="flex gap-3">
                    <button onClick={handleSubmitReview} className="px-6 py-2 bg-gradient-to-r from-amber-600 to-yellow-500 text-white rounded-xl font-semibold hover:shadow-lg transition">
                      Submit Review
                    </button>
                    <button onClick={() => setShowReviewForm(false)} className="px-6 py-2 bg-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-300 transition">
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              <div className="space-y-4">
                {reviews.map(review => (
                  <div key={review.id} className="bg-gray-50 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold">{review.name}</span>
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`} />
                        ))}
                      </div>
                    </div>
                    <p className="text-gray-700 mb-1">{review.comment}</p>
                    <span className="text-xs text-gray-500">{review.date}</span>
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
  const [paymentMethod, setPaymentMethod] = useState('card');

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl p-8 max-w-md w-full">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Payment</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700"><X className="w-6 h-6" /></button>
        </div>

        <div className="mb-6">
          <div className="bg-gradient-to-r from-amber-100 to-yellow-100 p-4 rounded-xl">
            <div className="text-sm text-gray-600">Total Amount</div>
            <div className="text-3xl font-bold text-amber-600">₹{total.toLocaleString()}</div>
          </div>
        </div>

        <div className="space-y-4 mb-6">
          <div className="flex gap-3">
            <button onClick={() => setPaymentMethod('card')} className={`flex-1 py-3 rounded-xl font-semibold transition ${paymentMethod === 'card' ? 'bg-amber-600 text-white' : 'bg-gray-100 text-gray-700'}`}>Card</button>
            <button onClick={() => setPaymentMethod('upi')} className={`flex-1 py-3 rounded-xl font-semibold transition ${paymentMethod === 'upi' ? 'bg-amber-600 text-white' : 'bg-gray-100 text-gray-700'}`}>UPI</button>
            <button onClick={() => setPaymentMethod('cod')} className={`flex-1 py-3 rounded-xl font-semibold transition ${paymentMethod === 'cod' ? 'bg-amber-600 text-white' : 'bg-gray-100 text-gray-700'}`}>COD</button>
          </div>

          {paymentMethod === 'card' && (
            <div className="space-y-3">
              <input type="text" placeholder="Card Number" className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:outline-none focus:border-amber-500" />
              <input type="text" placeholder="Cardholder Name" className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:outline-none focus:border-amber-500" />
              <div className="grid grid-cols-2 gap-3">
                <input type="text" placeholder="MM/YY" className="px-4 py-3 rounded-xl border-2 border-gray-200 focus:outline-none focus:border-amber-500" />
                <input type="text" placeholder="CVV" className="px-4 py-3 rounded-xl border-2 border-gray-200 focus:outline-none focus:border-amber-500" />
              </div>
            </div>
          )}

          {paymentMethod === 'upi' && (
            <input type="text" placeholder="Enter UPI ID" className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:outline-none focus:border-amber-500" />
          )}

          {paymentMethod === 'cod' && (
            <div className="bg-green-50 border border-green-200 p-4 rounded-xl">
              <p className="text-green-800 text-sm">Pay ₹{total.toLocaleString()} when your order is delivered</p>
            </div>
          )}
        </div>

        <button onClick={onSuccess} className="w-full py-4 bg-gradient-to-r from-amber-600 to-yellow-500 text-white font-bold rounded-xl hover:shadow-2xl transition">Complete Payment</button>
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
  const [currentPage, setCurrentPage] = useState('home');
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedSubCategory, setSelectedSubCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showPayment, setShowPayment] = useState(false);
  const [shippingAddress, setShippingAddress] = useState('');
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(200000);
  const [showFilters, setShowFilters] = useState(false);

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
    }
  }, [user]);

  const fetchProducts = async () => {
    try {
      const response = await fetch(`${API_URL}/products`);
      const data = await response.json();
      const enhancedProducts = data.map(p => ({
        ...p,
        images: [p.imageUrl, p.imageUrl],
        discount: Math.floor(Math.random() * 40),
        reviews: []
      }));
      setProducts(enhancedProducts);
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
      }
    } catch (error) {
      console.error('Cart error:', error);
    }
  };

  const handleAddToCart = async (productId) => {
    if (!token) {
      alert('Please login first');
      return;
    }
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
        alert('Added to cart!');
      } else {
        alert('Failed to add. Try again.');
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

  const handleAddToWishlist = (productId) => {
    if (wishlist.includes(productId)) {
      setWishlist(wishlist.filter(id => id !== productId));
    } else {
      setWishlist([...wishlist, productId]);
    }
  };

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || p.category === selectedCategory;
    const matchesSubCategory = selectedSubCategory === 'All' || p.subCategory === selectedSubCategory;
    const matchesPrice = p.price >= minPrice && p.price <= maxPrice;
    return matchesSearch && matchesCategory && matchesSubCategory && matchesPrice;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0;
  });

  if (!user) return <LoginPage />;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-amber-50">
      <nav className="bg-gradient-to-r from-slate-900 via-amber-900 to-slate-900 text-white shadow-2xl sticky top-0 z-50 border-b border-amber-500/30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-amber-200 to-yellow-400 bg-clip-text text-transparent cursor-pointer tracking-wide" onClick={() => { setCurrentPage('home'); setSelectedCategory(null); }}>NEXBUY</h1>

            <div className="flex items-center gap-6">
              <button onClick={() => { setCurrentPage('home'); setSelectedCategory(null); }} className="hover:text-amber-300 transition font-medium tracking-wide">HOME</button>
              <button onClick={() => setCurrentPage('orders')} className="hover:text-amber-300 transition font-medium tracking-wide">ORDERS</button>
              <button onClick={() => setCurrentPage('wishlist')} className="relative hover:text-amber-300 transition">
                <Heart className={`w-6 h-6 ${wishlist.length > 0 ? 'fill-red-500 text-red-500' : ''}`} />
                {wishlist.length > 0 && <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">{wishlist.length}</span>}
              </button>
              {user.role === 'ADMIN' && <button onClick={() => setCurrentPage('admin')} className="hover:text-amber-300 transition font-medium tracking-wide">ADMIN</button>}
              <button onClick={() => setCurrentPage('cart')} className="relative hover:text-amber-300 transition">
                <ShoppingCart className="w-6 h-6" />
                {cart.length > 0 && <span className="absolute -top-2 -right-2 bg-amber-500 text-black text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">{cart.length}</span>}
              </button>
              <div className="flex items-center gap-2">
                <User className="w-5 h-5" />
                <span className="font-medium">{user.name}</span>
              </div>
              <button onClick={logout} className="hover:text-amber-300 transition"><LogOut className="w-6 h-6" /></button>
            </div>
          </div>
        </div>
      </nav>

      {currentPage === 'home' && !selectedCategory && (
        <div>
          <div className="relative h-96 overflow-hidden">
            <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200" alt="Luxury Shopping" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30 flex items-center">
              <div className="max-w-7xl mx-auto px-4 w-full">
                <div className="max-w-2xl">
                  <h2 className="text-5xl font-bold text-white mb-4 tracking-wide">EXCLUSIVE LUXURY COLLECTION</h2>
                  <p className="text-xl text-amber-200 mb-6">Up to 50% OFF on Premium Brands</p>
                </div>
              </div>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-4 py-12">
            <h2 className="text-4xl font-bold text-center mb-12">Shop by Category</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {Object.keys(categories).map(cat => (
                <CategoryCard key={cat} category={cat} onClick={() => { setSelectedCategory(cat); setCurrentPage('products'); }} />
              ))}
            </div>
          </div>
        </div>
      )}

      {currentPage === 'products' && selectedCategory && (
        <div className="max-w-7xl mx-auto px-4 py-8">
          <button onClick={() => { setSelectedCategory(null); setCurrentPage('home'); }} className="mb-6 flex items-center gap-2 text-amber-600 hover:text-amber-700 font-semibold text-lg">← Back to Categories</button>
          <h1 className="text-4xl font-bold mb-8">{selectedCategory}</h1>

          <div className="flex gap-6">
            <div className="w-64 flex-shrink-0">
              <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-20">
                <h3 className="font-bold text-lg mb-6">Filters</h3>
                
                <div className="mb-6">
                  <h4 className="font-semibold mb-3 text-gray-700">PRICE RANGE</h4>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="price" onChange={() => { setMinPrice(0); setMaxPrice(500); }} className="text-amber-600" />
                      <span className="text-sm">Under ₹500</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="price" onChange={() => { setMinPrice(500); setMaxPrice(2000); }} className="text-amber-600" />
                      <span className="text-sm">₹500 - ₹2000</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="price" onChange={() => { setMinPrice(2000); setMaxPrice(10000); }} className="text-amber-600" />
                      <span className="text-sm">₹2000 - ₹10000</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="price" onChange={() => { setMinPrice(10000); setMaxPrice(200000); }} className="text-amber-600" />
                      <span className="text-sm">Above ₹10000</span>
                    </label>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold mb-3 text-gray-700">RATING</h4>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="text-amber-600" />
                      <span className="text-sm flex items-center">4 <Star className="w-3 h-3 fill-amber-400 text-amber-400 mx-0.5" /> & above</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="text-amber-600" />
                      <span className="text-sm flex items-center">3 <Star className="w-3 h-3 fill-amber-400 text-amber-400 mx-0.5" /> & above</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex-1">
              <div className="sticky top-16 bg-white/95 backdrop-blur-lg z-40 -mx-4 px-4 py-4 mb-8 shadow-lg rounded-b-2xl">
                <div className="space-y-4">
                  <div className="relative">
                    <Search className="absolute left-4 top-3.5 text-gray-400" />
                    <input type="text" placeholder="Search products..." className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-amber-200 focus:outline-none focus:border-amber-500 transition" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                  </div>

                  <div className="flex items-center gap-3 flex-wrap">
                    <div className="flex gap-2 flex-wrap flex-1">
                      {categories[selectedCategory].map(sub => (
                        <button key={sub} onClick={() => setSelectedSubCategory(sub)} className={`px-4 py-2 rounded-full text-sm font-medium transition ${selectedSubCategory === sub ? 'bg-amber-500 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>{sub}</button>
                      ))}
                    </div>
                    
                    <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="px-4 py-2 rounded-xl border-2 border-amber-200 focus:outline-none focus:border-amber-500 font-medium bg-white">
                      <option value="default">Sort By</option>
                      <option value="price-low">Price: Low to High</option>
                      <option value="price-high">Price: High to Low</option>
                      <option value="rating">Top Rated</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {sortedProducts.map(product => (
                  <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} onView={setSelectedProduct} onAddToWishlist={handleAddToWishlist} isInWishlist={wishlist.includes(product.id)} />
                ))}
              </div>

              {sortedProducts.length === 0 && (
                <div className="text-center py-20">
                  <Package className="w-20 h-20 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 text-xl">No products found</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {currentPage === 'orders' && (
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-8">My Orders</h1>
          <div className="text-center py-20 bg-white rounded-2xl">
            <Package className="w-20 h-20 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 text-xl">No orders yet</p>
          </div>
        </div>
      )}

      {currentPage === 'cart' && (
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
          {cart.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-2xl">
              <ShoppingCart className="w-20 h-20 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 text-xl">Your cart is empty</p>
            </div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-4">
                {cart.map(item => (
                  <div key={item.id} className="bg-white rounded-2xl shadow-lg p-6 flex gap-6">
                    <img src={item.imageUrl} alt={item.productName} className="w-32 h-32 object-cover rounded-xl" />
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2">{item.productName}</h3>
                      <p className="text-gray-600 mb-2">Quantity: {item.quantity}</p>
                      <p className="text-2xl font-bold text-amber-600">₹{item.subtotal}</p>
                    </div>
                    <button onClick={() => handleRemoveFromCart(item.id)} className="text-red-500 hover:text-red-700">
                      <Trash2 className="w-6 h-6" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-6 h-fit">
                <h2 className="text-2xl font-bold mb-6">Order Summary</h2>
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-semibold">₹{cart.reduce((sum, item) => sum + item.subtotal, 0)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span className="font-semibold text-green-600">FREE</span>
                  </div>
                  <div className="border-t pt-3 flex justify-between text-xl font-bold">
                    <span>Total</span>
                    <span className="text-amber-600">₹{cart.reduce((sum, item) => sum + item.subtotal, 0)}</span>
                  </div>
                </div>

                <input type="text" placeholder="Enter shipping address" className="w-full px-4 py-3 rounded-xl border-2 border-amber-200 focus:outline-none focus:border-amber-500 mb-4" value={shippingAddress} onChange={(e) => setShippingAddress(e.target.value)} />

                <button onClick={() => { if (!shippingAddress.trim()) { alert('Please enter shipping address'); return; } setShowPayment(true); }} className="w-full py-4 bg-gradient-to-r from-amber-600 to-yellow-500 text-white font-bold rounded-xl hover:shadow-2xl transition">
                  Proceed to Payment
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {currentPage === 'wishlist' && (
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-8">My Wishlist</h1>
          {wishlist.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-2xl">
              <Heart className="w-20 h-20 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 text-xl">Your wishlist is empty</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.filter(p => wishlist.includes(p.id)).map(product => (
                <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} onView={setSelectedProduct} onAddToWishlist={handleAddToWishlist} isInWishlist={true} />
              ))}
            </div>
          )}
        </div>
      )}

      {currentPage === 'admin' && user.role === 'ADMIN' && (
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-2xl shadow-lg">
              <Users className="w-10 h-10 mb-3 opacity-80" />
              <h3 className="text-lg font-semibold mb-1">Total Users</h3>
              <p className="text-3xl font-bold">1234</p>
            </div>
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-6 rounded-2xl shadow-lg">
              <Package className="w-10 h-10 mb-3 opacity-80" />
              <h3 className="text-lg font-semibold mb-1">Total Products</h3>
              <p className="text-3xl font-bold">{products.length}</p>
            </div>
            <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-6 rounded-2xl shadow-lg">
              <TrendingUp className="w-10 h-10 mb-3 opacity-80" />
              <h3 className="text-lg font-semibold mb-1">Total Orders</h3>
              <p className="text-3xl font-bold">890</p>
            </div>
            <div className="bg-gradient-to-br from-amber-500 to-amber-600 text-white p-6 rounded-2xl shadow-lg">
              <DollarSign className="w-10 h-10 mb-3 opacity-80" />
              <h3 className="text-lg font-semibold mb-1">Revenue</h3>
              <p className="text-3xl font-bold">₹4.5L</p>
            </div>
          </div>
        </div>
      )}

      {selectedProduct && (
        <ProductDetailModal product={selectedProduct} onClose={() => setSelectedProduct(null)} onAddToCart={handleAddToCart} />
      )}

      {showPayment && (
        <PaymentModal total={cart.reduce((sum, item) => sum + item.subtotal, 0)} onClose={() => setShowPayment(false)} onSuccess={async () => { try { const response = await fetch(`${API_URL}/orders/checkout`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` }, body: JSON.stringify({ shippingAddress }) }); if (response.ok) { setShowPayment(false); await fetchCart(); alert('Order placed successfully!'); setCurrentPage('orders'); } } catch (error) { alert('Payment failed'); } }} />
      )}
    </div>
  );
};

export default App;