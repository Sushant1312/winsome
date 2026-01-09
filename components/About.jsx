import React from 'react';

const About = () => {
  return (
    <section className="bg-gray-900 py-24 px-8">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-black text-white mb-8 tracking-tight">
          About Winsome Designs
        </h2>
        
        <div className="text-lg md:text-xl text-gray-300 leading-relaxed space-y-6">
          <p>
            For over two decades, we have been crafting immersive environments that bring stories to life. 
            From intimate theater productions to large-scale television broadcasts, our team transforms creative 
            visions into tangible experiences.
          </p>
          
          <p>
            Founded in 2001, Winsome Designs has established itself as a premier event and set design company, 
            working with leading production houses, broadcasters, and cultural institutions worldwide.
          </p>
          
          <p>
            Our commitment to excellence and attention to detail has earned us recognition across the industry, 
            with projects spanning Broadway theaters, major television networks, and prestigious cultural events.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;