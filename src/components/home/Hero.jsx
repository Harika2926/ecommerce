import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <div className="relative bg-sky-50 dark:bg-gray-950 overflow-hidden transition-colors duration-300">
      {/* Decorative blobs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-tr from-primary/10 to-orange-300/10 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
      
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 relative">
        <div className="pt-10 pb-24 md:pt-14 md:pb-32 lg:pt-20 lg:pb-40 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-10">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary text-base md:text-lg font-bold tracking-wide uppercase">
              <span className="w-2 h-2 rounded-full bg-primary mr-3 animate-pulse"></span>
              New Collection 2026
            </div>
            
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-extrabold text-gray-950 dark:text-white tracking-tight leading-tight transition-colors duration-300">
              Elevate Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400">
                Everyday Style
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 max-w-2xl leading-relaxed transition-colors duration-300">
              Discover our premium selection of electronics, fashion, and accessories. Unbeatable prices with exceptional quality, curated just for you.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6">
              <button 
                onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex justify-center items-center px-10 py-5 bg-primary text-white text-lg font-bold rounded-full hover:bg-primary-dark hover:shadow-lg hover:shadow-primary/30 transition-all duration-300 group"
              >
                Shop Now
                <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="inline-flex justify-center items-center px-10 py-5 bg-white dark:bg-gray-900 text-gray-950 dark:text-white text-lg font-bold rounded-full border border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-300">
                View Offers
              </button>
            </div>
          </div>
          
          <div className="relative hidden md:block">
            <div className="aspect-square rounded-full bg-gradient-to-tr from-gray-100 to-gray-200 absolute -inset-4 transform scale-95 blur-2xl opacity-60"></div>
            <img 
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
              alt="Fashion Model Shopping" 
              className="relative z-10 w-full h-[600px] lg:h-[700px] object-cover rounded-[2rem] shadow-2xl transition-transform duration-700 hover:scale-[1.02]"
            />
            {/* Floating badge */}
            <div className="absolute top-8 -left-8 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-xl z-20 animate-bounce transition-colors duration-300" style={{ animationDuration: '3s' }}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center text-green-600 dark:text-green-400 text-xl font-bold">
                  %
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-semibold uppercase">Special Offer</p>
                  <p className="text-sm font-bold text-gray-900 dark:text-white">Up to 50% Off</p>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
