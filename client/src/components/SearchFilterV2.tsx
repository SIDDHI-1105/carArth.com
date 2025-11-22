import { useState, useRef, useEffect } from 'react';
import { FiSearch, FiMessageCircle, FiChevronDown } from 'react-icons/fi';

interface SearchFilterV2Props {
  brands: string[];
  cities: string[];
  fuels: string[];
  onFilterChange: (key: 'brand' | 'city' | 'fuel' | 'sort', value: string) => void;
  onSearch: (query: string) => void;
  onAssistantClick: () => void;
  assistantChatsLeft: number;
}

type FilterKey = 'brand' | 'city' | 'fuel' | 'sort';

interface DropdownState {
  brand: boolean;
  city: boolean;
  fuel: boolean;
  sort: boolean;
}

export default function SearchFilterV2({
  brands,
  cities,
  fuels,
  onFilterChange,
  onSearch,
  onAssistantClick,
  assistantChatsLeft,
}: SearchFilterV2Props) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilters, setSelectedFilters] = useState({
    brand: 'All Brands',
    city: 'All Cities',
    fuel: 'All Fuel',
    sort: 'Most Relevant',
  });
  const [openDropdown, setOpenDropdown] = useState<DropdownState>({
    brand: false,
    city: false,
    fuel: false,
    sort: false,
  });

  const dropdownRef = useRef<HTMLDivElement>(null);

  const sortOptions = ['Most Relevant', 'Price: Low to High', 'Price: High to Low', 'Year: Newest', 'Year: Oldest'];

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpenDropdown({ brand: false, city: false, fuel: false, sort: false });
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleDropdown = (key: FilterKey) => {
    setOpenDropdown((prev) => ({
      brand: false,
      city: false,
      fuel: false,
      sort: false,
      [key]: !prev[key],
    }));
  };

  const handleFilterSelect = (key: FilterKey, value: string) => {
    setSelectedFilters((prev) => ({ ...prev, [key]: value }));
    onFilterChange(key, value);
    setOpenDropdown((prev) => ({ ...prev, [key]: false }));
  };

  const handleSearchSubmit = () => {
    if (searchQuery.trim()) {
      onSearch(searchQuery);
    }
  };

  const FilterPill = ({ 
    label, 
    value, 
    options, 
    filterKey 
  }: { 
    label: string; 
    value: string; 
    options: string[]; 
    filterKey: FilterKey;
  }) => (
    <div className="relative">
      <button
        onClick={() => toggleDropdown(filterKey)}
        className="h-11 px-4 rounded-full border border-gray-200 dark:border-gray-700
                 bg-white dark:bg-gray-800
                 text-gray-700 dark:text-gray-300
                 hover:shadow-md hover:-translate-y-0.5
                 transition-all duration-200
                 flex items-center gap-2 whitespace-nowrap text-sm font-medium
                 min-w-[120px] justify-between"
      >
        <span className="truncate">{value}</span>
        <FiChevronDown className={`w-4 h-4 transition-transform ${openDropdown[filterKey] ? 'rotate-180' : ''}`} />
      </button>

      {openDropdown[filterKey] && (
        <div className="absolute top-full mt-2 left-0 w-48 bg-white dark:bg-gray-800 
                      rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700
                      py-2 z-50 max-h-64 overflow-y-auto">
          {options.map((option) => (
            <button
              key={option}
              onClick={() => handleFilterSelect(filterKey, option)}
              className={`w-full px-4 py-2.5 text-left text-sm hover:bg-gray-100 dark:hover:bg-gray-700
                        transition-colors ${
                          value === option
                            ? 'text-orange-600 dark:text-orange-400 font-medium'
                            : 'text-gray-700 dark:text-gray-300'
                        }`}
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div ref={dropdownRef} className="w-full">
      {/* Desktop Layout */}
      <div className="hidden md:flex items-center gap-3 flex-wrap lg:flex-nowrap">
        {/* Filter Pills */}
        <FilterPill
          label="Brand"
          value={selectedFilters.brand}
          options={['All Brands', ...brands]}
          filterKey="brand"
        />
        <FilterPill
          label="City"
          value={selectedFilters.city}
          options={['All Cities', ...cities]}
          filterKey="city"
        />
        <FilterPill
          label="Fuel"
          value={selectedFilters.fuel}
          options={['All Fuel', ...fuels]}
          filterKey="fuel"
        />
        <FilterPill
          label="Sort"
          value={selectedFilters.sort}
          options={sortOptions}
          filterKey="sort"
        />

        {/* Divider */}
        <div className="hidden lg:block h-8 w-px bg-gray-200 dark:bg-gray-700 mx-2" />

        {/* Search Input */}
        <div className="flex-1 min-w-[300px] relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearchSubmit()}
            placeholder="Try 'Swift under 5 lakhs' or 'Diesel cars in Delhi'..."
            className="w-full h-11 pl-5 pr-12 rounded-full
                     bg-white dark:bg-gray-800
                     text-gray-900 dark:text-white
                     placeholder:text-gray-500 dark:placeholder:text-gray-400
                     border border-gray-200 dark:border-gray-700
                     shadow-sm hover:shadow-md
                     focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent
                     transition-all duration-200"
          />
          <button
            onClick={handleSearchSubmit}
            className="absolute right-1 top-1 h-9 w-9 rounded-full
                     bg-orange-500 hover:bg-orange-600
                     text-white
                     flex items-center justify-center
                     transition-colors duration-200
                     focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2"
            aria-label="Search"
          >
            <FiSearch className="w-4 h-4" />
          </button>
        </div>

        {/* AI Assistant Pill */}
        <button
          onClick={onAssistantClick}
          className="relative h-11 px-4 rounded-full
                   bg-indigo-600 hover:bg-indigo-700
                   text-white
                   flex items-center gap-2
                   shadow-sm hover:shadow-md hover:-translate-y-0.5
                   transition-all duration-200
                   whitespace-nowrap font-medium text-sm"
        >
          <FiMessageCircle className="w-5 h-5" />
          <span className="hidden lg:inline">AI Assistant</span>
          <span className="lg:hidden">AI</span>
          
          {assistantChatsLeft > 0 && (
            <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full
                           bg-red-500 text-white
                           text-[10px] font-bold
                           grid place-items-center
                           border-2 border-white dark:border-gray-900">
              {assistantChatsLeft}
            </span>
          )}
        </button>
      </div>

      {/* Mobile Layout */}
      <div className="md:hidden space-y-3">
        {/* Row 1: Search + AI */}
        <div className="flex items-center gap-2">
          {/* Search Input */}
          <div className="flex-1 relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearchSubmit()}
              placeholder="Search cars, brands, budget..."
              className="w-full h-11 pl-5 pr-12 rounded-full
                       bg-white dark:bg-gray-800
                       text-gray-900 dark:text-white
                       placeholder:text-gray-400 dark:placeholder:text-gray-500
                       border border-gray-200 dark:border-gray-700
                       shadow-sm
                       focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent
                       transition-all duration-200"
            />
            <button
              onClick={handleSearchSubmit}
              className="absolute right-1 top-1 h-9 w-9 rounded-full
                       bg-orange-500 hover:bg-orange-600
                       text-white
                       flex items-center justify-center
                       transition-colors duration-200"
              aria-label="Search"
            >
              <FiSearch className="w-4 h-4" />
            </button>
          </div>

          {/* AI Assistant Pill */}
          <button
            onClick={onAssistantClick}
            className="relative h-11 w-11 rounded-full
                     bg-indigo-600 hover:bg-indigo-700
                     text-white
                     flex items-center justify-center
                     shadow-sm
                     transition-all duration-200 flex-shrink-0"
            aria-label="AI Assistant"
          >
            <FiMessageCircle className="w-5 h-5" />
            
            {assistantChatsLeft > 0 && (
              <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full
                             bg-red-500 text-white
                             text-[10px] font-bold
                             grid place-items-center
                             border-2 border-white dark:border-gray-900">
                {assistantChatsLeft}
              </span>
            )}
          </button>
        </div>

        {/* Row 2: Filter Pills (Horizontal Scroll) */}
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
          <FilterPill
            label="Brand"
            value={selectedFilters.brand}
            options={['All Brands', ...brands]}
            filterKey="brand"
          />
          <FilterPill
            label="City"
            value={selectedFilters.city}
            options={['All Cities', ...cities]}
            filterKey="city"
          />
          <FilterPill
            label="Fuel"
            value={selectedFilters.fuel}
            options={['All Fuel', ...fuels]}
            filterKey="fuel"
          />
          <FilterPill
            label="Sort"
            value={selectedFilters.sort}
            options={sortOptions}
            filterKey="sort"
          />
        </div>
      </div>
    </div>
  );
}
