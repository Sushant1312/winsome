import React from 'react';
import About from '../components/About';

const AboutPage = () => {
  return (
    <div className="bg-black min-h-screen pt-16">
      {/* Page Header */}
      <div className="bg-gray-900 py-16 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight">
            About Winsome Designs
          </h1>
          <p className="text-lg text-gray-400 leading-relaxed">
            Two decades of crafting immersive environments that bring stories to life.
          </p>
        </div>
      </div>

      <About />
    </div>
  );
};

export default AboutPage;