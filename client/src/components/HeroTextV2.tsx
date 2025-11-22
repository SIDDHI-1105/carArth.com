import { FiShield, FiDollarSign, FiCpu, FiArrowRight } from 'react-icons/fi';
import { Link } from 'wouter';

interface HeroTextV2Props {
  onSearchClick?: () => void;
  onSellClick?: () => void;
}

export default function HeroTextV2({ onSearchClick, onSellClick }: HeroTextV2Props) {
  const benefits = [
    {
      icon: FiShield,
      title: '100% Verified',
      description: 'AI + RTO checks',
      color: 'text-green-600 dark:text-green-400',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
    },
    {
      icon: FiDollarSign,
      title: 'Zero Fees',
      description: 'Forever free',
      color: 'text-blue-600 dark:text-blue-400',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
    },
    {
      icon: FiCpu,
      title: 'AI Priced',
      description: 'Fair market value',
      color: 'text-purple-600 dark:text-purple-400',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto text-center px-4 sm:px-6">
      {/* Main Headline */}
      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6 leading-tight">
        Discover India's most trusted used-car destination—
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-orange-500">
          without the drama.
        </span>
      </h1>

      {/* Subheadline */}
      <div className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 mb-8 sm:mb-10 max-w-3xl mx-auto leading-relaxed space-y-3">
        <p className="font-medium">
          One search scans <span className="text-orange-600 dark:text-orange-400 font-bold">six platforms</span>, zero fees, AI-verified listings.
        </p>
        <div className="grid sm:grid-cols-2 gap-3 text-base sm:text-lg">
          <p className="text-left sm:text-right">
            <span className="font-semibold text-gray-900 dark:text-white">Sell faster:</span> upload once, we syndicate everywhere.
          </p>
          <p className="text-left">
            <span className="font-semibold text-gray-900 dark:text-white">Buy smarter:</span> save ₹50k on average and 1.2t of CO₂.
          </p>
        </div>
        <p className="text-sm sm:text-base italic text-gray-500 dark:text-gray-400">
          Every pre-owned choice is a greener choice.
        </p>
      </div>

      {/* Benefit Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-10 max-w-3xl mx-auto">
        {benefits.map((benefit, index) => (
          <div
            key={index}
            className={`${benefit.bgColor} rounded-2xl p-5 sm:p-6 
                       border border-gray-200 dark:border-gray-700
                       hover:shadow-lg hover:-translate-y-1
                       transition-all duration-300`}
          >
            <div className="flex flex-col items-center text-center gap-2">
              <div className={`${benefit.color} mb-1`}>
                <benefit.icon className="w-8 h-8 sm:w-10 sm:h-10" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white">
                {benefit.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {benefit.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* CTAs */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
        {/* Primary CTA */}
        <button
          onClick={onSearchClick}
          className="w-full sm:w-auto px-8 py-4 
                   bg-gradient-to-r from-orange-600 to-orange-500 
                   hover:from-orange-500 hover:to-orange-400
                   text-white font-bold text-lg rounded-full
                   shadow-lg shadow-orange-500/30 hover:shadow-xl hover:shadow-orange-500/40
                   hover:-translate-y-0.5
                   transition-all duration-300
                   flex items-center justify-center gap-2
                   min-h-[56px]"
        >
          Search cars now
          <FiArrowRight className="w-5 h-5" />
        </button>

        {/* Secondary CTA */}
        <Link href="/sell">
          <a
            onClick={onSellClick}
            className="w-full sm:w-auto px-8 py-4
                     text-gray-700 dark:text-gray-300 
                     hover:text-orange-600 dark:hover:text-orange-400
                     font-semibold text-lg
                     flex items-center justify-center gap-2
                     transition-colors duration-300
                     min-h-[56px]"
          >
            Sell your car
            <FiArrowRight className="w-5 h-5" />
          </a>
        </Link>
      </div>

      {/* Brand Statement */}
      <div className="mb-6">
        <p className="text-base sm:text-lg font-bold text-gray-900 dark:text-white tracking-wide">
          Verified. Transparent. Effortless.
        </p>
        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mt-2">
          Welcome to <span className="text-orange-600 dark:text-orange-400 font-bold">CarArth</span>.
        </p>
      </div>

      {/* Trust Badge */}
      <div className="flex items-center justify-center gap-2 text-sm text-gray-500 dark:text-gray-400">
        <FiShield className="w-4 h-4" />
        <span>Trusted by 10,000+ users across Hyderabad</span>
      </div>
    </div>
  );
}
