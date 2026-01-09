import React from 'react';

const Contact = () => {
  return (
    <section className="bg-gray-900 py-24 px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6 tracking-tight">
            Get In Touch
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Ready to bring your vision to life? Let's discuss your next project.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    First Name
                  </label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 bg-black/50 border border-gray-600 text-white focus:border-white focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Last Name
                  </label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 bg-black/50 border border-gray-600 text-white focus:border-white focus:outline-none transition-colors"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Email
                </label>
                <input 
                  type="email" 
                  className="w-full px-4 py-3 bg-black/50 border border-gray-600 text-white focus:border-white focus:outline-none transition-colors"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Project Type
                </label>
                <select className="w-full px-4 py-3 bg-black/50 border border-gray-600 text-white focus:border-white focus:outline-none transition-colors">
                  <option>Television</option>
                  <option>Theatre</option>
                  <option>Cultural Event</option>
                  <option>Live Show</option>
                  <option>Other</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Message
                </label>
                <textarea 
                  rows="6" 
                  className="w-full px-4 py-3 bg-black/50 border border-gray-600 text-white focus:border-white focus:outline-none transition-colors resize-none"
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                className="w-full bg-white text-black py-4 font-medium hover:bg-gray-100 transition-colors uppercase tracking-wider"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold text-white mb-4">Contact Information</h3>
              <div className="space-y-4 text-gray-300">
                <div>
                  <p className="font-medium">Address</p>
                  <p>123 Design Studio Lane<br />New York, NY 10001</p>
                </div>
                <div>
                  <p className="font-medium">Phone</p>
                  <p>+1 (555) 123-4567</p>
                </div>
                <div>
                  <p className="font-medium">Email</p>
                  <p>hello@winsomedesigns.com</p>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-xl font-bold text-white mb-4">Business Hours</h3>
              <div className="space-y-2 text-gray-300">
                <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                <p>Saturday: 10:00 AM - 4:00 PM</p>
                <p>Sunday: Closed</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;