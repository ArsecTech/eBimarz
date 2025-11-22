import { useApp } from '@/contexts/AppContext';
import Onboarding from './Onboarding';
import Navigation from './Navigation';
import MemoryFeed from './MemoryFeed';
import SearchView from './SearchView';
import MapView from './MapView';
import MyMemoriesView from './MyMemoriesView';
import ChatView from './ChatView';
import ProfileView from './ProfileView';
import FloatingMascot from './FloatingMascot';
import CreateMemory from './CreateMemory';
import MemoryDetail from './MemoryDetail';
import VendorRegistration from './VendorRegistration';
import Login from './Auth/Login';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X } from 'lucide-react';

function Home() {
  const { showOnboarding, currentView, setCurrentView } = useApp();
  const [isFabExpanded, setIsFabExpanded] = useState(false);

  if (showOnboarding) {
    return <Onboarding />;
  }

  const { isAuthenticated } = useApp();

  if (!isAuthenticated) {
    return <Login />;
  }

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
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50/50 to-purple-50/30">
      {currentView !== 'create' && currentView !== 'detail' && currentView !== 'vendor' && <Navigation />}
      
      {/* Main Content */}
      <main className={currentView === 'create' || currentView === 'detail' || currentView === 'vendor' ? '' : 'md:mr-64 p-4 md:p-6'}>
        <div className={currentView === 'create' || currentView === 'detail' || currentView === 'vendor' ? '' : 'max-w-7xl mx-auto'}>
          {currentView === 'home' && <MemoryFeed />}
          {currentView === 'search' && <SearchView />}
          {currentView === 'map' && <MapView />}
          {currentView === 'memories' && <MyMemoriesView />}
          {currentView === 'chat' && <ChatView />}
          {currentView === 'profile' && <ProfileView />}
          {currentView === 'create' && <CreateMemory />}
          {currentView === 'detail' && <MemoryDetail />}
          {currentView === 'vendor' && <VendorRegistration />}
        </div>
      </main>

      {/* Floating Mascot - Mobile (Top Right, Smaller) */}
      {currentView !== 'create' && currentView !== 'detail' && currentView !== 'vendor' && currentView !== 'chat' && (
        <div className="md:hidden fixed top-4 right-4 z-40">
          <div className="scale-75 origin-top-right">
            <FloatingMascot />
          </div>
        </div>
      )}

      {/* Floating Mascot - Desktop (Bottom Left) */}
      {currentView !== 'create' && currentView !== 'detail' && currentView !== 'vendor' && currentView !== 'chat' && (
        <div className="hidden md:block fixed bottom-6 left-6 z-40">
          <FloatingMascot />
        </div>
      )}

      {/* Floating Action Button - Desktop (Bottom Right with Circular Options) */}
      {currentView !== 'create' && currentView !== 'detail' && currentView !== 'vendor' && currentView !== 'chat' && currentView !== 'profile' && (
        <div className="hidden md:block fixed bottom-6 right-80 z-50">
          <AnimatePresence>
            {isFabExpanded && (
              <>
                {/* Backdrop */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setIsFabExpanded(false)}
                  className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
                />
                
                {/* Circular Options */}
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0 }}
                  className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 z-50 w-64 h-64 pointer-events-none"
                >
                  {fabOptions.map((option, index) => {
                    const angle = (index * (360 / fabOptions.length)) - 90;
                    const radius = 100;
                    const x = Math.cos((angle * Math.PI) / 180) * radius;
                    const y = Math.sin((angle * Math.PI) / 180) * radius;
                    
                    return (
                      <motion.div
                        key={option.label}
                        initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                        animate={{ opacity: 1, scale: 1, x: x, y: y }}
                        exit={{ opacity: 0, scale: 0, x: 0, y: 0 }}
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
                          whileHover={{ scale: 1.2, rotate: 360 }}
                          whileTap={{ scale: 0.9 }}
                          className="w-16 h-16 bg-white rounded-full flex flex-col items-center justify-center shadow-2xl hover:shadow-rose-500/50 transition-all border-2 border-gray-100 hover:border-rose-300 group relative pointer-events-auto"
                        >
                          <span className="text-3xl group-hover:scale-110 transition-transform">{option.icon}</span>
                          <motion.div
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 + 0.2 }}
                            className="absolute -bottom-10 left-1/2 -translate-x-1/2 whitespace-nowrap bg-gray-900 text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg"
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
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="relative z-10 w-16 h-16 bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 rounded-full flex items-center justify-center shadow-2xl hover:shadow-rose-500/50 text-white overflow-visible"
            animate={{
              rotate: isFabExpanded ? [0, 180, 360] : 0,
              scale: isFabExpanded ? [1, 1.1, 1] : 1,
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
                scale: [1, 1.2, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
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
      )}
    </div>
  );
}

export default Home;
