import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import Mascot from './Mascot';
import { useApp } from '@/contexts/AppContext';
import { Search, Map, MessageCircle, Heart, ChevronRight, ChevronLeft, Camera, Mic, Sparkles, Zap, Users, TrendingUp } from 'lucide-react';

const features = [
  {
    icon: Search,
    title: 'جستجوی هوشمند',
    description: 'خاطرات و مکان‌ها را با پیشنهادات هوشمند پیدا کنید',
    color: 'from-blue-500 to-cyan-500',
    gradient: 'bg-gradient-to-br from-blue-50 to-cyan-50',
  },
  {
    icon: Map,
    title: 'نقشه تعاملی',
    description: 'مکان‌های جدید را کشف کنید و تجربیات تازه پیدا کنید',
    color: 'from-green-500 to-emerald-500',
    gradient: 'bg-gradient-to-br from-green-50 to-emerald-50',
  },
  {
    icon: MessageCircle,
    title: 'دستیار هوشمند',
    description: 'پیشنهادات شخصی‌سازی شده از دستیار دوستانه ما دریافت کنید',
    color: 'from-purple-500 to-indigo-500',
    gradient: 'bg-gradient-to-br from-purple-50 to-indigo-50',
  },
  {
    icon: Heart,
    title: 'اشتراک خاطرات',
    description: 'متن، پیام صوتی و عکس را با جامعه خود به اشتراک بگذارید',
    color: 'from-rose-500 to-pink-500',
    gradient: 'bg-gradient-to-br from-rose-50 to-pink-50',
  },
];

const quickActions = [
  { icon: Camera, label: 'عکس بگیرید', color: 'from-purple-500 to-pink-500' },
  { icon: Mic, label: 'صدا ضبط کنید', color: 'from-blue-500 to-cyan-500' },
  { icon: Map, label: 'مکان اضافه کنید', color: 'from-green-500 to-emerald-500' },
  { icon: Heart, label: 'خاطره بسازید', color: 'from-rose-500 to-pink-500' },
];

export default function Onboarding() {
  const [step, setStep] = useState(0);
  const { setShowOnboarding, setIsAuthenticated, setUser } = useApp();

  const handleSkip = () => {
    setShowOnboarding(false);
    setIsAuthenticated(true);
    setUser({
      id: '1',
      name: 'کاربر مهمان',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=guest',
      role: 'user',
      badges: [],
      streak: 0,
      profileCompletion: 30,
    });
  };

  const handleCreateAccount = (role: 'user' | 'vendor') => {
    setUser({
      id: '1',
      name: role === 'user' ? 'کاربر جدید' : 'کسب‌وکار جدید',
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${role}`,
      role,
      badges: [],
      streak: 0,
      profileCompletion: role === 'user' ? 50 : 30,
    });
    setIsAuthenticated(true);
    setShowOnboarding(false);
  };

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 z-50 flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-4xl w-full my-4 sm:my-8">
        <Card className="bg-white/95 backdrop-blur-xl shadow-2xl border-0 rounded-2xl sm:rounded-3xl overflow-hidden">
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div
                key="intro"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="p-4 sm:p-6 md:p-8 lg:p-12 text-center space-y-4 sm:space-y-6 md:space-y-8"
              >
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', delay: 0.2 }}
                  className="flex justify-center relative z-20 mb-4 sm:mb-6"
                >
                  <motion.div
                    animate={{
                      y: [0, -15, 0],
                      rotate: [0, 5, -5, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="relative z-20"
                    style={{ position: 'relative' }}
                  >
                    <Mascot size="xl" expression="excited" position="center" useRelative={true} />
                  </motion.div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold mb-3 sm:mb-4 px-2">
                    <span className="bg-gradient-to-r from-rose-600 via-pink-600 to-purple-600 bg-clip-text text-transparent">
                      به eBimarz خوش آمدید!
                    </span>
                  </h1>
                  <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-700 leading-relaxed max-w-2xl mx-auto px-4">
                    پلتفرم هوشمند شما برای اشتراک‌گذاری تجربیات و کشف مکان‌های شگفت‌انگیز
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                >
                  <Button 
                    onClick={() => setStep(1)} 
                    size="lg" 
                    className="bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 hover:from-rose-600 hover:via-pink-600 hover:to-purple-600 text-white text-base sm:text-lg px-6 sm:px-8 py-4 sm:py-6 rounded-xl sm:rounded-2xl shadow-xl hover:shadow-2xl transition-all w-full sm:w-auto"
                  >
                    شروع کنید
                    <ChevronRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
                  </Button>
                  <Button 
                    variant="ghost"
                    onClick={handleSkip}
                    className="text-gray-600 hover:text-gray-900 text-base sm:text-lg px-6 sm:px-8 py-4 sm:py-6 rounded-xl sm:rounded-2xl w-full sm:w-auto"
                  >
                    رد کردن
                  </Button>
                </motion.div>

                {/* Quick Actions Preview */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 mt-4 sm:mt-6 md:mt-8 px-2"
                >
                  {quickActions.map((action, index) => (
                    <motion.div
                      key={action.label}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.7 + index * 0.1 }}
                      whileHover={{ scale: 1.05, y: -5 }}
                      className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-4 border border-gray-200"
                    >
                      <div className={`w-12 h-12 mx-auto mb-2 rounded-xl bg-gradient-to-br ${action.color} flex items-center justify-center`}>
                        <action.icon className="w-6 h-6 text-white" />
                      </div>
                      <p className="text-xs font-semibold text-gray-700">{action.label}</p>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div
                key="features"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                className="p-4 sm:p-6 md:p-8 lg:p-12"
              >
                <div className="flex items-center justify-between mb-4 sm:mb-6 md:mb-8">
                  <Button 
                    variant="ghost" 
                    onClick={() => setStep(0)}
                    className="rounded-xl text-sm sm:text-base px-2 sm:px-4"
                  >
                    <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 ml-2" /> 
                    <span className="hidden sm:inline">بازگشت</span>
                  </Button>
                  <div className="flex justify-center scale-75 sm:scale-100 relative z-20">
                    <Mascot size="md" expression="happy" position="center" useRelative={true} />
                  </div>
                  <div className="w-12 sm:w-20" />
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center mb-10"
                >
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-3 sm:mb-4 px-2">
                    <span className="bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
                      ویژگی‌های شگفت‌انگیز
                    </span>
                  </h2>
                  <p className="text-gray-600 text-sm sm:text-base md:text-lg px-4">همه چیز که برای شروع نیاز دارید</p>
                </motion.div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  {features.map((feature, index) => (
                    <motion.div
                      key={feature.title}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.05, y: -5 }}
                    >
                      <Card className={`p-4 sm:p-5 md:p-6 hover:shadow-2xl transition-all duration-300 border-0 ${feature.gradient} hover:scale-105`}>
                        <div className={`w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-xl sm:rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-3 sm:mb-4 shadow-lg`}>
                          <feature.icon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" />
                        </div>
                        <h3 className="font-bold text-base sm:text-lg md:text-xl mb-2 text-gray-900">{feature.title}</h3>
                        <p className="text-gray-700 leading-relaxed text-sm sm:text-base">{feature.description}</p>
                      </Card>
                    </motion.div>
                  ))}
                </div>

                <div className="flex justify-center gap-4">
                  <Button 
                    variant="outline"
                    onClick={() => setStep(0)}
                    className="rounded-xl"
                  >
                    بازگشت
                  </Button>
                  <Button 
                    onClick={() => setStep(2)} 
                    size="lg" 
                    className="bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 hover:from-rose-600 hover:via-pink-600 hover:to-purple-600 text-white rounded-xl shadow-xl"
                  >
                    ادامه
                    <ChevronRight className="mr-2 w-5 h-5" />
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="role"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                className="p-4 sm:p-6 md:p-8 lg:p-12"
              >
                <div className="flex items-center justify-between mb-8">
                  <Button 
                    variant="ghost" 
                    onClick={() => setStep(1)}
                    className="rounded-xl"
                  >
                    <ChevronLeft className="w-5 h-5 ml-2" /> 
                    بازگشت
                  </Button>
                  <div className="flex justify-center relative z-20">
                    <Mascot size="md" expression="curious" position="center" useRelative={true} />
                  </div>
                  <div className="w-20" />
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center mb-10"
                >
                  <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
                    <span className="bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
                      نقش خود را انتخاب کنید
                    </span>
                  </h2>
                  <p className="text-gray-600 text-lg">چگونه می‌خواهید از eBimarz استفاده کنید؟</p>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    whileHover={{ scale: 1.05, y: -10 }}
                  >
                    <Card 
                      className="p-4 sm:p-6 md:p-8 cursor-pointer hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-rose-400 bg-gradient-to-br from-white to-blue-50/50 rounded-2xl sm:rounded-3xl"
                      onClick={() => handleCreateAccount('user')}
                    >
                      <div className="text-center space-y-4 sm:space-y-6">
                        <motion.div
                          whileHover={{ rotate: 360, scale: 1.1 }}
                          transition={{ duration: 0.5 }}
                          className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 mx-auto bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full flex items-center justify-center shadow-2xl"
                        >
                          <Heart className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-white" />
                        </motion.div>
                        <div>
                          <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 sm:mb-3">کاربر عادی</h3>
                          <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-3 sm:mb-4 px-2">
                            خاطرات را به اشتراک بگذارید، مکان‌ها را کشف کنید و با دیگران ارتباط برقرار کنید
                          </p>
                          <div className="flex flex-wrap gap-1.5 sm:gap-2 justify-center">
                            <span className="px-2 sm:px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold">اشتراک خاطرات</span>
                            <span className="px-2 sm:px-3 py-1 bg-cyan-100 text-cyan-700 rounded-full text-xs font-semibold">کشف مکان‌ها</span>
                            <span className="px-2 sm:px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-semibold">تعامل اجتماعی</span>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                    whileHover={{ scale: 1.05, y: -10 }}
                  >
                    <Card 
                      className="p-4 sm:p-6 md:p-8 cursor-pointer hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-rose-400 bg-gradient-to-br from-white to-orange-50/50 rounded-2xl sm:rounded-3xl"
                      onClick={() => handleCreateAccount('vendor')}
                    >
                      <div className="text-center space-y-4 sm:space-y-6">
                        <motion.div
                          whileHover={{ rotate: 360, scale: 1.1 }}
                          transition={{ duration: 0.5 }}
                          className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 mx-auto bg-gradient-to-br from-orange-400 to-pink-400 rounded-full flex items-center justify-center shadow-2xl"
                        >
                          <Map className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-white" />
                        </motion.div>
                        <div>
                          <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 sm:mb-3">صاحب کسب‌وکار</h3>
                          <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-3 sm:mb-4 px-2">
                            کسب‌وکار خود را معرفی کنید و با مشتریان تعامل داشته باشید
                          </p>
                          <div className="flex flex-wrap gap-1.5 sm:gap-2 justify-center">
                            <span className="px-2 sm:px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-semibold">معرفی کسب‌وکار</span>
                            <span className="px-2 sm:px-3 py-1 bg-pink-100 text-pink-700 rounded-full text-xs font-semibold">جذب مشتری</span>
                            <span className="px-2 sm:px-3 py-1 bg-rose-100 text-rose-700 rounded-full text-xs font-semibold">آمار پیشرفته</span>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                </div>

                <div className="text-center">
                  <Button 
                    variant="ghost" 
                    onClick={handleSkip} 
                    className="text-gray-500 hover:text-gray-700 rounded-xl"
                  >
                    فعلاً رد کنم
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Progress Indicator */}
          <div className="px-4 sm:px-6 md:px-8 pb-4 sm:pb-6">
            <div className="flex items-center justify-center gap-2">
              {[0, 1, 2].map((s) => (
                <div
                  key={s}
                  className={`h-1.5 sm:h-2 rounded-full transition-all ${
                    step === s ? 'w-6 sm:w-8 bg-gradient-to-r from-rose-500 to-pink-500' : 'w-1.5 sm:w-2 bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
