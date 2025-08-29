import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Feature {
  id: number;
  title: string;
  heading: string;
  points: string[];
  gradient: string;
}

const features: Feature[] = [
  {
    id: 1,
    title: "Feature 1 : Smart Analytics",
    heading: "TEXT HEADING DISPLAY",
    points: [
      "Lorem ipsum dolor sit amet consectetur adipiscing elit, sed do eiusmod.",
      "Ut enim minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip.",
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque."
    ],
    gradient: "from-pink-500 via-purple-500 to-blue-600"
  },
  {
    id: 2,
    title: "Feature 2 : Real-time Sync",
    heading: "SEAMLESS CONNECTION",
    points: [
      "Excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit.",
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat.",
      "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit."
    ],
    gradient: "from-blue-500 via-cyan-500 to-teal-600"
  },
  {
    id: 3,
    title: "Feature 3 : Advanced Security",
    heading: "ENTERPRISE PROTECTION",
    points: [
      "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis.",
      "Praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias.",
      "Excepturi sint occaecati cupiditate non provident similique sunt in culpa."
    ],
    gradient: "from-green-500 via-emerald-500 to-cyan-600"
  },
  {
    id: 4,
    title: "Feature 4 : AI Integration",
    heading: "INTELLIGENT AUTOMATION",
    points: [
      "Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus.",
      "Saepe eveniet ut et voluptates repudiandae sint et molestiae non recusandae.",
      "Itaque earum rerum hic tenetur a sapiente delectus ut aut reiciendis."
    ],
    gradient: "from-orange-500 via-red-500 to-pink-600"
  },
  {
    id: 5,
    title: "Feature 5 : Cloud Storage",
    heading: "UNLIMITED CAPACITY",
    points: [
      "Nam libero tempore cum soluta nobis est eligendi optio cumque nihil impedit.",
      "Quo minus id quod maxime placeat facere possimus omnis voluptas assumenda.",
      "Est omnis dolor repellendus temporibus autem quibusdam et aut officiis debitis."
    ],
    gradient: "from-purple-500 via-indigo-500 to-blue-600"
  }
];

export default function FeatureShowcase() {
  const [activeFeature, setActiveFeature] = useState(0);
  const [isSticky, setIsSticky] = useState(false);
  const showcaseRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsSticky(entry.isIntersecting);
      },
      {
        threshold: 0.1,
        rootMargin: '-100px 0px -100px 0px'
      }
    );

    if (showcaseRef.current) {
      observer.observe(showcaseRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isSticky) return;

    const handleScroll = () => {
      if (!containerRef.current) return;
      
      const container = containerRef.current;
      const rect = container.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate scroll progress within the sticky area
      const scrollProgress = Math.max(0, Math.min(1, -rect.top / (rect.height - windowHeight)));
      
      // Map scroll progress to feature index (0-4)
      const newFeatureIndex = Math.min(4, Math.floor(scrollProgress * 5.2));
      
      if (newFeatureIndex !== activeFeature && newFeatureIndex >= 0) {
        setActiveFeature(newFeatureIndex);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isSticky, activeFeature]);

  const handleFeatureClick = (index: number) => {
    setActiveFeature(index);
  };

  const handlePrevious = () => {
    setActiveFeature((prev) => (prev > 0 ? prev - 1 : features.length - 1));
  };

  const handleNext = () => {
    setActiveFeature((prev) => (prev < features.length - 1 ? prev + 1 : 0));
  };

  const currentFeature = features[activeFeature];

  return (
    <div ref={containerRef} className="relative">
      {/* Spacer to create scroll area */}
      <div className="h-screen"></div>
      
      <div 
        ref={showcaseRef}
        className={`${isSticky ? 'sticky top-0' : ''} min-h-screen bg-gray-50 py-20 transition-all duration-300`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-center min-h-[80vh]">
            
            {/* Left Content */}
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="space-y-6">
                <div className="text-blue-500 font-semibold text-lg">
                  Feature No.{activeFeature + 1} -
                </div>
                
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                  {currentFeature.heading}
                </h2>
                
                <ul className="space-y-4 text-gray-600 text-lg">
                  {currentFeature.points.map((point, index) => (
                    <li 
                      key={index} 
                      className="flex items-start space-x-3 opacity-0 animate-fadeInUp"
                      style={{ 
                        animationDelay: `${index * 100}ms`,
                        animationFillMode: 'forwards'
                      }}
                    >
                      <span className="w-2 h-2 bg-blue-500 rounded-full mt-3 flex-shrink-0"></span>
                      <span className="leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
                
                {/* Navigation Arrows */}
                <div className="flex space-x-4 pt-8">
                  <button
                    onClick={handlePrevious}
                    className="w-12 h-12 bg-white border-2 border-gray-200 rounded-full flex items-center justify-center hover:border-blue-500 hover:text-blue-500 transition-colors duration-200 shadow-lg hover:shadow-xl"
                    aria-label="Previous feature"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    onClick={handleNext}
                    className="w-12 h-12 bg-white border-2 border-gray-200 rounded-full flex items-center justify-center hover:border-blue-500 hover:text-blue-500 transition-colors duration-200 shadow-lg hover:shadow-xl"
                    aria-label="Next feature"
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>
              </div>
            </div>

            {/* iPhone Mockup */}
            <div className="lg:col-span-2 order-1 lg:order-2 flex justify-center">
              <div className="relative">
                <div className="w-64 h-[520px] bg-black rounded-[3rem] p-2 shadow-2xl">
                  <div className={`w-full h-full bg-gradient-to-br ${currentFeature.gradient} rounded-[2.5rem] relative overflow-hidden transition-all duration-700 ease-out`}>
                    {/* iPhone notch */}
                    <div className="absolute top-6 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-black rounded-full"></div>
                    
                    {/* Content area with gradient animation */}
                    <div className="absolute inset-8 flex items-center justify-center">
                      <div className="text-center text-white opacity-90">
                        <div className="w-16 h-16 mx-auto mb-4 bg-white/20 rounded-2xl flex items-center justify-center">
                          <span className="text-2xl font-bold">{activeFeature + 1}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Feature List */}
            <div className="lg:col-span-5 order-3">
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-gray-900 mb-8">Feature Showcase</h3>
                
                {features.map((feature, index) => (
                  <button
                    key={feature.id}
                    onClick={() => handleFeatureClick(index)}
                    className={`w-full text-left p-6 rounded-xl transition-all duration-300 hover:bg-white hover:shadow-md group ${
                      activeFeature === index ? 'bg-white shadow-lg' : ''
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`w-1 h-12 rounded-full transition-all duration-300 ${
                        activeFeature === index ? 'bg-blue-500' : 'bg-gray-200 group-hover:bg-blue-300'
                      }`}></div>
                      
                      <div>
                        <h4 className={`font-semibold text-lg transition-colors duration-200 ${
                          activeFeature === index ? 'text-gray-900' : 'text-gray-600 group-hover:text-gray-800'
                        }`}>
                          {feature.title}
                        </h4>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
      
      {/* Spacer to allow final feature to be seen */}
      <div className="h-screen bg-gray-50"></div>
    </div>
  );
}