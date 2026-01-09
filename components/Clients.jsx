import React from 'react';
import { motion } from 'framer-motion';

const Clients = () => {
  const logos = [
    { name: "Aurora Events", category: "Event Production" },
    { name: "Prism Studios", category: "Television Network" },
    { name: "Vertex Productions", category: "Live Entertainment" },
    { name: "Lumina Arts", category: "Cultural Organization" },
    { name: "StageCraft Collective", category: "Theatre Group" },
    { name: "Horizon Live", category: "Event Production" },
    { name: "Echo Entertainment", category: "Corporate Events" },
    { name: "Nexus Creations", category: "Production House" },
    { name: "Meridian Studios", category: "Television Network" },
    { name: "Catalyst Events", category: "Live Entertainment" },
    { name: "Zenith Productions", category: "Event Production" },
    { name: "Apex Theatre Group", category: "Theatre Group" }
  ];

  return (
    <section className="bg-gradient-to-b from-black via-gray-950 to-black py-20 px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight mb-3">
            Clients
          </h2>
          <p className="text-gray-400 text-sm">
            Trusted by leading brands and organizations
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-12 md:gap-16 mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.08
              }
            }
          }}
        >
          {logos.map((logo, index) => (
            <motion.div
              key={index}
              className="flex flex-col items-center justify-center text-center"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 }
              }}
              transition={{ duration: 0.4 }}
            >
              <div className="w-full h-20 flex items-center justify-center mb-2 opacity-70 hover:opacity-100 transition-opacity duration-300">
                <h3 className="text-lg md:text-xl font-bold text-white tracking-tight">
                  {logo.name}
                </h3>
              </div>
              <p className="text-xs text-gray-500 uppercase tracking-wider">
                {logo.category}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          className="text-center text-xs text-gray-600 mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          Sample client list for demonstration purposes
        </motion.p>
      </div>
    </section>
  );
};

export default Clients;
