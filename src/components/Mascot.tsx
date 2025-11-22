import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useAnimation } from 'framer-motion';
import { Sparkles, Heart, MessageCircle, Lightbulb, Zap } from 'lucide-react';

interface MascotProps {
  expression?: 'happy' | 'curious' | 'excited' | 'thinking' | 'waving' | 'pointing';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  message?: string;
  position?: 'bottom-left' | 'bottom-right' | 'top-left' | 'top-right' | 'center';
  interactive?: boolean;
  onInteraction?: () => void;
  showIdleTips?: boolean;
  useRelative?: boolean;
}

const idleTips = [
  '💡 نکته: می‌تونید با جستجو مکان‌های جدید پیدا کنید!',
  '🌟 خاطرات خودتون رو به اشتراک بذارید',
  '🗺️ نقشه رو بررسی کنید تا مکان‌های جالب پیدا کنید',
  '💬 اگه سوالی دارید، از من بپرسید!',
  '✨ خاطرات جدید دوستانتون رو ببینید',
];

export default function Mascot({
  expression = 'happy',
  size = 'md',
  message,
  position = 'bottom-left',
  interactive = true,
  onInteraction,
  showIdleTips = true,
  useRelative = false,
}: MascotProps) {
  const [currentExpression, setCurrentExpression] = useState(expression);
  const [isBlinking, setIsBlinking] = useState(false);
  const [isWaving, setIsWaving] = useState(false);
  const [isPointing, setIsPointing] = useState(false);
  const [showTip, setShowTip] = useState(false);
  const [currentTip, setCurrentTip] = useState('');
  const [isClicked, setIsClicked] = useState(false);
  const [isIdle, setIsIdle] = useState(true);
  const lastInteractionRef = useRef(Date.now());
  const controls = useAnimation();

  const sizeClasses = {
    sm: 'w-12 h-12',
    md: 'w-16 h-16',
    lg: 'w-24 h-24',
    xl: 'w-32 h-32',
  };

  const colors = {
    happy: 'from-rose-400 via-pink-400 to-purple-400',
    curious: 'from-blue-400 via-cyan-400 to-teal-400',
    excited: 'from-orange-400 via-yellow-400 to-pink-400',
    thinking: 'from-indigo-400 via-purple-400 to-pink-400',
    waving: 'from-rose-400 to-pink-400',
    pointing: 'from-purple-400 to-indigo-400',
  };

  const positionClasses = {
    'bottom-left': 'bottom-4 left-4',
    'bottom-right': 'bottom-4 right-4',
    'top-left': 'top-4 left-4',
    'top-right': 'top-4 right-4',
    'center': 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
  };

  // Blinking animation
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 150);
    }, 3000);

    return () => clearInterval(blinkInterval);
  }, []);

  // Idle tips
  useEffect(() => {
    if (!showIdleTips || !isIdle) return;

    const tipInterval = setInterval(() => {
      const randomTip = idleTips[Math.floor(Math.random() * idleTips.length)];
      setCurrentTip(randomTip);
      setShowTip(true);
      setTimeout(() => setShowTip(false), 4000);
    }, 15000);

    return () => clearInterval(tipInterval);
  }, [showIdleTips, isIdle]);

  // Track user activity
  useEffect(() => {
    const activityEvents = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'];
    let idleTimer: NodeJS.Timeout;

    const resetIdle = () => {
      setIsIdle(false);
      lastInteractionRef.current = Date.now();
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => setIsIdle(true), 30000);
    };

    activityEvents.forEach(event => {
      window.addEventListener(event, resetIdle);
    });

    idleTimer = setTimeout(() => setIsIdle(true), 30000);

    return () => {
      activityEvents.forEach(event => {
        window.removeEventListener(event, resetIdle);
      });
      clearTimeout(idleTimer);
    };
  }, []);

  const handleClick = () => {
    if (!interactive) return;

    setIsClicked(true);
    setIsWaving(true);
    setCurrentExpression('waving');
    onInteraction?.();

    // Wave animation
    controls.start({
      rotate: [0, -10, 10, -10, 10, 0],
      transition: { duration: 0.5 },
    });

    setTimeout(() => {
      setIsWaving(false);
      setIsClicked(false);
      setCurrentExpression(expression);
    }, 1000);
  };

  const handleTyping = () => {
    if (!interactive) return;
    setCurrentExpression('thinking');
    controls.start({
      scale: [1, 1.1, 1],
      transition: { duration: 0.3 },
    });
  };

  // Listen for typing events
  useEffect(() => {
    if (!interactive) return;

    const handleKeyPress = () => {
      handleTyping();
      setTimeout(() => setCurrentExpression(expression), 1000);
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [interactive, expression]);

  const getExpressionIcon = () => {
    switch (currentExpression) {
      case 'thinking':
        return <Lightbulb className="w-1/2 h-1/2 text-white" />;
      case 'excited':
        return <Zap className="w-1/2 h-1/2 text-white" />;
      case 'curious':
        return <MessageCircle className="w-1/2 h-1/2 text-white" />;
      case 'waving':
        return <Heart className="w-1/2 h-1/2 text-white" />;
      default:
        return <Sparkles className="w-1/2 h-1/2 text-white" />;
    }
  };

  return (
    <div className={useRelative ? 'relative' : `fixed ${positionClasses[position]} z-50`}>
      <motion.div
        animate={controls}
        className="relative"
      >
        {/* Main Mascot */}
        <motion.div
          animate={{
            y: isIdle ? [0, -8, 0] : 0,
          }}
          transition={{
            duration: 2,
            repeat: isIdle ? Infinity : 0,
            ease: 'easeInOut',
          }}
          className="relative"
        >
          <motion.button
            onClick={handleClick}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className={`${sizeClasses[size]} rounded-full bg-gradient-to-br ${colors[currentExpression]} flex items-center justify-center shadow-2xl cursor-pointer relative overflow-hidden`}
          >
            {/* Pulse effect when clicked */}
            <AnimatePresence>
              {isClicked && (
                <motion.div
                  initial={{ scale: 1, opacity: 0.8 }}
                  animate={{ scale: 2, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 rounded-full bg-white"
                />
              )}
            </AnimatePresence>

            {/* Icon */}
            <motion.div
              animate={{
                scale: isWaving ? [1, 1.2, 1] : [1, 1.1, 1],
                rotate: isWaving ? [0, 20, -20, 0] : 0,
              }}
              transition={{
                duration: isWaving ? 0.5 : 1.5,
                repeat: isWaving ? 0 : Infinity,
                ease: 'easeInOut',
              }}
            >
              {getExpressionIcon()}
            </motion.div>

            {/* Eyes */}
            <div className="absolute top-1/3 left-1/4">
              <motion.div
                className="w-2 h-2 bg-white rounded-full"
                animate={{
                  scaleY: isBlinking ? 0.1 : 1,
                }}
                transition={{ duration: 0.15 }}
              />
            </div>
            <div className="absolute top-1/3 right-1/4">
              <motion.div
                className="w-2 h-2 bg-white rounded-full"
                animate={{
                  scaleY: isBlinking ? 0.1 : 1,
                }}
                transition={{ duration: 0.15 }}
              />
            </div>

            {/* Mouth (for happy expression) */}
            {currentExpression === 'happy' && (
              <motion.div
                className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-3 h-1.5 border-2 border-white rounded-full"
                animate={{
                  scaleX: [1, 1.2, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            )}
          </motion.button>

          {/* Notification dot */}
          {showTip && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full ring-2 ring-white"
            />
          )}
        </motion.div>

        {/* Message/Tip Bubble */}
        <AnimatePresence>
          {(message || showTip) && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.8 }}
              className={`absolute ${
                position.includes('bottom') ? 'bottom-full mb-2' : 'top-full mt-2'
              } ${
                position.includes('left') ? 'left-0' : 'right-0'
              } w-64 sm:w-72 bg-white rounded-2xl shadow-2xl p-4 border border-gray-100`}
            >
              <div className="flex items-start gap-2">
                <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${colors[currentExpression]} flex items-center justify-center flex-shrink-0`}>
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800 leading-relaxed font-medium">
                    {message || currentTip}
                  </p>
                </div>
                <button
                  onClick={() => {
                    setShowTip(false);
                    if (message) {
                      // Clear message if it's a prop
                    }
                  }}
                  className="text-gray-400 hover:text-gray-600 text-lg leading-none flex-shrink-0"
                >
                  ×
                </button>
              </div>
              {/* Arrow */}
              <div
                className={`absolute ${
                  position.includes('bottom') ? 'bottom-0 translate-y-full' : 'top-0 -translate-y-full'
                } ${
                  position.includes('left') ? 'left-6' : 'right-6'
                } w-0 h-0 border-l-8 border-r-8 ${
                  position.includes('bottom') ? 'border-t-8 border-t-white' : 'border-b-8 border-b-white'
                } border-transparent`}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating particles effect */}
        {currentExpression === 'excited' && (
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                animate={{
                  opacity: [0, 1, 0],
                  scale: [0, 1, 0],
                  x: Math.cos((i * Math.PI) / 3) * 30,
                  y: Math.sin((i * Math.PI) / 3) * 30,
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: i * 0.1,
                }}
                className="absolute top-1/2 left-1/2 w-2 h-2 bg-white rounded-full"
              />
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}
