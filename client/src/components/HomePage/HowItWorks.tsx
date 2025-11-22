import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Search, Filter, Phone } from 'lucide-react';

const steps = [
  {
    id: 1,
    title: 'Search Verified Cars',
    description: 'Browse transparent listings from verified dealers, individual sellers, and trusted platforms nationwide',
    icon: Search,
    color: 'from-blue-500 to-blue-600',
    iconColor: 'text-blue-400',
    bgGlow: 'bg-blue-500/10',
  },
  {
    id: 2,
    title: 'Filter Instantly',
    description: 'Compare prices, features, and sellers with our smart filtering tools',
    icon: Filter,
    color: 'from-green-500 to-green-600',
    iconColor: 'text-green-400',
    bgGlow: 'bg-green-500/10',
  },
  {
    id: 3,
    title: 'Contact Directly',
    description: 'Connect with verified sellers immediately. No intermediaries, no commissions',
    icon: Phone,
    color: 'from-purple-500 to-purple-600',
    iconColor: 'text-purple-400',
    bgGlow: 'bg-purple-500/10',
  },
];

export function HowItWorks() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section ref={ref} className="py-20 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-[#FF6B35] to-[#FF8C61] bg-clip-text text-transparent">
              How It Works
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Find your perfect car in three simple steps
          </p>
        </motion.div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => {
            const Icon = step.icon;
            
            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="relative group"
              >
                {/* Card */}
                <div className="relative h-full p-8 rounded-2xl 
                               bg-gradient-to-br from-gray-800/50 to-gray-900/50
                               border border-gray-700/50
                               backdrop-blur-sm
                               transition-all duration-500
                               group-hover:border-[#FF6B35]/50
                               group-hover:shadow-2xl group-hover:shadow-[#FF6B35]/20">
                  
                  {/* Step Number Badge */}
                  <motion.div
                    className="absolute -top-4 -right-4 w-12 h-12 rounded-full 
                               bg-gradient-to-br from-[#FF6B35] to-[#E85D2F]
                               flex items-center justify-center
                               text-white font-bold text-xl
                               shadow-lg shadow-[#FF6B35]/50
                               group-hover:scale-110 transition-transform duration-300"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    {step.id}
                  </motion.div>

                  {/* Icon */}
                  <motion.div
                    className={`w-20 h-20 rounded-2xl ${step.bgGlow} 
                               flex items-center justify-center mb-6
                               group-hover:scale-110 transition-transform duration-300`}
                    whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                    transition={{ duration: 0.5 }}
                  >
                    <Icon className={`w-10 h-10 ${step.iconColor}`} />
                  </motion.div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-white mb-4 
                                group-hover:text-[#FF6B35] transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    {step.description}
                  </p>

                  {/* Hover Glow Effect */}
                  <div className="absolute inset-0 rounded-2xl opacity-0 
                                 group-hover:opacity-100 transition-opacity duration-500
                                 bg-gradient-to-br from-[#FF6B35]/5 to-transparent
                                 pointer-events-none" />
                </div>

                {/* Connection Line (for desktop) */}
                {index < steps.length - 1 && (
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={inView ? { scaleX: 1 } : {}}
                    transition={{ duration: 0.8, delay: 0.8 + index * 0.2 }}
                    className="hidden md:block absolute top-1/2 -right-6 lg:-right-12 
                               w-6 lg:w-12 h-0.5 bg-gradient-to-r from-[#FF6B35] to-transparent
                               origin-left"
                  />
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full
                         bg-green-500/10 border border-green-500/30 backdrop-blur-sm">
            <span className="text-2xl">✓</span>
            <span className="text-green-400 font-medium">
              No paid listings — unbiased results
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
