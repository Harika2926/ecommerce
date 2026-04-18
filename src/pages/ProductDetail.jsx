import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ShoppingCart, ShieldCheck, Truck, RotateCcw } from "lucide-react";
import { useCart } from "../context/CartContext";
import Loader from "../components/ui/Loader";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        // Note: Replace with specific product URL if available. The fake store API provides this functionality.
        const response = await fetch(`https://fakestoreapiserver.reactbd.org/api/products`);
        if (!response.ok) throw new Error("Failed to fetch product");
        const responseData = await response.json();
        const mappedProducts = (responseData.data || []).map(item => ({
          ...item,
          id: item._id,
          rating: typeof item.rating === "number" ? { rate: item.rating, count: 120 } : item.rating
        }));
        // Since fake store serves all, we find by ID manually if we can't fetch single product using an endpoint.
        const foundItem = mappedProducts.find(item => item.id.toString() === id);
        if(!foundItem) throw new Error("Product not found");
        setProduct(foundItem);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) return <Loader />;
  if (error || !product) return (
    <div className="max-w-7xl mx-auto px-4 py-20 text-center">
      <div className="text-red-500 font-medium mb-4">{error || "Product not found"}</div>
      <Link to="/" className="text-primary hover:underline">Return to Home</Link>
    </div>
  );

  return (
    <div className="bg-white dark:bg-gray-950 min-h-screen pt-8 pb-24 border-t border-gray-100 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <Link to="/" className="inline-flex items-center text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors mb-8 group">
          <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to products
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
          {/* Image Gallery */}
          <div className="bg-gray-50 dark:bg-gray-900 p-8 rounded-3xl border border-gray-100 dark:border-gray-800 flex items-center justify-center relative group transition-colors duration-300">
            <div className="aspect-square w-full relative bg-white dark:bg-white rounded-2xl overflow-hidden p-4">
              <img 
                src={product.image} 
                alt={product.title} 
                className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500 ease-in-out"
              />
            </div>
            <div className="absolute top-4 left-4 bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary rounded-full shadow-sm">
              {product.category}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-4 transition-colors duration-300">
              {product.title}
            </h1>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1 bg-amber-50 dark:bg-amber-900/30 px-3 py-1 rounded-full text-amber-600 dark:text-amber-400 transition-colors duration-300">
                <span className="font-bold text-sm">★ {product.rating?.rate}</span>
              </div>
              <span className="text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white cursor-pointer underline underline-offset-4 transition-colors duration-300">
                See all {product.rating?.count} reviews
              </span>
            </div>

            <div className="text-4xl font-extrabold text-gray-900 dark:text-white mb-8 border-b border-gray-100 dark:border-gray-800 pb-8 tracking-tight transition-colors duration-300">
              ${product.price.toFixed(2)}
            </div>

            <div className="prose prose-sm sm:prose-base text-gray-600 dark:text-gray-300 leading-relaxed mb-10 transition-colors duration-300">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 transition-colors duration-300">Description</h3>
              <p>{product.description}</p>
            </div>

            <div className="mt-auto space-y-4">
              <button 
                onClick={() => addToCart(product)}
                className="w-full bg-gray-900 dark:bg-primary text-white font-bold py-4 px-8 rounded-full flex items-center justify-center gap-2 hover:bg-primary dark:hover:bg-primary-dark shadow-xl shadow-gray-900/10 dark:shadow-none hover:shadow-primary/20 transition-all duration-300"
              >
                <ShoppingCart className="w-5 h-5" />
                Add to Cart
              </button>
              
              <button className="w-full bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-bold py-4 px-8 rounded-full flex items-center justify-center border-2 border-gray-200 dark:border-gray-700 hover:border-gray-900 dark:hover:border-gray-500 transition-all duration-300">
                Buy Now
              </button>
            </div>

            {/* Guarantees */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-10 p-6 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 transition-colors duration-300">
              <div className="flex flex-col items-center text-center gap-2">
                <Truck className="w-6 h-6 text-primary" />
                <span className="text-xs font-semibold text-gray-700 dark:text-gray-300 transition-colors duration-300">Free Shipping</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <ShieldCheck className="w-6 h-6 text-primary" />
                <span className="text-xs font-semibold text-gray-700 dark:text-gray-300 transition-colors duration-300">2 Year Warranty</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <RotateCcw className="w-6 h-6 text-primary" />
                <span className="text-xs font-semibold text-gray-700 dark:text-gray-300 transition-colors duration-300">30 Days Return</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
