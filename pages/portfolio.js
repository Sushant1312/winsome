import React from 'react';
import PortfolioGrid from '../components/PortfolioGrid';

const Portfolio = () => {
  return (
    <div className="bg-black min-h-screen pt-16">
      {/* Page Header */}
      <div className="bg-gray-900 py-16 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight">
            Our Portfolio
          </h1>
          <p className="text-lg text-gray-400 leading-relaxed">
            A showcase of our most impactful set designs and event productions across television, theatre, and live entertainment.
          </p>
        </div>
      </div>

      <PortfolioGrid />
    </div>
  );
};

export default Portfolio;