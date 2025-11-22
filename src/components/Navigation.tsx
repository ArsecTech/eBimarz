import { Home, Search, Map, BookHeart, MessageCircle, User, Plus, X } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const navItems = [
  { id: 'home', icon: Home, label: 'خانه' },
  { id: 'search', icon: Search, label: 'جستجو' },
  { id: 'map', icon: Map, label: 'نقشه' },
  { id: 'memories', icon: BookHeart, label: 'خاطرات' },
  { id: 'chat', icon: MessageCircle, label: 'چت' },
  { id: 'profile', icon: User, label: 'پروفایل' },
] as const;

const additionalItems = [
  { id: 'vendor', icon: Map, label: 'ثبت کسب‌وکار' },
] as const;

export default function Navigation() {
  const { currentView, setCurrentView } = useApp();
  const [isFabExpanded, setIsFabExpanded] = useState(false);

  // Split nav items for mobile (3 on each side of FAB)
  const leftNavItems = navItems.slice(0, 3);
  const rightNavItems = navItems.slice(3);

  const fabOptions = [
    { label: 'خاطره متنی', icon: '📝', type: 'text' as const },
    { label: 'خاطره با عکس', icon: '📷', type: 'media' as const },
    { label: 'خاطره صوتی', icon: '🎤', type: 'voice' as const },
  ];

  const handleFabOptionClick = (type: string) => {
    setCurrentView('create');
    setIsFabExpanded(false);
  };

  return (
    <>
      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-lg border-t border-gray-200/50 z-40 shadow-2xl">
        <div className="flex justify-around items-center h-20 pb-2 relative">
          {/* Left Side Items */}
          {leftNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id as any)}
                className="flex flex-col items-center justify-center flex-1 h-full relative"
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-gradient-to-t from-rose-100 to-pink-50 rounded-t-2xl"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <Icon className={`w-6 h-6 relative z-10 transition-all ${isActive ? 'text-rose-600 scale-110' : 'text-gray-400'}`} />
                <span className={`text-xs mt-1 relative z-10 font-medium ${isActive ? 'text-rose-600' : 'text-gray-500'}`}>
                  {item.label}
                </span>
              </button>
            );
          })}

          {/* Floating Action Button - Center with Circular Options */}
          <div className="relative flex-shrink-0">
            <AnimatePresence>
              {isFabExpanded && (
                <>
                  {/* Backdrop */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setIsFabExpanded(false)}
                    className="fixed inset-0 bg-black/20 backdrop-blur-sm z-30"
                  />
                  
                    {/* Circular Options */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0 }}
                      className="absolute bottom-full left-1/2 -translate-x-1/2 mb-20 z-50 pointer-events-none"
                    >
                    {fabOptions.map((option, index) => {
                      const angle = (index * (360 / fabOptions.length)) - 90; // Start from top
                      const radius = 80; // Distance from center
                      const x = Math.cos((angle * Math.PI) / 180) * radius;
                      const y = Math.sin((angle * Math.PI) / 180) * radius;
                      
                      return (
                        <motion.div
                          key={option.label}
                          initial={{ 
                            opacity: 0, 
                            scale: 0,
                            x: 0,
                            y: 0,
                          }}
                          animate={{ 
                            opacity: 1, 
                            scale: 1,
                            x: x,
                            y: y,
                          }}
                          exit={{ 
                            opacity: 0, 
                            scale: 0,
                            x: 0,
                            y: 0,
                          }}
                          transition={{ 
                            delay: index * 0.1,
                            type: "spring",
                            stiffness: 300,
                            damping: 20,
                          }}
                          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                        >
                          <motion.button
                            onClick={() => handleFabOptionClick(option.type)}
                            whileHover={{ scale: 1.15, rotate: 360 }}
                            whileTap={{ scale: 0.9 }}
                            className="w-14 h-14 bg-white rounded-full flex flex-col items-center justify-center shadow-2xl hover:shadow-rose-500/50 transition-all border-2 border-gray-100 hover:border-rose-300 group relative pointer-events-auto"
                          >
                            <span className="text-2xl group-hover:scale-110 transition-transform">{option.icon}</span>
                            <motion.div
                              initial={{ opacity: 0, y: 5 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: index * 0.1 + 0.2 }}
                              className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap bg-gray-900 text-white text-xs px-2 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                            >
                              {option.label}
                              <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-gray-900 rotate-45" />
                            </motion.div>
                          </motion.button>
                        </motion.div>
                      );
                    })}
                  </motion.div>
                </>
              )}
            </AnimatePresence>

            <motion.button
              onClick={() => setIsFabExpanded(!isFabExpanded)}
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.85 }}
              className="relative z-10 w-16 h-16 -mt-8 bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 rounded-full flex items-center justify-center shadow-2xl hover:shadow-rose-500/50 text-white overflow-visible"
              animate={{
                rotate: isFabExpanded ? [0, 180, 360] : 0,
                scale: isFabExpanded ? [1, 1.2, 1.1] : 1,
              }}
              transition={{
                rotate: { duration: 0.6, ease: "easeInOut" },
                scale: { duration: 0.3 },
              }}
            >
              <motion.div
                animate={{ rotate: isFabExpanded ? 45 : 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="relative z-10"
              >
                {isFabExpanded ? <X className="w-7 h-7" /> : <Plus className="w-7 h-7" />}
              </motion.div>
              
              {/* Pulsing Glow Effect */}
              <motion.div
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.6, 0.8, 0.6],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute inset-0 rounded-full bg-gradient-to-r from-rose-400 via-pink-400 to-purple-400 blur-xl -z-10"
              />
              
              {/* Ripple Effect on Click */}
              {isFabExpanded && (
                <motion.div
                  initial={{ scale: 1, opacity: 0.8 }}
                  animate={{ scale: 2, opacity: 0 }}
                  transition={{ duration: 0.6 }}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-rose-400 via-pink-400 to-purple-400 blur-md"
                />
              )}
            </motion.button>
          </div>

          {/* Right Side Items */}
          {rightNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id as any)}
                className="flex flex-col items-center justify-center flex-1 h-full relative"
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-gradient-to-t from-rose-100 to-pink-50 rounded-t-2xl"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <Icon className={`w-6 h-6 relative z-10 transition-all ${isActive ? 'text-rose-600 scale-110' : 'text-gray-400'}`} />
                <span className={`text-xs mt-1 relative z-10 font-medium ${isActive ? 'text-rose-600' : 'text-gray-500'}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Desktop Sidebar */}
      <nav className="hidden md:flex fixed right-0 top-0 bottom-0 w-64 bg-gradient-to-b from-white via-rose-50/30 to-white border-l border-gray-200/50 flex-col p-6 z-40 shadow-lg backdrop-blur-sm">
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold bg-gradient-to-r from-rose-600 via-pink-600 to-purple-600 bg-clip-text text-transparent">
            eBimarz
          </h1>
          <p className="text-xs text-gray-500 mt-1">پلتفرم اشتراک‌گذاری خاطرات</p>
        </div>

        <div className="space-y-2 flex-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id as any)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                  isActive 
                    ? 'bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 text-white shadow-xl shadow-rose-500/30 scale-105' 
                    : 'text-gray-700 hover:bg-gradient-to-r hover:from-rose-50 hover:to-pink-50 hover:shadow-md'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-semibold">{item.label}</span>
              </button>
            );
          })}
          
          {/* Floating Action Button - Desktop Sidebar */}
          {currentView !== 'create' && currentView !== 'detail' && currentView !== 'vendor' && currentView !== 'profile' && (
            <div className="pt-4 border-t border-gray-200 mt-4">
              <motion.button
                onClick={() => setIsFabExpanded(!isFabExpanded)}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full flex items-center justify-center gap-3 px-4 py-4 rounded-xl transition-all duration-300 relative overflow-visible group ${
                  isFabExpanded
                    ? 'bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 text-white shadow-xl shadow-rose-500/30'
                    : 'bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 text-white shadow-lg hover:shadow-xl hover:shadow-rose-500/20'
                }`}
                animate={{
                  rotate: isFabExpanded ? [0, 180, 360] : 0,
                }}
                transition={{
                  rotate: { duration: 0.6, ease: "easeInOut" },
                }}
              >
                <motion.div
                  animate={{ rotate: isFabExpanded ? 45 : 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="relative z-10"
                >
                  {isFabExpanded ? <X className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                </motion.div>
                <span className="font-semibold text-base">ساخت خاطره</span>
                
                {/* Pulsing Glow Effect */}
                <motion.div
                  animate={{
                    scale: [1, 1.15, 1],
                    opacity: [0.4, 0.7, 0.4],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-rose-400 via-pink-400 to-purple-400 blur-lg -z-10"
                />
              </motion.button>
            </div>
          )}
          
          <div className="pt-4 border-t border-gray-200 mt-4">
            {additionalItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentView(item.id as any)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                    isActive 
                      ? 'bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 text-white shadow-xl' 
                      : 'text-gray-700 hover:bg-gradient-to-r hover:from-rose-50 hover:to-pink-50'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-semibold">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>
    </>
  );
}
