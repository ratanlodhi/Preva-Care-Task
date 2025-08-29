import React from 'react';
import FeatureShowcase from './components/FeatureShowcase';

function App() {
  return (
    <div className="min-h-screen">
      {/* Hero section to demonstrate scroll behavior */}
      <section className="min-h-screen bg-gradient-to-br from-blue-600 to-purple-700 flex items-center justify-center text-white">
        <div className="text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">Amazing App</h1>
          <p className="text-xl md:text-2xl opacity-90 max-w-2xl mx-auto">
            Discover our incredible features with an interactive showcase experience
          </p>
          <div className="mt-12 animate-bounce">
            <div className="w-6 h-10 border-2 border-white rounded-full mx-auto">
              <div className="w-1 h-3 bg-white rounded-full mx-auto mt-2 animate-pulse"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Showcase */}
      <FeatureShowcase />

      {/* Footer section */}
      <section className="min-h-screen bg-gray-900 flex items-center justify-center text-white">
        <div className="text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl opacity-90 max-w-2xl mx-auto mb-8">
            Experience the future of mobile applications with our cutting-edge features
          </p>
          <button className="bg-blue-500 hover:bg-blue-600 px-8 py-4 rounded-full font-semibold text-lg transition-colors duration-200">
            Download Now
          </button>
        </div>
      </section>
    </div>
  );
}

export default App;