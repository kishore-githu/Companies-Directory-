
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const CompanyCard = ({ company, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

//
  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.9
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        delay: index * 0.1
      }
    }
  };

  const hoverVariants = {
    rest: { scale: 1 },
    hover: { scale: 1.05 }
  };

  const iconVariants = {
    rest: { scale: 1 },
    hover: { scale: 1.2 }
  };

  return (
    <motion.div
      ref={ref}
      variants={cardVariants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      //
      whileHover="hover"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group relative overflow-hidden"
    >
      {/* Background Gradient Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50/50 to-blue-100/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      {/* Animated Border */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl">
        <div className="absolute inset-[2px] bg-white rounded-2xl"></div>
      </div>

      <motion.div
        variants={hoverVariants}
        className="card relative bg-white/95 backdrop-blur-sm"
      >
        {/* Company Header */}
        <div className="p-6 pb-4">
          <div className="flex justify-between items-start mb-4">
            <motion.h3 
              variants={iconVariants}
              className="text-xl font-bold text-gray-900 truncate pr-2"
            >
              {company.name}
            </motion.h3>
            <motion.span 
              whileHover={{ scale: 1.1 }}
              className="bg-gradient-to-r from-primary-500 to-blue-500 text-white text-xs px-3 py-1.5 rounded-full font-medium shadow-lg"
            >
              {company.size}
            </motion.span>
          </div>

          {/* Industry Badge with Animation */}
          <motion.div 
            whileHover={{ x: 5 }}
            className="inline-flex items-center bg-primary-50 text-primary-700 text-sm px-3 py-1 rounded-lg mb-4 transition-colors"
          >
            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z" clipRule="evenodd" />
            </svg>
            {company.industry}
          </motion.div>
        </div>

        {/* Company Details */}
        <div className="px-6 space-y-3">
          <motion.div 
            whileHover={{ x: 5 }}
            className="flex items-center text-gray-600 transition-colors"
          >
            <motion.svg 
              variants={iconVariants}
              className="w-4 h-4 mr-3 text-primary-500" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </motion.svg>
            <span className="text-sm">{company.location}</span>
          </motion.div>

          <motion.div 
            whileHover={{ x: 5 }}
            className="flex items-center text-gray-600 transition-colors"
          >
            <motion.svg 
              variants={iconVariants}
              className="w-4 h-4 mr-3 text-primary-500" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </motion.svg>
            <span className="text-sm">Founded {company.founded}</span>
          </motion.div>
        </div>

        {/* Description */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-gray-600 text-sm p-6 pt-4 line-clamp-3"
        >
          {company.description}
        </motion.p>

        {/* Action Button */}
        <div className="p-6 pt-4">
          <motion.a
            href={company.website}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full bg-gradient-to-r from-primary-500 to-blue-500 hover:from-primary-600 hover:to-blue-600 text-white font-medium py-3 px-4 rounded-xl transition-all duration-300 transform flex items-center justify-center shadow-lg hover:shadow-xl"
          >
            <span>Visit Website</span>
            <motion.svg 
              animate={{ x: isHovered ? 5 : 0 }}
              className="w-4 h-4 ml-2" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </motion.svg>
          </motion.a>
        </div>

        {/* Hover Effect Line */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileHover={{ scaleX: 1 }}
          className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 to-blue-500 transform origin-left"
          transition={{ duration: 0.3 }}
        />
      </motion.div>
    </motion.div>
  );
};

export default CompanyCard;