import { useState, useMemo, useEffect, useCallback, useReducer } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { FullWidthLayout } from "@/components/layout";
import HeroSection from "@/components/hero-section";
import ImprovedHeader from "@/components/ImprovedHeader";
import UnifiedFilters from "@/components/unified-filters";
import TheAssistant from "@/components/the-assistant";
import MinimalCarCard from "@/components/minimal-car-card";
import FeaturedListingModal from "@/components/featured-listing-modal";
import SearchLimitPopup from "@/components/search-limit-popup";
import { HapticProvider, useHapticFeedback, HapticButton } from "@/components/haptic-feedback";
import { SEOHead, createWebsiteSchema, createOrganizationSchema } from "@/components/seo-head";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ChevronLeft, ChevronRight, Search, Globe, Star, Crown, MessageSquare, Users, Phone, Loader2, AlertCircle } from "lucide-react";
import { apiRequest, queryClient as globalQueryClient } from "@/lib/queryClient";
import { type CarListing } from "@shared/schema";
import { hasValidImages } from "@/lib/car-utils";
import { BrandWordmark } from "@/components/brand-wordmark";
import { Link } from "wouter";
import { FAQSection } from "@/components/faq-section";
import KeyInsights from "@/components/key-insights";
import { HowItWorks } from "@/components/HomePage/HowItWorks";
import { TrustSection } from "@/components/HomePage/TrustSection";

// ============================================================================
// TYPES & INTERFACES
// ============================================================================
interface UsageStatus {
  isAuthenticated: boolean;
  searchesLeft: number;
  totalLimit: number;
}

interface SearchState {
  filters: Record<string, any>;
  sortBy: string;
  hasSearched: boolean;
}

type SearchAction =
  | { type: 'SET_FILTERS'; payload: Record<string, any> }
  | { type: 'SET_SORT'; payload: string }
  | { type: 'SET_SEARCHED'; payload: boolean }
  | { type: 'RESET_SEARCH' };

interface ModalState {
  contact: { isOpen: boolean; car: { id: string; title: string } | null };
  featured: { isOpen: boolean; car: { id: string; title: string } | null };
  searchLimit: { isOpen: boolean; data: any };
}

// ============================================================================
// REDUCER
// ============================================================================
const searchReducer = (state: SearchState, action: SearchAction): SearchState => {
  switch (action.type) {
    case 'SET_FILTERS':
      return { ...state, filters: action.payload, hasSearched: true };
    case 'SET_SORT':
      return { ...state, sortBy: action.payload };
    case 'SET_SEARCHED':
      return { ...state, hasSearched: action.payload };
    case 'RESET_SEARCH':
      return { filters: {}, sortBy: 'price-low', hasSearched: false };
    default:
      return state;
  }
};

// ============================================================================
// CUSTOM HOOKS
// ============================================================================
const useCarSearch = (filters: Record<string, any>) => {
  const queryClient = useQueryClient();
  const queryKey = useMemo(() => 
    ["/api/marketplace/search", JSON.stringify(filters)], 
    [JSON.stringify(filters)]
  );

  return useQuery<CarListing[]>({
    queryKey,
    queryFn: async () => {
      const searchFilters = {
        brand: filters.brand,
        model: filters.model,
        priceMin: filters.priceMin,
        priceMax: filters.priceMax,
        fuelType: filters.fuelType ? [filters.fuelType] : undefined,
        transmission: filters.transmission ? [filters.transmission] : undefined,
        city: filters.city,
        sortBy: "price",
        sortOrder: "asc",
        limit: 50
      };

      try {
        const response = await apiRequest('POST', '/api/marketplace/search', searchFilters);
        const result = await response.json();
        
        // Refresh usage status after successful search
        queryClient.invalidateQueries({ queryKey: ["/api/usage/status"] });
        
        return result.listings || [];
      } catch (error: any) {
        if (error.isSearchLimitExceeded) {
          throw { type: 'SEARCH_LIMIT', data: error.data };
        }
        throw error;
      }
    },
    enabled: Object.keys(filters).length > 0,
    staleTime: 30000, // Cache for 30 seconds
    retry: 1,
  });
};

const useFavorites = () => {
  const [favorites, setFavorites] = useState<Set<string>>(() => {
    if (typeof window === 'undefined') return new Set();
    try {
      const saved = localStorage.getItem('car-favorites');
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
      return new Set();
    }
  });

  const toggleFavorite = useCallback((carId: string) => {
    setFavorites(prev => {
      const next = new Set(prev);
      if (next.has(carId)) {
        next.delete(carId);
      } else {
        next.add(carId);
      }
      try {
        localStorage.setItem('car-favorites', JSON.stringify([...next]));
      } catch (e) {
        console.error('Failed to save favorites:', e);
      }
      return next;
    });
  }, []);

  return { favorites, toggleFavorite };
};

const useModalState = () => {
  const [modals, setModals] = useState<ModalState>({
    contact: { isOpen: false, car: null },
    featured: { isOpen: false, car: null },
    searchLimit: { isOpen: false, data: null },
  });

  const openContactModal = useCallback((car: { id: string; title: string }) => {
    setModals(prev => ({
      ...prev,
      contact: { isOpen: true, car }
    }));
  }, []);

  const closeContactModal = useCallback(() => {
    setModals(prev => ({
      ...prev,
      contact: { isOpen: false, car: null }
    }));
  }, []);

  const openFeaturedModal = useCallback((car: { id: string; title: string }) => {
    setModals(prev => ({
      ...prev,
      featured: { isOpen: true, car }
    }));
  }, []);

  const closeFeaturedModal = useCallback(() => {
    setModals(prev => ({
      ...prev,
      featured: { isOpen: false, car: null }
    }));
  }, []);

  const openSearchLimitModal = useCallback((data: any) => {
    setModals(prev => ({
      ...prev,
      searchLimit: { isOpen: true, data }
    }));
  }, []);

  const closeSearchLimitModal = useCallback(() => {
    setModals(prev => ({
      ...prev,
      searchLimit: { isOpen: false, data: null }
    }));
  }, []);

  return {
    modals,
    openContactModal,
    closeContactModal,
    openFeaturedModal,
    closeFeaturedModal,
    openSearchLimitModal,
    closeSearchLimitModal,
  };
};

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================
const sortCars = (cars: CarListing[], sortBy: string): CarListing[] => {
  return [...cars].sort((a, b) => {
    // First priority: Listings with images come first
    const aHasImages = hasValidImages(a);
    const bHasImages = hasValidImages(b);
    
    if (aHasImages && !bHasImages) return -1;
    if (!aHasImages && bHasImages) return 1;
    
    // Second priority: Apply user's selected sort criteria
    switch (sortBy) {
      case "price-low":
        return parseFloat(a.price) - parseFloat(b.price);
      case "price-high":
        return parseFloat(b.price) - parseFloat(a.price);
      case "year-new":
        return b.year - a.year;
      case "mileage-low":
        return (a.mileage || 0) - (b.mileage || 0);
      default:
        return 0;
    }
  });
};

const convertHeroSearchToFilters = (searchFilters: any): Record<string, any> => {
  const newFilters: Record<string, any> = {};
  
  if (searchFilters.brand && searchFilters.brand !== "all") {
    newFilters.brand = searchFilters.brand;
  }
  if (searchFilters.city && searchFilters.city !== "all") {
    newFilters.city = searchFilters.city;
  }
  if (searchFilters.fuelType && searchFilters.fuelType !== "all") {
    newFilters.fuelType = searchFilters.fuelType;
  }
  if (searchFilters.budget && searchFilters.budget !== "all") {
    const [min, max] = searchFilters.budget.split("-").map(Number);
    if (min) newFilters.priceMin = min;
    if (max && max !== 99999999) newFilters.priceMax = max;
  }
  
  return newFilters;
};

const convertFilterChangeToFilters = (filterData: any): Record<string, any> => {
  const newFilters: Record<string, any> = {};
  
  // Handle budget range
  if (filterData.budgetRange && Array.isArray(filterData.budgetRange) && filterData.budgetRange.length >= 2) {
    if (filterData.budgetRange[0] > 0 || filterData.budgetRange[1] < 2000000) {
      newFilters.priceMin = filterData.budgetRange[0];
      newFilters.priceMax = filterData.budgetRange[1];
    }
  }
  
  // Handle other filters
  if (filterData.brand && filterData.brand !== 'all') {
    newFilters.brand = filterData.brand;
  }
  if (filterData.model) {
    newFilters.model = filterData.model;
  }
  if (filterData.fuelType && filterData.fuelType !== 'all') {
    newFilters.fuelType = filterData.fuelType;
  }
  if (filterData.transmission && filterData.transmission !== 'all') {
    newFilters.transmission = filterData.transmission;
  }
  if (filterData.city && filterData.city !== 'all') {
    newFilters.city = filterData.city;
  }
  if (filterData.location) {
    newFilters.city = filterData.location;
  }
  
  return newFilters;
};

// ============================================================================
// CHILD COMPONENTS
// ============================================================================
const LoadingSkeleton = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
    {[...Array(6)].map((_, i) => (
      <div key={i} className="bg-card border border-border rounded-lg overflow-hidden animate-pulse">
        <div className="w-full h-48 bg-muted"></div>
        <div className="p-4 space-y-3">
          <div className="h-6 bg-muted rounded w-3/4"></div>
          <div className="h-8 bg-muted rounded w-1/2"></div>
        </div>
      </div>
    ))}
  </div>
);

const EmptyState = () => (
  <div className="text-center py-12" data-testid="text-no-results">
    <Search className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
    <p className="text-muted-foreground text-lg mb-2">No cars found matching your criteria.</p>
    <p className="text-muted-foreground text-sm">Try adjusting your filters to see more results.</p>
  </div>
);

const SearchHeader = ({ count, sortBy, onSortChange }: { 
  count: number; 
  sortBy: string; 
  onSortChange: (value: string) => void 
}) => (
  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4 sm:mb-6">
    <h2 className="text-xl sm:text-2xl font-bold" data-testid="text-results-title">
      Verified Cars in India ({count})
    </h2>
    <div className="flex items-center space-x-2 sm:space-x-4 w-full sm:w-auto">
      <span className="text-muted-foreground text-sm">Sort:</span>
      <Select value={sortBy} onValueChange={onSortChange}>
        <SelectTrigger className="w-full sm:w-48 min-h-[44px]" data-testid="select-sort">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="price-low">Price: Low to High</SelectItem>
          <SelectItem value="price-high">Price: High to Low</SelectItem>
          <SelectItem value="year-new">Year: Newest First</SelectItem>
          <SelectItem value="mileage-low">Mileage: Low to High</SelectItem>
        </SelectContent>
      </Select>
    </div>
  </div>
);

const CarGrid = ({ 
  cars, 
  favorites, 
  onFavoriteToggle, 
  onContactSeller 
}: {
  cars: CarListing[];
  favorites: Set<string>;
  onFavoriteToggle: (id: string) => void;
  onContactSeller: (id: string) => void;
}) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8" data-testid="grid-car-listings">
    {cars.map((car) => (
      <MinimalCarCard
        key={car.id}
        car={car}
        onFavoriteToggle={onFavoriteToggle}
        isFavorite={favorites.has(car.id)}
        onContactSeller={onContactSeller}
      />
    ))}
  </div>
);

const ContactSellerDialog = ({ 
  isOpen, 
  onClose, 
  car, 
  onContact 
}: {
  isOpen: boolean;
  onClose: () => void;
  car: { id: string; title: string } | null;
  onContact: () => void;
}) => (
  <Dialog open={isOpen} onOpenChange={onClose}>
    <DialogContent className="max-w-md">
      <DialogHeader>
        <DialogTitle className="flex items-center gap-2">
          <Phone className="w-5 h-5" />
          Contact Seller
        </DialogTitle>
      </DialogHeader>
      <div className="space-y-4">
        <p className="text-sm text-muted-foreground">
          {car?.title && `Interested in "${car.title}"`}
        </p>
        <div className="flex flex-col gap-3">
          <HapticButton 
            className="w-full" 
            hapticType="button"
            onClick={onContact}
          >
            <Phone className="w-4 h-4 mr-2" />
            Get Seller Contact
          </HapticButton>
          <Button 
            variant="outline" 
            onClick={onClose}
            className="w-full"
          >
            Cancel
          </Button>
        </div>
      </div>
    </DialogContent>
  </Dialog>
);

// ============================================================================
// MAIN COMPONENT
// ============================================================================
function HomeContent() {
  const queryClient = useQueryClient();
  const { feedback } = useHapticFeedback();
  
  // State management
  const [searchState, dispatchSearch] = useReducer(searchReducer, {
    filters: {},
    sortBy: 'price-low',
    hasSearched: false,
  });

  const { favorites, toggleFavorite } = useFavorites();
  const {
    modals,
    openContactModal,
    closeContactModal,
    openFeaturedModal,
    closeFeaturedModal,
    openSearchLimitModal,
    closeSearchLimitModal,
  } = useModalState();

  // Data fetching
  const { data: cars = [], isLoading, error } = useCarSearch(searchState.filters);
  
  const { data: usageStatusData } = useQuery({
    queryKey: ["/api/usage/status"],
    refetchOnWindowFocus: true,
    staleTime: 5 * 60 * 1000,
  });

  // Handle search limit errors
  useEffect(() => {
    if (error && (error as any)?.type === 'SEARCH_LIMIT') {
      openSearchLimitModal((error as any).data);
    }
  }, [error, openSearchLimitModal]);

  // Memoized computed values
  const sortedCars = useMemo(() => 
    sortCars(cars, searchState.sortBy), 
    [cars, searchState.sortBy]
  );

  const dynamicSEO = useMemo(() => {
    const hasFilters = Object.keys(searchState.filters).length > 0;
    let title = "CarArth - India's Very Own Used Car Search Engine";
    let description = "India's very own used car search engine. Compare cars across platforms, discover true value with AI intelligence. Buy & sell with confidence on CarArth.";
    
    if (hasFilters) {
      const filterParts = [];
      if (searchState.filters.brand) filterParts.push(searchState.filters.brand);
      if (searchState.filters.model) filterParts.push(searchState.filters.model);
      if (searchState.filters.city) filterParts.push(`in ${searchState.filters.city}`);
      if (searchState.filters.fuelType) filterParts.push(searchState.filters.fuelType);
      
      if (filterParts.length > 0) {
        title = `${filterParts.join(' ')} Used Cars - CarArth`;
        description = `Find ${filterParts.join(' ')} used cars on CarArth. Compare prices across all major platforms with AI intelligence. Authentic listings, verified sellers.`;
      }
    }
    
    return { title, description };
  }, [searchState.filters]);

  const structuredData = useMemo(() => {
    const baseSchema = createWebsiteSchema();
    const orgSchema = createOrganizationSchema();
    
    const itemListSchema = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "CarArth Key Platform Features",
      "description": "AI-powered features that make CarArth India's leading used car search engine",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "AI-Verified Listings",
          "description": "Multi-LLM checks using Gemini for OCR and Claude for compliance ensure trust and accuracy in every car listing"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Carbon Savings Dashboard",
          "description": "Quantifies CO₂ reductions for each sale, promoting eco-friendly choices and sustainable automotive practices"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "One-Upload Syndication",
          "description": "Maximizes reach by distributing listings to platforms like OLX, Cars24, CarDekho, and Facebook Marketplace automatically"
        }
      ]
    };
    
    const faqSchema = {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is CarArth.com?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "CarArth.com is India's first AI-powered used car search engine for both buyers and sellers, bringing listings from multiple sources into one smart, unified experience."
          }
        },
        {
          "@type": "Question",
          "name": "How does CarArth find cars from multiple platforms?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "CarArth uses legally compliant web crawlers (Firecrawl and Apify) to fetch publicly available listings and organize them for easier discovery."
          }
        }
      ]
    };
    
    return {
      "@context": "https://schema.org",
      "@graph": [baseSchema, orgSchema, itemListSchema, faqSchema]
    };
  }, []);

  // Event handlers
  const handleHeroSearch = useCallback((searchFilters: any) => {
    const newFilters = convertHeroSearchToFilters(searchFilters);
    dispatchSearch({ type: 'SET_FILTERS', payload: newFilters });
    feedback.selection();
  }, [feedback]);

  const handleFilterChange = useCallback((filterData: any) => {
    const newFilters = convertFilterChangeToFilters(filterData);
    dispatchSearch({ type: 'SET_FILTERS', payload: newFilters });
    feedback.selection();
  }, [feedback]);

  const handleFavoriteToggle = useCallback((carId: string) => {
    toggleFavorite(carId);
    feedback.selection();
  }, [toggleFavorite, feedback]);

  const handleContactSeller = useCallback((carId: string) => {
    const car = cars.find(c => c.id === carId);
    if (car) {
      feedback.button();
      openContactModal({ id: carId, title: car.title });
    }
  }, [cars, feedback, openContactModal]);

  const handleContactAction = useCallback(() => {
    feedback.success();
    console.log('📞 Contact seller for car:', modals.contact.car?.id);
    closeContactModal();
  }, [feedback, modals.contact.car, closeContactModal]);

  const handleSortChange = useCallback((value: string) => {
    dispatchSearch({ type: 'SET_SORT', payload: value });
    feedback.selection();
  }, [feedback]);

  return (
    <FullWidthLayout>
      <SEOHead 
        title={dynamicSEO.title}
        description={dynamicSEO.description}
        keywords="used cars India, car search engine, compare cars, authentic car listings, AI car recommendations, cross-platform car search, car marketplace India, used car price comparison, CarDekho, OLX, Cars24"
        structuredData={structuredData}
        canonical="https://www.cararth.com/"
      />
      
      {/* New Improved Header */}
      <ImprovedHeader />
      
      <div>
        <HeroSection 
          onSearch={handleHeroSearch}
          hasSearched={searchState.hasSearched}
          isSearching={isLoading}
        />
        
        {!searchState.hasSearched && <HowItWorks />}
        
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-6 sm:py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <aside className="lg:w-1/4 space-y-6">
              <UnifiedFilters 
                filters={searchState.filters}
                onFiltersChange={handleFilterChange}
                onSearch={() => {}}
              />
              
              <div className="hidden lg:block">
                <div className="scale-90 transform origin-top">
                  <TheAssistant 
                    isAuthenticated={false}
                    userEmail={null}
                  />
                </div>
              </div>
            </aside>
            
            {/* Main Content */}
            <main className="lg:w-3/4">
              {isLoading && <LoadingSkeleton />}
              
              {!isLoading && sortedCars.length > 0 && (
                <>
                  <SearchHeader 
                    count={sortedCars.length}
                    sortBy={searchState.sortBy}
                    onSortChange={handleSortChange}
                  />
                  <CarGrid 
                    cars={sortedCars}
                    favorites={favorites}
                    onFavoriteToggle={handleFavoriteToggle}
                    onContactSeller={handleContactSeller}
                  />
                </>
              )}
              
              {!isLoading && sortedCars.length === 0 && searchState.hasSearched && (
                <EmptyState />
              )}
            </main>
          </div>
          
          {searchState.hasSearched && <TrustSection />}
          
          {/* Enterprise Partnership Section */}
          <div className="mt-6 sm:mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 rounded-xl p-4 sm:p-6 border border-blue-200 dark:border-blue-800">
            <div className="text-center">
              <h3 className="text-xl sm:text-2xl font-bold text-blue-800 dark:text-blue-200 mb-2 sm:mb-3">
                Enterprise Partnerships & Subscriptions
              </h3>
              <p className="text-sm sm:text-base text-blue-700 dark:text-blue-300 mb-3 sm:mb-4 max-w-2xl mx-auto">
                Looking for bulk car data, API access, or custom automotive solutions? Partner with CarArth for enterprise-level services.
              </p>
              <Button 
                onClick={() => {
                  window.location.href = 'mailto:connect@cararth.com?subject=Enterprise Partnership Inquiry&body=Hi! I\'m interested in enterprise partnerships and subscriptions with CarArth. Please share more details about your enterprise services.';
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 sm:px-6 py-3 rounded-lg font-semibold text-sm sm:text-base min-h-[44px]"
                data-testid="button-enterprise-contact"
              >
                📧 email us: connect@cararth.com
              </Button>
            </div>
          </div>
        </div>
      </div>

      {!searchState.hasSearched && <TrustSection />}
      
      <KeyInsights />
      <FAQSection />

      {/* Modals */}
      <SearchLimitPopup
        isOpen={modals.searchLimit.isOpen}
        onClose={closeSearchLimitModal}
        onSignUp={() => console.log('🚀 Sign up clicked')}
        onLogin={() => console.log('🔑 Login clicked')}
        data={modals.searchLimit.data}
      />

      <ContactSellerDialog
        isOpen={modals.contact.isOpen}
        onClose={closeContactModal}
        car={modals.contact.car}
        onContact={handleContactAction}
      />
    </FullWidthLayout>
  );
}

// ============================================================================
// EXPORTS
// ============================================================================
export default function Home() {
  return (
    <HapticProvider>
      <HomeContent />
    </HapticProvider>
  );
}