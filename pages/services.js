import React from 'react';
import WhatWeDo from '../components/WhatWeDo';

const Services = () => {
  return (
    <div className="bg-black min-h-screen pt-16">
      {/* Page Header */}
      <div className="bg-gray-900 py-16 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight">
            What We Do
          </h1>
          <p className="text-lg text-gray-400 leading-relaxed">
            Comprehensive set design and production services across multiple entertainment mediums.
          </p>
        </div>
      </div>

      <WhatWeDo />
    </div>
  );
};

export default Services;