import { Link } from "react-router-dom";
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, cartTotal, cartItemCount } = useCart();

  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-transparent px-4 transition-colors duration-300">
        <div className="w-24 h-24 bg-gray-100 dark:bg-gray-900 rounded-full flex items-center justify-center mb-6 text-gray-400 dark:text-gray-600 transition-colors duration-300">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <h2 className="text-2xl font-bold text-gray-950 dark:text-white mb-2 transition-colors duration-300">Your cart is empty</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-8 text-center max-w-sm transition-colors duration-300">Looks like you haven't added anything to your cart yet.</p>
        <Link 
          to="/" 
          className="bg-primary text-white font-bold py-3 px-8 rounded-full hover:bg-primary-dark transition-colors duration-300"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 transition-colors duration-300">
      <h1 className="text-3xl font-extrabold text-gray-950 dark:text-white tracking-tight mb-8 transition-colors duration-300">Shopping Cart</h1>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Cart Items */}
        <div className="flex-1">
          <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden transition-colors duration-300">
            <div className="p-6 border-b border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-800/50 transition-colors duration-300">
              <h2 className="text-lg font-bold text-gray-950 dark:text-white transition-colors duration-300">Cart Items ({cartItemCount})</h2>
            </div>
            
            <ul className="divide-y divide-gray-100 dark:divide-gray-800 transition-colors duration-300">
              {cart.map((item) => (
                <li key={item.id} className="p-6 flex flex-col sm:flex-row gap-6 hover:bg-gray-50/30 dark:hover:bg-gray-800/30 transition-colors">
                  <div className="w-24 h-24 sm:w-32 sm:h-32 bg-white rounded-2xl border border-gray-100 dark:border-gray-700 p-2 flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-contain mix-blend-multiply"
                    />
                  </div>

                  <div className="flex-1 flex flex-col">
                    <div className="flex justify-between items-start gap-4 mb-2">
                      <Link to={`/product/${item.id}`} className="text-lg font-bold text-gray-950 dark:text-white hover:text-primary dark:hover:text-primary transition-colors line-clamp-2">
                        {item.title}
                      </Link>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-gray-400 hover:text-red-500 p-2 rounded-full hover:bg-red-50 dark:hover:bg-red-900/30 transition-colors"
                        title="Remove item"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                    
                    <p className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-4 transition-colors duration-300">{item.category}</p>

                    <div className="mt-auto flex justify-between items-center">
                      <div className="flex items-center bg-gray-50 dark:bg-gray-800 rounded-full border border-gray-200 dark:border-gray-700 transition-colors duration-300">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-10 h-10 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary hover:bg-primary/5 rounded-l-full transition-colors disabled:opacity-50"
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-10 text-center font-bold text-gray-950 dark:text-white transition-colors duration-300">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-10 h-10 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary hover:bg-primary/5 rounded-r-full transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="text-right">
                        <div className="text-lg font-extrabold text-gray-950 dark:text-white tracking-tight transition-colors duration-300">
                          ${(item.price * item.quantity).toFixed(2)}
                        </div>
                        {item.quantity > 1 && (
                          <div className="text-xs text-gray-500 dark:text-gray-400 mt-1 transition-colors duration-300">
                            ${item.price.toFixed(2)} each
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Order Summary */}
        <div className="w-full lg:w-[400px]">
          <div className="bg-gray-50 dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 p-8 sticky top-24 transition-colors duration-300">
            <h2 className="text-xl font-bold text-gray-950 dark:text-white mb-6 transition-colors duration-300">Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-gray-600 dark:text-gray-400 transition-colors duration-300">
                <span>Subtotal</span>
                <span className="font-semibold">${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600 dark:text-gray-400 transition-colors duration-300">
                <span>Shipping estimate</span>
                <span className="font-semibold text-green-600 dark:text-green-500">Free</span>
              </div>
              <div className="flex justify-between text-gray-600 dark:text-gray-400 transition-colors duration-300">
                <span>Tax estimate</span>
                <span className="font-semibold">${(cartTotal * 0.08).toFixed(2)}</span>
              </div>
            </div>

            <div className="border-t border-gray-200 dark:border-gray-800 pt-6 mb-8 transition-colors duration-300">
              <div className="flex justify-between text-xl font-extrabold text-gray-950 dark:text-white transition-colors duration-300">
                <span>Order total</span>
                <span>${(cartTotal * 1.08).toFixed(2)}</span>
              </div>
            </div>

            <button className="w-full bg-primary text-white font-bold py-4 px-8 rounded-full flex items-center justify-center gap-2 hover:bg-primary-dark hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 group">
              Checkout
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
