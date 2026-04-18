import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Globe } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-gray-950 border-t border-gray-100 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <span className="font-bold text-2xl tracking-tighter text-gray-950 dark:text-white block">
              Luxe<span className="text-primary">Cart</span>
            </span>
            <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed max-w-xs">
              Your premium destination for quality shopping. Experience seamless e-commerce with hand-picked items for your lifestyle.
            </p>
            <div className="flex flex-wrap space-x-4">
              <a href="#" className="w-8 h-8 rounded-full bg-gray-50 dark:bg-gray-900 flex items-center justify-center text-gray-400 dark:text-gray-500 hover:bg-primary dark:hover:bg-primary hover:text-white transition-all duration-300">
                <Globe className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-gray-50 dark:bg-gray-900 flex items-center justify-center text-gray-400 dark:text-gray-500 hover:bg-primary dark:hover:bg-primary hover:text-white transition-all duration-300">
                <Phone className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-gray-50 dark:bg-gray-900 flex items-center justify-center text-gray-400 dark:text-gray-500 hover:bg-primary dark:hover:bg-primary hover:text-white transition-all duration-300">
                <Mail className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-gray-50 dark:bg-gray-900 flex items-center justify-center text-gray-400 dark:text-gray-500 hover:bg-primary dark:hover:bg-primary hover:text-white transition-all duration-300">
                <MapPin className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-gray-950 dark:text-gray-100 mb-4 tracking-wide">Shop</h3>
            <ul className="space-y-3">
              <li><Link to="/" className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors">Men's Clothing</Link></li>
              <li><Link to="/" className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors">Women's Clothing</Link></li>
              <li><Link to="/" className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors">Electronics</Link></li>
              <li><Link to="/" className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors">Jewelery</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-gray-950 dark:text-gray-100 mb-4 tracking-wide">Customer Service</h3>
            <ul className="space-y-3">
              <li><Link to="/" className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors">Contact Us</Link></li>
              <li><Link to="/" className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors">Shipping Policy</Link></li>
              <li><Link to="/" className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors">Returns & Exchanges</Link></li>
              <li><Link to="/" className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors">FAQs</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-gray-950 dark:text-gray-100 mb-4 tracking-wide">Newsletter</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Subscribe to receive updates, access to exclusive deals, and more.</p>
            <form className="flex group">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full px-4 py-2 text-sm border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 rounded-l-md focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all duration-300"
              />
              <button 
                type="submit" 
                className="bg-primary text-white px-4 py-2 text-sm font-bold rounded-r-md hover:bg-primary-dark transition-colors duration-300 whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-gray-100 dark:border-gray-800 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} LuxeCart. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/" className="text-sm text-gray-400 hover:text-primary transition-colors">Privacy Policy</Link>
            <Link to="/" className="text-sm text-gray-400 hover:text-primary transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
