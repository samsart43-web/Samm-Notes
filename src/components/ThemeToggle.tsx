import { motion } from 'framer-motion';
import { Sun, Moon, Cloud, Star } from 'lucide-react';

interface ThemeToggleProps {
  isDarkMode: boolean;
  onToggle: () => void;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ isDarkMode, onToggle }) => {
  return (
    <motion.button
      onClick={onToggle}
      className={`relative w-20 h-10 rounded-full p-1 flex items-center overflow-hidden ${
        isDarkMode ? 'justify-end' : 'justify-start'
      }`}
      style={{
        background: isDarkMode 
          ? 'linear-gradient(to right, #4c1d95, #a21caf)' 
          : 'linear-gradient(to right, #7dd3fc, #f472b6)'
      }}
      whileTap={{ scale: 0.95 }}
    >
      {/* Background elements */}
      {!isDarkMode && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 flex items-center justify-center gap-2"
        >
          <motion.div animate={{ x: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 5, ease: "linear" }}>
            <Cloud className="text-white/50 w-6 h-6" />
          </motion.div>
          <motion.div animate={{ x: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 7, ease: "linear" }}>
            <Cloud className="text-white/30 w-4 h-4" />
          </motion.div>
        </motion.div>
      )}
      
      {isDarkMode && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 2 }}>
            <Star className="text-white w-3 h-3 absolute top-2 left-4" />
          </motion.div>
          <motion.div animate={{ opacity: [0.5, 1, 0.5] }} transition={{ repeat: Infinity, duration: 3, delay: 0.5 }}>
            <Star className="text-white w-2 h-2 absolute bottom-2 left-6" />
          </motion.div>
          <motion.div animate={{ opacity: [0.2, 1, 0.2] }} transition={{ repeat: Infinity, duration: 2.5, delay: 1 }}>
            <Star className="text-white w-3 h-3 absolute top-3 right-8" />
          </motion.div>
        </motion.div>
      )}

      {/* Toggle Knob */}
      <motion.div
        className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-lg z-10"
        layout
        transition={{ type: 'spring', stiffness: 700, damping: 30 }}
      >
        {isDarkMode ? (
          <Moon size={18} className="text-indigo-900" />
        ) : (
          <Sun size={18} className="text-sky-500" />
        )}
      </motion.div>
    </motion.button>
  );
};
