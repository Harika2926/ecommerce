import { Truck, ShieldCheck, CreditCard, Clock } from "lucide-react";

const features = [
  {
    name: "Fast Delivery",
    description: "Get your products delivered within 48 hours globally.",
    icon: Truck,
  },
  {
    name: "Secure Payment",
    description: "100% secure payment gateways with buyer protection.",
    icon: ShieldCheck,
  },
  {
    name: "Flexible Options",
    description: "Pay with multiple credit cards or use easy EMI options.",
    icon: CreditCard,
  },
  {
    name: "24/7 Support",
    description: "Round the clock support for all your product related queries.",
    icon: Clock,
  },
];

export default function Features() {
  return (
    <div className="bg-sky-50 dark:bg-gray-950 py-32 border-b border-gray-100 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="group p-12 rounded-[2.5rem] bg-white dark:bg-gray-800 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 border border-gray-100 dark:border-gray-700 cursor-default flex flex-col items-center text-center"
            >
              <div className="w-20 h-20 rounded-3xl bg-primary/5 dark:bg-primary/10 flex items-center justify-center text-primary mb-8 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                <feature.icon className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-black text-gray-950 dark:text-white mb-4 transition-colors duration-300">{feature.name}</h3>
              <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed transition-colors duration-300">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
