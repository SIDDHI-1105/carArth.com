import { FiShield, FiEye, FiDollarSign, FiBarChart2 } from "react-icons/fi";
import { Link } from "wouter";

const trustPoints = [
  {
    icon: FiShield,
    title: "100% Verified",
    description: "Multi-LLM verification using Gemini and Claude ensures authenticity",
    badge: "100% Verified",
    badgeColor: "bg-green-500",
    iconColor: "text-green-500"
  },
  {
    icon: FiEye,
    title: "Unbiased",
    description: "Every listing gets equal visibility based on relevance, not payment",
    badge: "Unbiased",
    badgeColor: "bg-blue-500",
    iconColor: "text-blue-500"
  },
  {
    icon: FiDollarSign,
    title: "Zero Fees",
    description: "Connect directly with verified sellers. No middlemen, no commissions",
    badge: "Zero Fees",
    badgeColor: "bg-orange-500",
    iconColor: "text-orange-500"
  },
  {
    icon: FiBarChart2,
    title: "Data-Driven",
    description: "AI-powered price insights and deal quality scoring for smarter decisions",
    badge: "Data-Driven",
    badgeColor: "bg-purple-500",
    iconColor: "text-purple-500"
  }
];

export function TrustSection() {
  // Schema.org ItemList for trust features
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Why CarArth is Trusted",
    "description": "Key trust and safety features that make CarArth India's most reliable used car platform",
    "itemListElement": trustPoints.map((point, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": point.title,
      "description": point.description
    }))
  };

  return (
    <>
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      
      <section className="py-12 bg-background" data-testid="section-trust">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why CarArth is Trusted
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Built on trust, powered by AI. No compromises on authenticity.
            </p>
          </div>

          {/* 2-row grid: 3 cards top, 1 full-width bottom */}
          <div className="space-y-6">
            {/* Row 1: First 3 cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {trustPoints.slice(0, 3).map((point, index) => {
                const Icon = point.icon;
                return (
                  <div 
                    key={index} 
                    className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-6 hover:shadow-md transition-shadow" 
                    data-testid={`card-trust-${index}`}
                  >
                    <div className="flex items-start gap-3 mb-3">
                      <div className={`w-10 h-10 rounded-lg ${point.badgeColor} bg-opacity-10 flex items-center justify-center flex-shrink-0`}>
                        <Icon className={`w-5 h-5 ${point.iconColor}`} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-bold text-gray-900 dark:text-white">{point.title}</h3>
                          <span className={`text-xs font-semibold px-2 py-0.5 ${point.badgeColor} text-white rounded-full`}>
                            {point.badge}
                          </span>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{point.description}</p>
                  </div>
                );
              })}
            </div>
            
            {/* Row 2: Last card full-width */}
            {trustPoints.slice(3).map((point, index) => {
              const Icon = point.icon;
              return (
                <div 
                  key={index + 3} 
                  className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-6 hover:shadow-md transition-shadow" 
                  data-testid={`card-trust-${index + 3}`}
                >
                  <div className="flex items-start gap-3 mb-3">
                    <div className={`w-10 h-10 rounded-lg ${point.badgeColor} bg-opacity-10 flex items-center justify-center flex-shrink-0`}>
                      <Icon className={`w-5 h-5 ${point.iconColor}`} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold text-gray-900 dark:text-white">{point.title}</h3>
                        <span className={`text-xs font-semibold px-2 py-0.5 ${point.badgeColor} text-white rounded-full`}>
                          {point.badge}
                        </span>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-300">{point.description}</p>
                </div>
              );
            })}
          </div>

          {/* Learn More Link */}
          <div className="mt-8 text-center">
            <Link href="/guides/ai-verified-used-car-trust-india" className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-6 py-3 rounded-full font-semibold shadow-md hover:shadow-lg transition-all">
              Learn more about our AI verification process →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
