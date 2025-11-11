import React, { useState } from 'react';
import { motion } from 'framer-motion';

const SkillTag = ({ skill, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.1, rotate: 5 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative group"
    >
      <div className="bg-white rounded-lg p-6 shadow-md hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-primary">
        {/* Icon */}
        <div className="text-4xl mb-3 text-center">{skill.icon}</div>
        
        {/* Name */}
        <h3 className="text-center font-semibold text-gray-900">{skill.name}</h3>
        
        {/* Level Indicator */}
        <div className="mt-3 w-full bg-gray-200 rounded-full h-2">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${skill.level}%` }}
            transition={{ duration: 1, delay: index * 0.05 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full"
          />
        </div>
        
        {/* Tooltip */}
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-dark text-white px-3 py-1 rounded text-xs whitespace-nowrap"
          >
            {skill.level}% Proficiency
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default SkillTag;
