import { Link, useLocation } from "react-router-dom";
import { ShoppingCart, Search, Menu, User, Sun, Moon } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useTheme } from "../context/ThemeContext";

export default function Navbar() {
  const { cartItemCount } = useCart();
  const { isDarkMode, toggleTheme } = useTheme();
  const location = useLocation();

  const isHome = location.pathname === "/";

  return (
    <nav className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 shadow-sm sticky top-0 z-50 transition-colors duration-300">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex justify-between items-center h-24">
          {/* Logo and Mobile Menu */}
          <div className="flex items-center">
            <button className="p-2 -ml-2 mr-2 text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary focus:outline-none sm:hidden">
              <Menu className="w-6 h-6" />
            </button>
            <Link to="/" className="flex-shrink-0 flex items-center gap-2">
              <span className="font-bold text-3xl md:text-4xl tracking-tighter text-gray-950 dark:text-white">
                Luxe<span className="text-primary">Cart</span>
              </span>
            </Link>
          </div>

          {/* Search Bar - hidden on mobile */}
          <div className="hidden sm:block flex-1 max-w-2xl px-8 pr-12">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-6 w-6 text-gray-400 group-focus-within:text-primary transition-colors" />
              </div>
              <input
                type="text"
                className="block w-full pl-12 pr-4 py-3 md:py-4 border border-gray-200 dark:border-gray-700 rounded-full leading-5 bg-white dark:bg-gray-800 text-gray-950 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:bg-white dark:focus:bg-gray-900 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300 sm:text-base md:text-lg"
                placeholder="Search for premium products..."
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-4 sm:space-x-8">
            <button className="text-gray-950 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors flex sm:hidden flex-col items-center gap-1">
              <Search className="w-7 h-7" />
            </button>

            <button 
              onClick={toggleTheme}
              className="text-gray-950 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors flex flex-col items-center gap-1"
              aria-label="Toggle Dark Mode"
            >
              {isDarkMode ? <Sun className="w-7 h-7" /> : <Moon className="w-7 h-7" />}
              <span className="text-xs font-semibold uppercase tracking-wider hidden sm:block">Theme</span>
            </button>

            <button className="text-gray-950 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors flex flex-col items-center gap-1">
              <User className="w-7 h-7" />
              <span className="text-xs font-semibold uppercase tracking-wider hidden sm:block">Account</span>
            </button>
            
            <Link to="/cart" className="relative text-gray-950 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors flex flex-col items-center gap-1">
              <div className="relative">
                <ShoppingCart className="w-8 h-8" />
                {cartItemCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-primary text-white text-xs font-bold h-6 w-6 rounded-full flex items-center justify-center animate-in fade-in zoom-in duration-300 shadow-sm">
                    {cartItemCount > 99 ? "99+" : cartItemCount}
                  </span>
                )}
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider hidden sm:block">Cart</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
