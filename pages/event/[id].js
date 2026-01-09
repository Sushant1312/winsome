import React from 'react';
import { useRouter } from 'next/router';

const EventDetail = () => {
  const router = useRouter();
  const { id } = router.query;

  // Mock event data - in real app this would come from API/database
  const eventData = {
    title: "Broadway Revival Production",
    type: "Theatre",
    year: "2024",
    location: "Broadway Theatre, New York",
    description: "A complete set design and execution for a major Broadway revival, featuring intricate period details and innovative staging solutions that brought the classic story to modern audiences.",
    images: [
      "https://images.unsplash.com/photo-1507924538820-ede94a04019d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    ],
    details: [
      { label: "Client", value: "Broadway Productions Inc." },
      { label: "Duration", value: "6 months" },
      { label: "Team Size", value: "12 designers" },
      { label: "Budget", value: "$2.5M" }
    ]
  };

  return (
    <div className="bg-black min-h-screen pt-16">
      {/* Hero Image */}
      <div className="relative h-[60vh] overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${eventData.images[0]})` }}
        />
        <div className="absolute inset-0 bg-black/50" />
        
        <div className="relative z-10 flex h-full items-end px-8 pb-16">
          <div className="max-w-4xl">
            <button 
              onClick={() => router.back()}
              className="text-white/70 hover:text-white mb-6 transition-colors"
            >
              ← Back to Portfolio
            </button>
            
            <h1 className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight">
              {eventData.title}
            </h1>
            
            <div className="flex flex-wrap gap-4 text-gray-300">
              <span>{eventData.type}</span>
              <span>•</span>
              <span>{eventData.year}</span>
              <span>•</span>
              <span>{eventData.location}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Project Overview</h2>
              <p className="text-gray-300 text-lg leading-relaxed">
                {eventData.description}
              </p>
            </div>

            {/* Image Gallery */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {eventData.images.slice(1).map((image, index) => (
                <div key={index} className="aspect-[4/3] overflow-hidden">
                  <div 
                    className="w-full h-full bg-cover bg-center hover:scale-105 transition-transform duration-500"
                    style={{ backgroundImage: `url(${image})` }}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold text-white mb-6">Project Details</h3>
              <div className="space-y-4">
                {eventData.details.map((detail, index) => (
                  <div key={index} className="border-b border-gray-700 pb-3">
                    <p className="text-gray-400 text-sm">{detail.label}</p>
                    <p className="text-white font-medium">{detail.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetail;