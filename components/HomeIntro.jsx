import React from 'react';
import Link from 'next/link';

const HomeIntro = () => {
  const sections = [
    {
      title: "Our Portfolio",
      description: "Explore our extensive collection of set designs across television, theatre, and live productions.",
      link: "/portfolio",
      cta: "View Projects"
    },
    {
      title: "About Us",
      description: "Learn about our journey and commitment to creating immersive environments for live productions.",
      link: "/about",
      cta: "Our Story"
    },
    {
      title: "What We Do",
      description: "Discover our comprehensive services across television, theatre, cultural events, and live shows.",
      link: "/services",
      cta: "Our Services"
    },
    {
      title: "Get In Touch",
      description: "Ready to bring your vision to life? Let's discuss your next project and creative requirements.",
      link: "/contact",
      cta: "Contact Us"
    }
  ];

  return (
    <section className="bg-gray-900 py-24 px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6 tracking-tight">
            Crafting Immersive Experiences
          </h2>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto leading-relaxed">
            From concept to execution, we transform creative visions into tangible environments 
            that captivate audiences and enhance storytelling across all forms of live production.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {sections.map((section, index) => (
            <div key={index} className="bg-black/50 p-8 border border-gray-800">
              <h3 className="text-xl font-bold text-white mb-4 tracking-tight">
                {section.title}
              </h3>
              
              <p className="text-gray-300 mb-6 leading-relaxed">
                {section.description}
              </p>
              
              <Link href={section.link}>
                <button className="text-white border border-white/30 px-6 py-2 text-sm hover:bg-white hover:text-black transition-all duration-300 uppercase tracking-wider">
                  {section.cta}
                </button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeIntro;