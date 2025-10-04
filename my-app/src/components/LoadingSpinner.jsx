
import React from 'react';
import { motion } from 'framer-motion';

const LoadingSpinner = ({ size = 'medium', text = "Loading companies..." }) => {
  const sizeClasses = {
    small: 'w-8 h-8',
    medium: 'w-12 h-12',
    large: 'w-16 h-16'
  };

  const containerVariants = {
    animate: {
      rotate: 360,
      transition: {
        rotate: {
          duration: 1,
          ease: "linear",
          repeat: Infinity
        }
      }
    }
  };

  const pathVariants = {
    animate: {
      pathLength: [0, 1, 0],
      transition: {
        duration: 1.5,
        ease: "easeInOut",
        repeat: Infinity
      }
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center p-12"
    >
      <motion.div
        variants={containerVariants}
        animate="animate"
        className={`${sizeClasses[size]} relative`}
      >
        <svg className="w-full h-full" viewBox="0 0 50 50">
          <motion.circle
            variants={pathVariants}
            animate="animate"
            cx="25"
            cy="25"
            r="20"
            fill="none"
            stroke="#0ea5e9"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="31.415 31.415"
          />
        </svg>
      </motion.div>
      
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-4 text-gray-600 font-medium"
      >
        {text}
      </motion.p>
      
      {/* Shimmer effect dots */}
      <div className="flex space-x-1 mt-2">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0.3, scale: 0.8 }}
            animate={{ 
              opacity: [0.3, 1, 0.3],
              scale: [0.8, 1.2, 0.8]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              delay: i * 0.2
            }}
            className="w-2 h-2 bg-primary-500 rounded-full"
          />
        ))}
      </div>
    </motion.div>
  );
};

export default LoadingSpinner;