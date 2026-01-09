import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

const WhyChooseUs = () => {
  const reasons = [
    {
      title: "Proven Excellence",
      description: "Over 20 years delivering award-winning set designs"
    },
    {
      title: "Creative Innovation", 
      description: "Transforming bold visions into immersive environments"
    },
    {
      title: "Reliable Execution",
      description: "On-time, on-budget delivery with meticulous attention"
    },
    {
      title: "Industry Expertise",
      description: "Deep understanding across all entertainment mediums"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.4,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut"
      }
    }
  };

  return (
    <motion.section 
      className="bg-gradient-to-b from-black via-gray-900 to-black py-24 px-8"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <div className="max-w-6xl mx-auto">
        <motion.div 
          className="text-center mb-16"
          variants={itemVariants}
        >
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4 tracking-tight">
            Why Choose Us
          </h2>
          <p className="text-lg text-gray-400">
            The trusted partner for premium set design and execution
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {reasons.map((reason, index) => (
            <motion.div key={index} className="text-center" variants={itemVariants}>
              <h3 className="text-lg font-bold text-white mb-3 tracking-tight">
                {reason.title}
              </h3>
              <p className="text-gray-400 text-sm">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: "easeOut", delay: 0.2 }}
        >
          <Link href="/about">
            <motion.button 
              className="relative overflow-hidden border border-white/30 text-white px-8 py-3 text-sm uppercase tracking-wider"
              whileHover="hover"
              initial="initial"
            >
              <motion.div
                className="absolute inset-0 bg-white"
                variants={{
                  initial: { x: "-100%" },
                  hover: { x: "0%" }
                }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              />
              <motion.span
                className="relative z-10"
                variants={{
                  initial: { color: "#ffffff" },
                  hover: { color: "#000000" }
                }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                Learn More About Us
              </motion.span>
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default WhyChooseUs;