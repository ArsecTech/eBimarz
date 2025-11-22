import { motion } from 'framer-motion';
import { Plus, X } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { useState } from 'react';

export default function FloatingActionButton() {
  const { setCurrentView } = useApp();
  const [isExpanded, setIsExpanded] = useState(false);

  const options = [
    { label: 'خاطره متنی', icon: '📝', type: 'text' as const, action: () => {
      setCurrentView('create');
      // Store memory type in context or localStorage for CreateMemory to use
    }},
    { label: 'خاطره با عکس', icon: '📷', type: 'media' as const, action: () => {
      setCurrentView('create');
    }},
    { label: 'خاطره صوتی', icon: '🎤', type: 'voice' as const, action: () => {
      setCurrentView('create');
    }},
  ];

  return (
    <div className="relative">
      <motion.div
        initial={false}
        animate={{ scale: isExpanded ? 1 : 1 }}
        className="relative"
      >
        {/* Options */}
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="absolute bottom-full mb-4 left-0 space-y-2 min-w-[200px] z-50"
          >
            {options.map((option, index) => (
              <motion.button
                key={option.label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => {
                  option.action();
                  setIsExpanded(false);
                }}
                className="flex items-center gap-3 bg-white rounded-full px-5 py-3 shadow-2xl hover:shadow-rose-500/50 transition-all text-right w-full hover:scale-105"
              >
                <span className="text-2xl">{option.icon}</span>
                <span className="font-semibold text-gray-800">{option.label}</span>
              </motion.button>
            ))}
          </motion.div>
        )}

        {/* Main Button */}
        <motion.button
          onClick={() => setIsExpanded(!isExpanded)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-14 h-14 bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 rounded-full flex items-center justify-center shadow-2xl hover:shadow-rose-500/50 text-white relative z-10"
        >
          <motion.div
            animate={{ rotate: isExpanded ? 45 : 0 }}
            transition={{ duration: 0.2 }}
          >
            {isExpanded ? <X className="w-6 h-6" /> : <Plus className="w-6 h-6" />}
          </motion.div>
        </motion.button>
      </motion.div>
    </div>
  );
}

