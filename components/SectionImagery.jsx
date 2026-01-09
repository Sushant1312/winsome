import React from 'react';
import { motion } from 'framer-motion';

const SectionImagery = ({ imageUrl, alt = "Section imagery" }) => {
  return (
    <motion.div 
      className="relative h-64 md:h-80 overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${imageUrl})` }}
      />
      <div className="absolute inset-0 bg-black/40" />
    </motion.div>
  );
};

export default SectionImagery;