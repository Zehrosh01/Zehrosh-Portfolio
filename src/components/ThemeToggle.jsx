import React from 'react';
import { motion } from 'framer-motion';
import { FiSun, FiMoon } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <motion.button
      onClick={toggleTheme}
      className={`relative w-16 h-8 rounded-full p-1 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
        isDark 
          ? 'bg-gradient-to-r from-slate-700 to-slate-800 focus:ring-neon-purple' 
          : 'bg-gradient-to-r from-indigo-400 to-blue-400 focus:ring-primary'
      }`}
      whileTap={{ scale: 0.95 }}
      aria-label="Toggle theme"
      role="switch"
      aria-checked={isDark}
    >
      {/* Sliding circle */}
      <motion.div
        className={`w-6 h-6 rounded-full flex items-center justify-center shadow-lg ${
          isDark ? 'bg-dark-bg' : 'bg-white'
        }`}
        animate={{
          x: isDark ? 32 : 0,
        }}
        transition={{
          type: 'spring',
          stiffness: 500,
          damping: 30,
        }}
      >
        {isDark ? (
          <FiMoon className="w-4 h-4 text-neon-purple" />
        ) : (
          <FiSun className="w-4 h-4 text-amber-500" />
        )}
      </motion.div>

      {/* Background icons */}
      <div className="absolute inset-0 flex items-center justify-between px-2 pointer-events-none">
        <FiSun className={`w-3 h-3 transition-opacity ${isDark ? 'opacity-30' : 'opacity-0'}`} />
        <FiMoon className={`w-3 h-3 transition-opacity ${isDark ? 'opacity-0' : 'opacity-30'}`} />
      </div>
    </motion.button>
  );
};

export default ThemeToggle;
