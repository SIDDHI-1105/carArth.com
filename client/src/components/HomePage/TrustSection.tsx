import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Shield, Sparkles, Users, TrendingUp } from 'lucide-react';

const trustFeatures = [
  {
    title: '100% Verified',
    description: 'Multi-LLM verification using Gemini and Claude ensures authenticity',
    icon: Shield,
    badge: '100% Verified',
    badgeColor: 'bg-green-500',
  },
  {
    title: 'Unbiased',
    description: 'Every listing gets equal visibility based on relevance, not payment',
    icon: Sparkles,
    badge: 'Unbiased',
    badgeColor: 'bg-yellow-500',
  },
  {
    title: 'Zero Fees',
    description: 'Connect directly with verified sellers. No middlemen, no commissions',
    icon: Users,
    badge: 'Zero Fees',
    badgeColor: 'bg-blue-500',
  },
  {
    title: 'Data-Driven',
    description: 'AI-powered price insights and deal quality scoring for smarter decisions',
    icon: TrendingUp,
    badge: 'Data-Driven',
    badgeColor: 'bg-purple-500',
  },
];

export function TrustSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section ref={ref} className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Why CarArth is Trusted
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Built on trust, powered by AI. No compromises on authenticity.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustFeatures.map((feature, index) => {
            const Icon = feature.icon;
            
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="relative group"
              >
                <div className="h-full p-6 rounded-2xl
                               bg-gradient-to-br from-gray-800/80 to-gray-900/80
                               border border-gray-700
                               backdrop-blur-sm
                               transition-all duration-300
                               group-hover:border-[#FF6B35]/50
                               group-hover:shadow-xl group-hover:shadow-[#FF6B35]/20">
                  
                  {/* Badge */}
                  <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full
                                   ${feature.badgeColor} text-white text-xs font-semibold mb-4`}>
                    {feature.badge}
                  </div>

                  {/* Icon */}
                  <div className="w-14 h-14 rounded-xl bg-[#FF6B35]/10 
                                 flex items-center justify-center mb-4
                                 group-hover:scale-110 group-hover:rotate-6 
                                 transition-all duration-300">
                    <Icon className="w-7 h-7 text-[#FF6B35]" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-white mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center mt-12"
        >
          <a
            href="#"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl
                       bg-gradient-to-r from-[#FF6B35] to-[#E85D2F]
                       text-white font-semibold
                       hover:shadow-2xl hover:shadow-[#FF6B35]/50
                       hover:scale-105 transition-all duration-300"
          >
            Learn more about our AI verification process →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
