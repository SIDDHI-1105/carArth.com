import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'wouter';
import { 
  Search, 
  Menu, 
  X, 
  Heart, 
  User, 
  ShoppingBag,
  MapPin,
  MessageSquare,
  HelpCircle,
  ChevronDown,
  LogIn
} from 'lucide-react';
import { Button } from '@/components/ui/button';

// ============================================================================
// TYPES & INTERFACES
// ============================================================================
interface NavLink {
  label: string;
  href: string;
  icon?: React.ComponentType<{ className?: string }>;
  badge?: string;
  highlight?: boolean;
}

// ============================================================================
// CONSTANTS
// ============================================================================
const FILTER_CONFIGS: FilterConfig[] = [
  {
    key: 'brand',
    label: 'Brand',
    icon: '🚗',
    options: [
      { value: '', label: '🚗 Brand' },
      { value: 'maruti', label: 'Maruti Suzuki' },
      { value: 'hyundai', label: 'Hyundai' },
      { value: 'tata', label: 'Tata' },
      { value: 'mahindra', label: 'Mahindra' },
      { value: 'honda', label: 'Honda' },
      { value: 'toyota', label: 'Toyota' },
    ]
  },
  {
    key: 'city',
    label: 'City',
    icon: '📍',
    options: [
      { value: '', label: '📍 City' },
      { value: 'hyderabad', label: 'Hyderabad' },
      { value: 'delhi', label: 'Delhi NCR' },
      { value: 'mumbai', label: 'Mumbai' },
      { value: 'bangalore', label: 'Bangalore' },
      { value: 'chennai', label: 'Chennai' },
      { value: 'pune', label: 'Pune' },
    ]
  },
  {
    key: 'price',
    label: 'Price',
    icon: '💰',
    options: [
      { value: '', label: '💰 Price' },
      { value: '0-200000', label: 'Under ₹2L' },
      { value: '200000-500000', label: '₹2L - ₹5L' },
      { value: '500000-1000000', label: '₹5L - ₹10L' },
      { value: '1000000+', label: 'Above ₹10L' },
    ]
  },
  {
    key: 'fuel',
    label: 'Fuel',
    icon: '⛽',
    options: [
      { value: '', label: '⛽ Fuel' },
      { value: 'petrol', label: 'Petrol' },
      { value: 'diesel', label: 'Diesel' },
      { value: 'cng', label: 'CNG' },
      { value: 'electric', label: 'Electric' },
    ]
  },
  {
    key: 'year',
    label: 'Year',
    icon: '📅',
    options: [
      { value: '', label: '📅 Year' },
      { value: '2024', label: '2024' },
      { value: '2023', label: '2023' },
      { value: '2022', label: '2022' },
      { value: '2021', label: '2021' },
      { value: '2020', label: '2020' },
      { value: 'older', label: 'Older' },
    ]
  },
];

// Animation Variants
const FADE_IN_UP = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

const FADE_IN = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
};

const BADGE_HOVER = {
  scale: 1.05,
};

// ============================================================================
// CHILD COMPONENTS
// ============================================================================
const AnimatedBackground = () => (
  <>
    {/* Animated Background Pattern */}
    <div className="absolute inset-0 opacity-20">
      <motion.div
        className="absolute inset-0"
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          repeatType: 'reverse',
          ease: 'linear'
        }}
        style={{
          backgroundImage: 'radial-gradient(circle at center, rgba(255,107,53,0.15) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />
    </div>

    {/* Floating Elements */}
    <motion.div
      className="absolute top-20 left-10 w-20 h-20 bg-primary-500/10 rounded-full blur-2xl"
      animate={{
        y: [0, -20, 0],
        x: [0, 10, 0],
      }}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
    />
    <motion.div
      className="absolute bottom-40 right-20 w-32 h-32 bg-accent-500/10 rounded-full blur-3xl"
      animate={{
        y: [0, 20, 0],
        x: [0, -10, 0],
      }}
      transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
    />
  </>
);

const TrustBadge = () => (
  <motion.div
    initial={FADE_IN_UP.initial}
    animate={FADE_IN_UP.animate}
    transition={{ duration: 0.6 }}
    className="inline-flex items-center gap-2 px-5 py-2.5 mb-8 rounded-full 
               bg-white/10 backdrop-blur-lg border border-white/20
               hover:bg-white/15 transition-all duration-300"
  >
    <motion.span 
      className="text-2xl"
      animate={{ rotate: [0, 10, -10, 0] }}
      transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
    >
      🚀
    </motion.span>
    <span className="text-white text-sm font-medium">
      India's Trusted Car Delivery Platform
    </span>
  </motion.div>
);

const MainHeading = () => (
  <motion.h1
    initial={FADE_IN_UP.initial}
    animate={FADE_IN_UP.animate}
    transition={{ duration: 0.6, delay: 0.2 }}
    className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
  >
    One trusted place for
    <motion.span 
      className="block mt-2 bg-gradient-to-r from-[#FF6B35] via-[#FF8C61] to-[#4ECDC4] 
                 bg-clip-text text-transparent"
      animate={{
        backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
      }}
      transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
      style={{ backgroundSize: '200% auto' }}
    >
      every verified car
    </motion.span>
  </motion.h1>
);

const LiveStats = () => (
  <motion.div
    initial={FADE_IN.initial}
    animate={FADE_IN.animate}
    transition={{ duration: 0.6, delay: 0.4 }}
    className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mb-12 text-white/90 text-sm sm:text-base"
  >
    <motion.div 
      className="flex items-center gap-2"
      whileHover={BADGE_HOVER}
    >
      <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-green-400" />
      <span className="font-semibold text-[#FF6B35]">329+</span>
      <span>verified listings</span>
    </motion.div>
    <span className="hidden sm:inline text-white/50">•</span>
    <span>from <span className="font-semibold text-[#FF6B35]">6</span> platforms</span>
    <span className="hidden sm:inline text-white/50">•</span>
    <span>List once • No paid listings</span>
  </motion.div>
);

const FilterDropdown = ({ 
  config, 
  value, 
  onChange 
}: { 
  config: FilterConfig; 
  value: string; 
  onChange: (value: string) => void;
}) => (
  <motion.div
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
  >
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-3 sm:px-4 py-3 sm:py-3.5 
                 bg-white/10 backdrop-blur-sm rounded-xl 
                 border border-white/10 text-white text-sm sm:text-base
                 focus:outline-none focus:ring-2 focus:ring-[#FF6B35] 
                 focus:border-transparent
                 transition-all duration-300
                 hover:bg-white/15
                 appearance-none cursor-pointer"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%23fff' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
        backgroundPosition: 'right 0.5rem center',
        backgroundRepeat: 'no-repeat',
        backgroundSize: '1.5em 1.5em',
        paddingRight: '2.5rem',
      }}
    >
      {config.options.map((option) => (
        <option key={option.value} value={option.value} className="bg-gray-800">
          {option.label}
        </option>
      ))}
    </select>
  </motion.div>
);

const TrustBadges = () => (
  <motion.div
    initial={FADE_IN.initial}
    animate={FADE_IN.animate}
    transition={{ delay: 0.8 }}
    className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mt-6"
  >
    {[
      { bg: 'bg-green-500/20', border: 'border-green-500/30', text: 'text-green-400', icon: '✓', label: 'Verified by CarArthX' },
      { bg: 'bg-blue-500/20', border: 'border-blue-500/30', text: 'text-blue-400', icon: '🤖', label: 'AI Powered' },
      { bg: 'bg-purple-500/20', border: 'border-purple-500/30', text: 'text-purple-400', icon: '🚫', label: 'No Paid Listings' },
    ].map((badge, index) => (
      <motion.div
        key={index}
        whileHover={BADGE_HOVER}
        className={`inline-flex items-center gap-2 px-4 py-2 rounded-full
                   ${badge.bg} border ${badge.border} backdrop-blur-sm`}
      >
        <span className="text-lg">{badge.icon}</span>
        <span className={`${badge.text} text-xs sm:text-sm font-medium`}>
          {badge.label}
        </span>
      </motion.div>
    ))}
  </motion.div>
);

const ScrollIndicator = () => (
  <motion.div
    initial={FADE_IN.initial}
    animate={{ opacity: 1, y: [0, 10, 0] }}
    transition={{ 
      opacity: { delay: 1 },
      y: { duration: 2, repeat: Infinity, ease: 'easeInOut' }
    }}
    className="absolute bottom-8 left-1/2 -translate-x-1/2"
  >
    <ChevronDown className="w-6 h-6 text-white/50" />
  </motion.div>
);

// ============================================================================
// MAIN COMPONENT
// ============================================================================
export function HeroSection() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<FilterState>({
    brand: '',
    city: '',
    price: '',
    fuel: '',
    year: ''
  });

  // Memoized handlers
  const handleFilterChange = useCallback((key: keyof FilterState, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  }, []);

  const handleSearch = useCallback(() => {
    console.log('Searching with:', { searchQuery, filters });
    // Add your search logic here
  }, [searchQuery, filters]);

  const handleVoiceSearch = useCallback(() => {
    console.log('Voice search activated');
    // Add voice search logic here
  }, []);

  const handleKeyPress = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  }, [handleSearch]);

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900">
      
      <AnimatedBackground />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        
        <TrustBadge />
        <MainHeading />
        <LiveStats />

        {/* Enhanced Search Container */}
        <motion.div
          initial={FADE_IN_UP.initial}
          animate={FADE_IN_UP.animate}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="max-w-5xl mx-auto"
        >
          <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-3 sm:p-4 
                         border-2 border-white/10 hover:border-[#FF6B35]/50 
                         transition-all duration-500 shadow-2xl">
            
            {/* Filter Row */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-3 mb-3">
              {FILTER_CONFIGS.map((config) => (
                <FilterDropdown
                  key={config.key}
                  config={config}
                  value={filters[config.key]}
                  onChange={(value) => handleFilterChange(config.key, value)}
                />
              ))}
            </div>

            {/* Search Input */}
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Try: Swift VXI under 5 lakhs in Hyderabad..."
                className="w-full px-6 py-4 sm:py-5 bg-white rounded-2xl 
                           text-gray-900 placeholder-gray-500 text-sm sm:text-base
                           focus:outline-none focus:ring-2 focus:ring-[#FF6B35]
                           pr-32 sm:pr-36
                           transition-all duration-300"
              />
              
              <div className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 
                             flex items-center gap-2 sm:gap-3">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleVoiceSearch}
                  className="p-2 sm:p-2.5 hover:bg-gray-100 rounded-full 
                             transition-colors group"
                  aria-label="Voice search"
                >
                  <Mic className="w-5 h-5 text-[#FF6B35] group-hover:scale-110 transition-transform" />
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSearch}
                  className="px-5 sm:px-7 py-2.5 sm:py-3 bg-[#FF6B35] hover:bg-[#E85D2F] 
                             text-white rounded-xl font-medium
                             flex items-center gap-2 transition-all duration-300
                             shadow-lg hover:shadow-xl text-sm sm:text-base"
                >
                  <Search className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="hidden sm:inline">Search</span>
                </motion.button>
              </div>
            </div>
          </div>

          <TrustBadges />
        </motion.div>

        <ScrollIndicator />
      </div>
    </section>
  );
}