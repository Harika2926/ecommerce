import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product);
  };

  return (
    <Link 
      to={`/product/${product.id}`}
      className="group flex flex-col bg-white dark:bg-gray-900 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 hover:border-gray-200 dark:hover:border-gray-700 hover:shadow-2xl hover:shadow-gray-200/50 dark:hover:shadow-black/30 transition-all duration-500 h-full"
    >
      <div className="relative aspect-square p-6 bg-white dark:bg-white overflow-hidden flex items-center justify-center">
        <img
          src={product.image}
          alt={product.title}
          className="object-contain w-full h-full mix-blend-multiply flex-shrink-0 group-hover:scale-110 transition-transform duration-700 ease-in-out"
        />
        {/* Hover overlay actions */}
        <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 bg-gradient-to-t from-white dark:from-gray-900 via-white/80 dark:via-gray-900/80 to-transparent">
           <button
             onClick={handleAddToCart}
             className="w-full bg-primary text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 hover:bg-primary-dark transition-colors duration-300"
           >
             <ShoppingCart className="w-4 h-4" />
             Add to Cart
           </button>
        </div>
      </div>

      <div className="p-5 flex flex-col flex-grow border-t border-gray-50 dark:border-gray-800 group-hover:bg-gray-50/50 dark:group-hover:bg-gray-800/50 transition-colors duration-300">
        <div className="text-xs font-bold uppercase tracking-wider text-primary mb-2">
          {product.category}
        </div>
        <h3 className="text-sm font-bold text-gray-950 dark:text-gray-100 line-clamp-2 mb-2 flex-grow transition-colors duration-300">
          {product.title}
        </h3>
        <div className="flex items-center justify-between mt-auto pt-4">
          <span className="text-lg font-extrabold text-gray-950 dark:text-white transition-colors duration-300">
            ${product.price.toFixed(2)}
          </span>
          <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded-md transition-colors duration-300">
            <span className="text-xs font-bold text-gray-700 dark:text-gray-300">★ {product.rating?.rate}</span>
            <span className="text-[10px] text-gray-500 dark:text-gray-400">({product.rating?.count})</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
