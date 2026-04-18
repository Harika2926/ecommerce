import { useState, useEffect } from "react";
import Hero from "../components/home/Hero";
import Features from "../components/home/Features";
import ProductCard from "../components/ProductCard";
import Loader from "../components/ui/Loader";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("https://fakestoreapiserver.reactbd.org/api/products");
        if (!response.ok) throw new Error("Failed to fetch products");
        const responseData = await response.json();
        const mappedData = (responseData.data || []).map(item => ({
          ...item,
          id: item._id,
          rating: typeof item.rating === "number" ? { rate: item.rating, count: 120 } : item.rating
        }));
        setProducts(mappedData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="bg-transparent transition-colors duration-300">
      <Hero />
      <Features />
      
      <section id="products" className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 py-24">
        <div className="flex flex-col items-center mb-16 text-center">
          <span className="text-primary font-bold tracking-wider uppercase text-base md:text-lg mb-3">Featured Collection</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-950 dark:text-white tracking-tight transition-colors duration-300">Our Premium Products</h2>
          <div className="w-32 h-1.5 bg-primary rounded-full mt-8"></div>
        </div>

        {loading ? (
          <Loader />
        ) : error ? (
          <div className="text-center py-20 text-red-500 font-medium bg-red-50 rounded-2xl border border-red-100">
            {error}. Please try again later.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
