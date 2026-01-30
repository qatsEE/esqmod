import React from 'react';
import { X, Trash2, ArrowRight } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  removeFromCart: (id: string) => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose, cart, removeFromCart }) => {
  const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div className={`fixed inset-y-0 right-0 w-full sm:w-96 bg-luxury-900 border-l border-gray-800 shadow-2xl z-[70] transform transition-transform duration-300 flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-6 border-b border-gray-800 flex justify-between items-center">
          <h2 className="text-xl font-serif text-white">Your Selection</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-500 space-y-4">
              <span className="text-4xl">🛒</span>
              <p>Your cart is empty.</p>
              <button onClick={onClose} className="text-gold-500 hover:text-gold-400 underline">Start Shopping</button>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="flex gap-4">
                <div className="w-20 h-24 bg-gray-800 rounded-sm overflow-hidden flex-shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <h3 className="text-white font-serif text-sm">{item.name}</h3>
                  <p className="text-gray-500 text-xs mt-1">{item.specs.movement}</p>
                  <div className="flex justify-between items-end mt-4">
                    <span className="text-gold-500 font-mono">${item.price}</span>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-gray-500 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-6 border-t border-gray-800 bg-luxury-800">
          <div className="flex justify-between items-center mb-4">
            <span className="text-gray-400 uppercase tracking-widest text-xs">Subtotal</span>
            <span className="text-2xl text-white font-mono font-bold">${total}</span>
          </div>
          <p className="text-xs text-gray-500 mb-6 text-center">Shipping & taxes calculated at checkout.</p>
          <button className="w-full bg-gold-500 text-luxury-900 py-4 font-bold uppercase tracking-widest hover:bg-gold-400 transition-colors flex items-center justify-center gap-2">
            Checkout <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </>
  );
};

export default CartDrawer;