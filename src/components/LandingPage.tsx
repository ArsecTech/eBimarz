import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useApp } from '@/contexts/AppContext';
import { 
  Sparkles, Map, MessageCircle, Heart, Search, Zap, Users, TrendingUp, 
  ArrowRight, Star, Quote, Shield, Rocket, Globe, Camera, Mic, 
  MapPin, Clock, Award, CheckCircle, Play, Download, Smartphone
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import Mascot from './Mascot';

const features = [
  {
    icon: Search,
    title: 'جستجوی هوشمند',
    description: 'با هوش مصنوعی پیشرفته، مکان‌ها و تجربیات را پیدا کنید',
    color: 'from-blue-500 to-cyan-500',
    gradient: 'bg-gradient-to-br from-blue-500/20 to-cyan-500/20',
  },
  {
    icon: Heart,
    title: 'اشتراک خاطرات',
    description: 'خاطرات خود را با جامعه به اشتراک بگذارید',
    color: 'from-rose-500 to-pink-500',
    gradient: 'bg-gradient-to-br from-rose-500/20 to-pink-500/20',
  },
  {
    icon: Map,
    title: 'نقشه تعاملی',
    description: 'مکان‌های جدید را روی نقشه کشف کنید',
    color: 'from-green-500 to-emerald-500',
    gradient: 'bg-gradient-to-br from-green-500/20 to-emerald-500/20',
  },
  {
    icon: MessageCircle,
    title: 'دستیار هوشمند',
    description: 'پیشنهادات شخصی‌سازی شده دریافت کنید',
    color: 'from-purple-500 to-indigo-500',
    gradient: 'bg-gradient-to-br from-purple-500/20 to-indigo-500/20',
  },
];

const stats = [
  { number: '50K+', label: 'کاربر فعال' },
  { number: '200K+', label: 'خاطره به اشتراک گذاشته شده' },
  { number: '10K+', label: 'مکان ثبت شده' },
  { number: '4.9', label: 'امتیاز کاربران' },
];

const testimonials = [
  {
    name: 'سارا احمدی',
    role: 'مسافر',
    content: 'eBimarz به من کمک کرد تا بهترین مکان‌های تهران را پیدا کنم! تجربه فوق‌العاده‌ای بود.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sara',
    rating: 5,
  },
  {
    name: 'علی رضایی',
    role: 'کافه‌دار',
    content: 'پلتفرم عالی برای معرفی کسب‌وکارم. مشتریان زیادی پیدا کردم و رضایت کامل دارم!',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ali',
    rating: 5,
  },
  {
    name: 'محمد کریمی',
    role: 'گردشگر',
    content: 'تجربه فوق‌العاده! خاطرات زیبایی ساختم و مکان‌های جدید کشف کردم. واقعاً عالی است.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mohammad',
    rating: 5,
  },
];

const benefits = [
  { icon: Shield, text: 'امنیت بالا' },
  { icon: Rocket, text: 'عملکرد سریع' },
  { icon: Globe, text: 'دسترسی جهانی' },
  { icon: Award, text: 'کیفیت برتر' },
];

export default function LandingPage() {
  const { setShowLanding, setShowOnboarding } = useApp();
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, -100]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleGetStarted = () => {
    setShowLanding(false);
    setShowOnboarding(true);
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-hidden relative">
      {/* Animated Background with Mouse Follow */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute w-96 h-96 bg-rose-500/20 rounded-full blur-3xl"
          animate={{
            x: mousePosition.x - 192,
            y: mousePosition.y - 192,
          }}
          transition={{ type: 'spring', stiffness: 50, damping: 30 }}
        />
        <motion.div
          className="absolute w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
          animate={{
            x: mousePosition.x - 192 + 200,
            y: mousePosition.y - 192 + 200,
          }}
          transition={{ type: 'spring', stiffness: 50, damping: 30, delay: 0.1 }}
        />
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
        
        {/* Floating Particles */}
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -50, 0],
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 4 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      {/* Navigation Bar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 bg-white/5 backdrop-blur-xl border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500 to-pink-500 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-extrabold bg-gradient-to-r from-rose-400 to-pink-400 bg-clip-text text-transparent">
                eBimarz
              </span>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <a href="#features" className="text-gray-300 hover:text-white transition-colors">ویژگی‌ها</a>
              <a href="#testimonials" className="text-gray-300 hover:text-white transition-colors">نظرات</a>
              <a href="#pricing" className="text-gray-300 hover:text-white transition-colors">قیمت‌گذاری</a>
            </div>
            <Button
              onClick={handleGetStarted}
              className="bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white rounded-xl"
            >
              شروع کنید
            </Button>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <motion.section
        style={{ opacity, scale, y }}
        className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-32 pb-20"
      >
        {/* Mascot with Animation - Top Right (Fixed Position) */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, type: 'spring' }}
          className="fixed top-24 right-4 md:right-8 lg:right-16 z-50 pointer-events-none"
        >
          {/* Backdrop for better visibility */}
          <div className="absolute inset-0 -inset-4 bg-white/5 backdrop-blur-sm rounded-full blur-xl opacity-50" />
          
          <motion.div
            animate={{
              y: [0, -20, 0],
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="scale-75 md:scale-100 relative z-10"
            style={{ 
              filter: 'drop-shadow(0 10px 40px rgba(244, 63, 94, 0.4)) drop-shadow(0 0 20px rgba(236, 72, 153, 0.3))',
            }}
          >
            <Mascot size="xl" expression="excited" position="top-right" />
          </motion.div>
        </motion.div>

        <div className="max-w-7xl mx-auto text-center z-10 relative">

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold mb-6 leading-tight"
          >
            <motion.span
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: 'linear',
              }}
              style={{
                background: 'linear-gradient(90deg, #f43f5e, #ec4899, #a855f7, #f43f5e)',
                backgroundSize: '200% 100%',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              دنیای خود را
            </motion.span>
            <br />
            <span className="text-white">به اشتراک بگذارید</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl sm:text-2xl md:text-3xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed font-light"
          >
            پلتفرم هوشمند برای <span className="text-rose-400 font-semibold">اشتراک‌گذاری خاطرات</span>، 
            <span className="text-pink-400 font-semibold"> کشف مکان‌های جدید</span> و 
            <span className="text-purple-400 font-semibold"> دریافت پیشنهادات شخصی‌سازی شده</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
          >
            <Button
              onClick={handleGetStarted}
              size="lg"
              className="bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 hover:from-rose-600 hover:via-pink-600 hover:to-purple-600 text-white text-xl px-10 py-7 rounded-2xl shadow-2xl hover:shadow-rose-500/50 transition-all group"
            >
              شروع رایگان
              <ArrowRight className="mr-2 w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              onClick={() => {
                document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
              }}
              size="lg"
              className="border-2 border-white/80 bg-white/10 backdrop-blur-md text-white hover:bg-white/20 hover:border-white text-xl px-10 py-7 rounded-2xl shadow-xl hover:shadow-2xl transition-all group"
            >
              <Play className="ml-2 w-6 h-6 group-hover:scale-110 transition-transform" />
              تماشای ویدیو
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                whileHover={{ scale: 1.1, y: -5 }}
                className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20"
              >
                <p className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-rose-400 to-pink-400 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </p>
                <p className="text-gray-300 text-sm md:text-base">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Features Section */}
      <section id="features" className="relative py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-block px-4 py-2 bg-rose-500/20 rounded-full text-rose-400 font-semibold mb-4"
            >
              ویژگی‌های منحصر به فرد
            </motion.span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6">
              <span className="bg-gradient-to-r from-rose-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
                همه چیز که نیاز دارید
              </span>
            </h2>
            <p className="text-gray-300 text-xl max-w-3xl mx-auto leading-relaxed">
              پلتفرم eBimarz با تکنولوژی پیشرفته و رابط کاربری ساده، تجربه‌ای بی‌نظیر ارائه می‌دهد
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -15, scale: 1.05 }}
                className="group"
              >
                <Card className="bg-white/10 backdrop-blur-xl border-white/20 p-8 rounded-3xl h-full hover:bg-white/15 transition-all relative overflow-hidden">
                  <div className={`absolute inset-0 ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity`} />
                  <div className="relative z-10">
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                      className={`w-20 h-20 rounded-3xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 shadow-2xl`}
                    >
                      <feature.icon className="w-10 h-10 text-white" />
                    </motion.div>
                    <h3 className="text-2xl font-bold text-white mb-3">{feature.title}</h3>
                    <p className="text-gray-300 leading-relaxed text-lg">{feature.description}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="relative py-32 px-4 sm:px-6 lg:px-8 bg-white/5">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6">
              <span className="bg-gradient-to-r from-rose-400 to-pink-400 bg-clip-text text-transparent">
                چگونه کار می‌کند؟
              </span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Camera, title: '1. خاطره بسازید', desc: 'عکس، متن یا صدا را به اشتراک بگذارید' },
              { icon: MapPin, title: '2. مکان اضافه کنید', desc: 'موقعیت خود را روی نقشه مشخص کنید' },
              { icon: Heart, title: '3. به اشتراک بگذارید', desc: 'با جامعه eBimarz خاطرات خود را به اشتراک بگذارید' },
            ].map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="text-center"
              >
                <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-rose-500 to-pink-500 flex items-center justify-center shadow-2xl">
                  <step.icon className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-gray-300 text-lg">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Engine Section */}
      <section className="relative py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <motion.span
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="inline-block px-4 py-2 bg-purple-500/20 rounded-full text-purple-400 font-semibold mb-4"
              >
                هوش مصنوعی پیشرفته
              </motion.span>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6">
                <span className="bg-gradient-to-r from-rose-400 to-pink-400 bg-clip-text text-transparent">
                  موتور هوش مصنوعی
                </span>
              </h2>
              <p className="text-gray-300 text-xl mb-8 leading-relaxed">
                با استفاده از هوش مصنوعی پیشرفته، eBimarz بهترین پیشنهادات را بر اساس علایق و موقعیت شما ارائه می‌دهد.
              </p>
              <ul className="space-y-5">
                {['پیشنهادات شخصی‌سازی شده', 'تحلیل رفتار کاربر', 'جستجوی هوشمند', 'دستیار مجازی'].map((item, i) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-4 text-gray-300 text-lg"
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-6 h-6 text-white" />
                    </div>
                    {item}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-rose-500/20 via-pink-500/20 to-purple-500/20 rounded-3xl p-8 backdrop-blur-xl border border-white/20 shadow-2xl">
                <div className="space-y-6">
                  {[1, 2, 3, 4].map((i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.15 }}
                      className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm border border-white/10"
                    >
                      <div className="flex items-center gap-4 mb-3">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-400 to-pink-400 flex items-center justify-center">
                          <Zap className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="h-3 bg-white/20 rounded-full mb-2" style={{ width: `${60 + i * 8}%` }} />
                          <div className="h-2 bg-white/10 rounded-full" style={{ width: `${40 + i * 5}%` }} />
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="relative py-32 px-4 sm:px-6 lg:px-8 bg-white/5">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6">
              <span className="bg-gradient-to-r from-rose-400 to-pink-400 bg-clip-text text-transparent">
                نظرات کاربران
              </span>
            </h2>
            <p className="text-gray-300 text-xl">آنچه کاربران ما می‌گویند</p>
          </motion.div>

          <div className="max-w-5xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial}
                initial={{ opacity: 0, x: 50, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -50, scale: 0.95 }}
                className="bg-white/10 backdrop-blur-xl rounded-3xl p-10 border border-white/20 shadow-2xl"
              >
                <Quote className="w-16 h-16 text-rose-400 mb-6" />
                <p className="text-gray-200 text-xl mb-8 leading-relaxed">
                  "{testimonials[currentTestimonial].content}"
                </p>
                <div className="flex items-center gap-6">
                  <img
                    src={testimonials[currentTestimonial].avatar}
                    alt={testimonials[currentTestimonial].name}
                    className="w-16 h-16 rounded-full ring-4 ring-rose-500/50"
                  />
                  <div className="flex-1">
                    <p className="text-white font-bold text-lg">{testimonials[currentTestimonial].name}</p>
                    <p className="text-gray-400">{testimonials[currentTestimonial].role}</p>
                  </div>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
            <div className="flex justify-center gap-3 mt-8">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentTestimonial(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === currentTestimonial ? 'bg-rose-400 w-12' : 'bg-white/30 w-2'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.text}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-rose-500 to-pink-500 flex items-center justify-center">
                  <benefit.icon className="w-8 h-8 text-white" />
                </div>
                <p className="text-white font-semibold">{benefit.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto text-center bg-gradient-to-r from-rose-500/20 via-pink-500/20 to-purple-500/20 rounded-3xl p-16 backdrop-blur-xl border border-white/20 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-rose-500/10 to-purple-500/10 animate-pulse" />
          <div className="relative z-10">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6">
              <span className="bg-gradient-to-r from-rose-400 to-pink-400 bg-clip-text text-transparent">
                آماده شروع هستید؟
              </span>
            </h2>
            <p className="text-gray-300 text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
              همین الان به جامعه eBimarz بپیوندید و خاطرات خود را به اشتراک بگذارید. شروع کاملاً رایگان است!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                onClick={handleGetStarted}
                size="lg"
                className="bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 hover:from-rose-600 hover:via-pink-600 hover:to-purple-600 text-white text-xl px-10 py-7 rounded-2xl shadow-2xl"
              >
                شروع رایگان
                <ArrowRight className="mr-2 w-6 h-6" />
              </Button>
              <Button
                size="lg"
                className="border-2 border-white/80 bg-white/10 backdrop-blur-md text-white hover:bg-white/20 hover:border-white text-xl px-10 py-7 rounded-2xl shadow-xl hover:shadow-2xl transition-all group"
              >
                <Download className="mr-2 w-6 h-6 group-hover:scale-110 transition-transform" />
                دانلود اپلیکیشن
              </Button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative py-16 px-4 sm:px-6 lg:px-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500 to-pink-500 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-extrabold bg-gradient-to-r from-rose-400 to-pink-400 bg-clip-text text-transparent">
                  eBimarz
                </span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">پلتفرم هوشمند اشتراک‌گذاری خاطرات و تجربیات</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">محصول</h4>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">ویژگی‌ها</a></li>
                <li><a href="#" className="hover:text-white transition-colors">قیمت‌گذاری</a></li>
                <li><a href="#" className="hover:text-white transition-colors">به‌روزرسانی‌ها</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">شرکت</h4>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">درباره ما</a></li>
                <li><a href="#" className="hover:text-white transition-colors">تماس با ما</a></li>
                <li><a href="#" className="hover:text-white transition-colors">شغل‌ها</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">پشتیبانی</h4>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">مرکز کمک</a></li>
                <li><a href="#" className="hover:text-white transition-colors">حریم خصوصی</a></li>
                <li><a href="#" className="hover:text-white transition-colors">شرایط استفاده</a></li>
              </ul>
            </div>
          </div>
          <div className="text-center text-gray-400 text-sm border-t border-white/10 pt-8">
            © 2024 eBimarz. تمامی حقوق محفوظ است.
          </div>
        </div>
      </footer>
    </div>
  );
}
