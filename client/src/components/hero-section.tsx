import { useState, useCallback, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, ShieldCheck, Sparkles, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

// ============================================================================
// TYPES & INTERFACES
// ============================================================================
interface HeroSearchProps {
  onSearch: (filters: SearchFilters) => void;
  hasSearched?: boolean;
  isSearching?: boolean;
  redirectToResults?: boolean;
}

interface SearchFilters {
  brand?: string;
  budget?: string;
  city?: string;
  fuelType?: string;
  year?: string;
}

interface HeroStats {
  success: boolean;
  totalListings: number;
  totalPlatforms: number;
  platforms: Array<{
    name: string;
    count: number;
  }>;
  sourceBreakdown: {
    ethicalAi: number;
    exclusiveDealer: number;
    userDirect: number;
  };
  lastUpdated: string;
}

interface FilterOption {
  value: string;
  label: string;
}

// ============================================================================
// CONSTANTS
// ============================================================================
const CURRENT_YEAR = new Date().getFullYear();
const YEAR_OPTIONS: FilterOption[] = Array.from({ length: 20 }, (_, i) => ({
  value: (CURRENT_YEAR - i).toString(),
  label: (CURRENT_YEAR - i).toString()
}));

const BRAND_OPTIONS: FilterOption[] = [
  { value: "all", label: "All Brands" },
  { value: "Maruti Suzuki", label: "Maruti Suzuki" },
  { value: "Hyundai", label: "Hyundai" },
  { value: "Tata", label: "Tata" },
  { value: "Mahindra", label: "Mahindra" },
  { value: "Honda", label: "Honda" },
  { value: "Toyota", label: "Toyota" },
  { value: "Kia", label: "Kia" },
];

const CITY_OPTIONS: FilterOption[] = [
  { value: "all", label: "All Cities" },
  { value: "Hyderabad", label: "🚀 Hyderabad" },
  { value: "Delhi NCR", label: "Delhi NCR" },
  { value: "Mumbai", label: "Mumbai" },
  { value: "Bangalore", label: "Bangalore" },
  { value: "Chennai", label: "Chennai" },
  { value: "Pune", label: "Pune" },
];

const BUDGET_OPTIONS: FilterOption[] = [
  { value: "all", label: "Any Budget" },
  { value: "0-200000", label: "Under ₹2L" },
  { value: "200000-500000", label: "₹2L - ₹5L" },
  { value: "500000-1000000", label: "₹5L - ₹10L" },
  { value: "1000000-1500000", label: "₹10L - ₹15L" },
  { value: "1500000-99999999", label: "Above ₹15L" },
];

const FUEL_OPTIONS: FilterOption[] = [
  { value: "all", label: "All Fuels" },
  { value: "Petrol", label: "Petrol" },
  { value: "Diesel", label: "Diesel" },
  { value: "CNG", label: "CNG" },
  { value: "Electric", label: "Electric" },
];

// Animation variants
const FADE_IN_UP = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
};

const FADE_IN = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
};

const ORB_ANIMATION_1 = {
  x: [0, 100, 0],
  y: [0, 50, 0],
  scale: [1, 1.2, 1],
};

const ORB_ANIMATION_2 = {
  x: [0, -80, 0],
  y: [0, -60, 0],
  scale: [1, 1.3, 1],
};

const ORB_ANIMATION_3 = {
  scale: [1, 1.4, 1],
  rotate: [0, 180, 360],
};

// ============================================================================
// CHILD COMPONENTS
// ============================================================================
const BackgroundEffects = () => (
  <div className="absolute inset-0">
    {/* Animated Gradient Orbs */}
    <motion.div
      className="absolute top-0 left-0 w-[600px] h-[600px] rounded-full"
      style={{
        background: 'radial-gradient(circle, rgba(255,107,53,0.15) 0%, transparent 70%)',
      }}
      animate={ORB_ANIMATION_1}
      transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
    />
    <motion.div
      className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full"
      style={{
        background: 'radial-gradient(circle, rgba(78,205,196,0.12) 0%, transparent 70%)',
      }}
      animate={ORB_ANIMATION_2}
      transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
    />
    <motion.div
      className="absolute top-1/2 left-1/2 w-[400px] h-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full"
      style={{
        background: 'radial-gradient(circle, rgba(255,107,53,0.08) 0%, transparent 70%)',
      }}
      animate={ORB_ANIMATION_3}
      transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
    />

    {/* Grid Pattern */}
    <div 
      className="absolute inset-0 opacity-[0.03]"
      style={{
        backgroundImage: `
          linear-gradient(rgba(255,107,53,0.3) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,107,53,0.3) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
      }}
    />

    {/* Noise Texture */}
    <div 
      className="absolute inset-0 opacity-[0.015] mix-blend-overlay"
      style={{
        backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 400 400\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' /%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\' /%3E%3C/svg%3E")',
      }}
    />
  </div>
);

const StatsDisplay = ({ heroStats, statsLoading }: { heroStats?: HeroStats; statsLoading: boolean }) => {
  if (statsLoading) {
    return <div className="text-gray-400 animate-pulse">Loading live data...</div>;
  }

  if (!heroStats) {
    return <div className="text-gray-300">Verified listings from multiple platforms · No paid listings</div>;
  }

  return (
    <>
      <motion.div 
        className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10"
        whileHover={{ scale: 1.05, borderColor: 'rgba(255,107,53,0.3)' }}
        transition={{ duration: 0.2 }}
      >
        <TrendingUp className="w-5 h-5 text-green-400" />
        <span className="font-bold text-orange-400 text-xl">{heroStats.totalListings.toLocaleString()}+</span>
        <span className="text-gray-300 font-medium">verified cars</span>
      </motion.div>
      <span className="text-gray-600 text-2xl">•</span>
      <div className="text-gray-300 font-medium">
        from <span className="text-orange-400 font-bold text-xl">{heroStats.totalPlatforms}</span> platforms
      </div>
      <span className="hidden sm:inline text-gray-600 text-2xl">•</span>
      <div className="text-gray-300 font-medium">No paid listings</div>
    </>
  );
};

const FilterSelect = ({ 
  value, 
  onValueChange, 
  options, 
  placeholder, 
  testId, 
  className = "h-10" 
}: {
  value: string;
  onValueChange: (value: string) => void;
  options: FilterOption[];
  placeholder: string;
  testId: string;
  className?: string;
}) => (
  <Select value={value} onValueChange={onValueChange}>
    <SelectTrigger className={className} data-testid={testId}>
      <SelectValue placeholder={placeholder} />
    </SelectTrigger>
    <SelectContent>
      {options.map(option => (
        <SelectItem key={option.value} value={option.value}>
          {option.label}
        </SelectItem>
      ))}
    </SelectContent>
  </Select>
);

const TrustBadge = ({ 
  icon: Icon, 
  text, 
  gradient, 
  testId 
}: {
  icon: React.ComponentType<{ className?: string }>;
  text: string;
  gradient: string;
  testId: string;
}) => (
  <motion.div 
    whileHover={{ scale: 1.08, y: -5 }}
    transition={{ type: 'spring', stiffness: 300 }}
    className={`flex items-center gap-2.5 px-6 py-3.5 rounded-full ${gradient} backdrop-blur-xl shadow-lg`} 
    data-testid={testId}
  >
    <div className={`p-1.5 rounded-full ${gradient.split(' ')[0]}/20`}>
      <Icon className="w-5 h-5" />
    </div>
    <span className="text-sm font-bold">{text}</span>
  </motion.div>
);

// ============================================================================
// MAIN COMPONENT
// ============================================================================
export default function HeroSection({ 
  onSearch, 
  hasSearched = false, 
  isSearching = false, 
  redirectToResults = false 
}: HeroSearchProps) {
  const [, setLocation] = useLocation();
  
  // State for filters
  const [filters, setFilters] = useState<SearchFilters>({
    brand: "",
    budget: "",
    city: "",
    fuelType: "",
    year: "",
  });

  // Fetch dynamic hero stats
  const { data: heroStats, isLoading: statsLoading } = useQuery<HeroStats>({
    queryKey: ['/api/hero-stats'],
    refetchInterval: 60000,
    staleTime: 30000,
  });

  // Handlers
  const updateFilter = useCallback((key: keyof SearchFilters, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  }, []);

  const handleSearch = useCallback(() => {
    if (redirectToResults) {
      const params = new URLSearchParams();
      Object.entries(filters).forEach(([key, value]) => {
        if (value && value !== "all") {
          params.set(key, value);
        }
      });
      
      const queryString = params.toString();
      const path = queryString ? `/results?${queryString}` : '/results';
      setLocation(path);
    } else {
      const cleanFilters: SearchFilters = {};
      Object.entries(filters).forEach(([key, value]) => {
        if (value && value !== "all") {
          cleanFilters[key as keyof SearchFilters] = value;
        }
      });
      onSearch(cleanFilters);
    }
  }, [filters, redirectToResults, onSearch, setLocation]);

  return (
    <section className="relative min-h-[95vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-950 via-gray-900 to-black">
      <BackgroundEffects />

      {/* Spotlight Effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/40 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto w-full relative z-10 px-4 sm:px-6 lg:px-8 py-20">
        
        {/* Enhanced Headline */}
        <div className="text-center mb-12 space-y-6">
          <motion.div 
            initial={FADE_IN_UP.initial}
            animate={FADE_IN_UP.animate}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full mb-6
                       bg-gradient-to-r from-orange-500/10 via-orange-500/5 to-transparent
                       border border-orange-500/20 backdrop-blur-xl
                       hover:border-orange-500/40 transition-all duration-300"
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            >
              <Sparkles className="h-5 w-5 text-orange-400" />
            </motion.div>
            <span className="text-sm font-semibold bg-gradient-to-r from-orange-200 to-orange-400 bg-clip-text text-transparent">
              India's #1 Trusted Car Discovery Platform
            </span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold leading-[1.1] tracking-tight"
          >
            <span className="block text-white mb-4">
              One trusted place for
            </span>
            <motion.span 
              className="block bg-gradient-to-r from-[#FF6B35] via-[#FF8C61] to-[#4ECDC4] bg-clip-text text-transparent"
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
              style={{ 
                backgroundSize: '200% auto',
                textShadow: '0 0 80px rgba(255,107,53,0.3)',
              }}
            >
              every verified car
            </motion.span>
          </motion.h1>
          
          <motion.div 
            initial={FADE_IN.initial}
            animate={FADE_IN.animate}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-base sm:text-lg"
          >
            <StatsDisplay heroStats={heroStats} statsLoading={statsLoading} />
          </motion.div>
        </div>

        {/* Central Search Card */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="max-w-5xl mx-auto mb-10" 
          data-testid="hero-search-form"
        >
          <div className="relative">
            {/* Glow Effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-orange-600 via-orange-500 to-cyan-500 rounded-3xl blur-2xl opacity-20 group-hover:opacity-30 transition duration-1000" />
            
            {/* Search Card */}
            <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-3xl p-6 sm:p-8 
                           border border-white/20 hover:border-orange-500/30 transition-all duration-500 
                           shadow-2xl hover:shadow-orange-500/10">
              
              {/* Desktop: Grid Layout */}
              <div className="hidden md:grid md:grid-cols-5 gap-3 mb-4">
                <FilterSelect
                  value={filters.brand || ""}
                  onValueChange={(v) => updateFilter('brand', v)}
                  options={BRAND_OPTIONS}
                  placeholder="Brand"
                  testId="select-brand"
                />
                <FilterSelect
                  value={filters.city || ""}
                  onValueChange={(v) => updateFilter('city', v)}
                  options={CITY_OPTIONS}
                  placeholder="City"
                  testId="select-city"
                />
                <FilterSelect
                  value={filters.budget || ""}
                  onValueChange={(v) => updateFilter('budget', v)}
                  options={BUDGET_OPTIONS}
                  placeholder="Price"
                  testId="select-budget"
                />
                <FilterSelect
                  value={filters.fuelType || ""}
                  onValueChange={(v) => updateFilter('fuelType', v)}
                  options={FUEL_OPTIONS}
                  placeholder="Fuel"
                  testId="select-fuel-type"
                />
                <FilterSelect
                  value={filters.year || ""}
                  onValueChange={(v) => updateFilter('year', v)}
                  options={[{ value: "all", label: "Any Year" }, ...YEAR_OPTIONS]}
                  placeholder="Year"
                  testId="select-year"
                />
              </div>

              {/* Mobile: Horizontal Scrollable */}
              <div className="md:hidden mb-3 -mx-2 px-2">
                <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide snap-x snap-mandatory">
                  <div className="snap-start shrink-0">
                    <FilterSelect
                      value={filters.brand || ""}
                      onValueChange={(v) => updateFilter('brand', v)}
                      options={BRAND_OPTIONS}
                      placeholder="Brand"
                      testId="select-brand-mobile"
                      className="h-10 w-32"
                    />
                  </div>
                  <div className="snap-start shrink-0">
                    <FilterSelect
                      value={filters.city || ""}
                      onValueChange={(v) => updateFilter('city', v)}
                      options={CITY_OPTIONS}
                      placeholder="City"
                      testId="select-city-mobile"
                      className="h-10 w-32"
                    />
                  </div>
                  <div className="snap-start shrink-0">
                    <FilterSelect
                      value={filters.budget || ""}
                      onValueChange={(v) => updateFilter('budget', v)}
                      options={BUDGET_OPTIONS}
                      placeholder="Price"
                      testId="select-price-mobile"
                      className="h-10 w-32"
                    />
                  </div>
                  <div className="snap-start shrink-0">
                    <FilterSelect
                      value={filters.fuelType || ""}
                      onValueChange={(v) => updateFilter('fuelType', v)}
                      options={FUEL_OPTIONS}
                      placeholder="Fuel"
                      testId="select-fuel-mobile"
                      className="h-10 w-28"
                    />
                  </div>
                  <div className="snap-start shrink-0">
                    <FilterSelect
                      value={filters.year || ""}
                      onValueChange={(v) => updateFilter('year', v)}
                      options={[{ value: "all", label: "Any" }, ...YEAR_OPTIONS.slice(0, 10)]}
                      placeholder="Year"
                      testId="select-year-mobile"
                      className="h-10 w-28"
                    />
                  </div>
                </div>
              </div>
              
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button 
                  onClick={handleSearch}
                  disabled={isSearching}
                  className="w-full h-14 text-lg font-bold 
                             bg-gradient-to-r from-orange-600 to-orange-500 
                             hover:from-orange-500 hover:to-orange-400
                             text-white shadow-2xl shadow-orange-500/30 
                             hover:shadow-orange-500/50
                             transition-all duration-300 rounded-xl
                             border-0"
                  data-testid="button-search-cars"
                >
                  <Search className="mr-2 h-5 w-5" />
                  {isSearching ? 'Searching...' : 'Search Verified Cars'}
                </Button>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Trust Badges */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="flex flex-wrap justify-center gap-4 sm:gap-6 max-w-4xl mx-auto"
        >
          <TrustBadge
            icon={ShieldCheck}
            text="Verified by CarArthX"
            gradient="bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-400/40 shadow-green-500/20 text-green-300"
            testId="badge-verified"
          />
          <TrustBadge
            icon={Sparkles}
            text="AI Powered"
            gradient="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-400/40 shadow-blue-500/20 text-blue-300"
            testId="badge-ai"
          />
          <motion.div 
            whileHover={{ scale: 1.08, y: -5 }}
            transition={{ type: 'spring', stiffness: 300 }}
            className="flex items-center gap-2.5 px-6 py-3.5 rounded-full 
                       bg-gradient-to-r from-purple-500/20 to-pink-500/20 
                       border border-purple-400/40 backdrop-blur-xl
                       shadow-lg shadow-purple-500/20" 
            data-testid="badge-no-paid"
          >
            <div className="p-1.5 bg-purple-500/20 rounded-full">
              <span className="text-lg">🚫</span>
            </div>
            <span className="text-sm font-bold text-purple-300">No Paid Listings</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}