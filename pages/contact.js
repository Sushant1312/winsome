import React from 'react';
import Contact from '../components/Contact';

const ContactPage = () => {
  return (
    <div className="bg-black min-h-screen pt-16">
      {/* Page Header */}
      <div className="bg-gray-900 py-16 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight">
            Get In Touch
          </h1>
          <p className="text-lg text-gray-400 leading-relaxed">
            Ready to bring your vision to life? Let's discuss your next project.
          </p>
        </div>
      </div>

      <Contact />
    </div>
  );
};

export default ContactPage;