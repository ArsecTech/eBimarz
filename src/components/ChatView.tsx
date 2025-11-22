import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Send, Sparkles, Bot, User, Mic, Image as ImageIcon, MapPin, Heart, Smile, Zap } from 'lucide-react';
import Mascot from './Mascot';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  type?: 'text' | 'location' | 'suggestion';
  suggestions?: string[];
}

const initialMessages: Message[] = [
  {
    id: '1',
    text: 'سلام! 👋 من دستیار هوشمند eBimarz هستم. امروز چطور می‌تونم بهتون کمک کنم تا مکان‌های شگفت‌انگیز رو کشف کنید؟',
    sender: 'bot',
    timestamp: new Date(),
  },
];

const botResponses = [
  'بر اساس علایق شما، پیشنهاد می‌کنم کافه جدید مرکز شهر رو بررسی کنید! ☕',
  '5 رستوران عالی نزدیک شما پیدا کردم. می‌خواید ببینیدشون؟ 🍽️',
  'خیلی جالبه! بذارید بهتون کمک کنم تجربیات مشابه پیدا کنید. ✨',
  'می‌تونم کمکتون کنم! دنبال چه نوع مکانی می‌گردید؟ 🔍',
  'چند مکان محبوب در منطقه شما هست که می‌تونید امتحان کنید! 📍',
  'بر اساس تاریخچه شما، این مکان‌ها رو پیشنهاد می‌دم! 🎯',
  'کافه‌های دنج و آرام برای کار یا مطالعه پیدا کردم! 📚',
  'رستوران‌های محلی با غذاهای سنتی ایرانی پیشنهاد می‌کنم! 🍲',
];

const suggestedPrompts = [
  { icon: '☕', text: 'بهترین کافه‌های نزدیک من' },
  { icon: '🍽️', text: 'رستوران‌های محبوب تهران' },
  { icon: '📸', text: 'مکان‌های مناسب برای عکاسی' },
  { icon: '🌳', text: 'پارک‌های زیبا برای پیاده‌روی' },
  { icon: '💼', text: 'کافه‌های دنج برای کار' },
  { icon: '🍲', text: 'رستوران‌های سنتی ایرانی' },
];

export default function ChatView() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);
    inputRef.current?.focus();

    // Simulate bot response
    setTimeout(() => {
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponses[Math.floor(Math.random() * botResponses.length)],
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handlePromptClick = (prompt: string) => {
    setInputValue(prompt);
    setTimeout(() => handleSend(), 100);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50/50 to-purple-50/30 pb-24 md:pb-6">
      <div className="max-w-5xl mx-auto h-[calc(100vh-8rem)] md:h-[calc(100vh-4rem)] flex flex-col p-4">
        {/* Header - Enhanced */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 rounded-2xl md:rounded-3xl p-4 sm:p-6 mb-4 shadow-xl relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-rose-600/20 via-pink-600/20 to-purple-600/20 animate-pulse" />
          <div className="relative z-10 flex items-center gap-3 sm:gap-4">
            <div className="relative">
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, -5, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <Mascot size="md" expression="happy" />
              </motion.div>
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.7, 1, 0.7],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
                className="absolute -top-1 -right-1"
              >
                <Sparkles className="w-5 h-5 text-yellow-300 drop-shadow-lg" />
              </motion.div>
            </div>
            <div className="flex-1">
              <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white mb-1">
                دستیار هوشمند eBimarz
              </h1>
              <p className="text-rose-100 text-xs sm:text-sm md:text-base flex items-center gap-2">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                آنلاین و آماده کمک
              </p>
            </div>
            <div className="hidden sm:flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Messages Container - Enhanced */}
        <Card className="flex-1 flex flex-col bg-white/95 backdrop-blur-lg shadow-2xl border-0 rounded-2xl md:rounded-3xl overflow-hidden mb-4">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 scrollbar-thin scrollbar-thumb-rose-200 scrollbar-track-transparent">
            {messages.map((message, index) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex items-start gap-2 sm:gap-3 max-w-[90%] sm:max-w-[85%] md:max-w-[75%] ${message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                  {/* Avatar */}
                  {message.sender === 'bot' ? (
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-rose-400 to-pink-400 flex items-center justify-center shadow-lg">
                        <Bot className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                      </div>
                    </div>
                  ) : (
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-purple-400 to-indigo-400 flex items-center justify-center shadow-lg">
                        <User className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                      </div>
                    </div>
                  )}

                  {/* Message Bubble */}
                  <div
                    className={`rounded-2xl md:rounded-3xl px-4 sm:px-5 md:px-6 py-3 sm:py-4 shadow-lg relative ${
                      message.sender === 'user'
                        ? 'bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 text-white'
                        : 'bg-gray-100 text-gray-900 border border-gray-200'
                    }`}
                  >
                    <p className="text-sm sm:text-base leading-relaxed whitespace-pre-wrap">
                      {message.text}
                    </p>
                    <p className={`text-xs mt-2 flex items-center gap-1 ${message.sender === 'user' ? 'text-rose-100' : 'text-gray-500'}`}>
                      <span>{new Date(message.timestamp).toLocaleTimeString('fa-IR', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}</span>
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-start"
              >
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-rose-400 to-pink-400 flex items-center justify-center shadow-lg">
                      <Bot className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                    </div>
                  </div>
                  <div className="bg-gray-100 rounded-2xl md:rounded-3xl px-4 md:px-5 py-3 md:py-4 border border-gray-200">
                    <div className="flex gap-2">
                      <motion.div
                        animate={{ y: [0, -8, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                        className="w-2.5 h-2.5 bg-gray-400 rounded-full"
                      />
                      <motion.div
                        animate={{ y: [0, -8, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                        className="w-2.5 h-2.5 bg-gray-400 rounded-full"
                      />
                      <motion.div
                        animate={{ y: [0, -8, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                        className="w-2.5 h-2.5 bg-gray-400 rounded-full"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggested Prompts - Enhanced */}
          {messages.length <= 1 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="px-4 sm:px-6 pb-4 border-t border-gray-100 pt-4 bg-gradient-to-b from-transparent to-rose-50/30"
            >
              <p className="text-xs sm:text-sm text-gray-600 mb-3 font-semibold flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-rose-500" />
                پیشنهادات سریع:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {suggestedPrompts.map((prompt, index) => (
                  <motion.button
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handlePromptClick(prompt.text)}
                    className="text-xs sm:text-sm px-3 sm:px-4 py-2 sm:py-2.5 bg-white hover:bg-gradient-to-r hover:from-rose-50 hover:to-pink-50 border border-gray-200 hover:border-rose-300 rounded-xl sm:rounded-full text-gray-700 hover:text-rose-600 transition-all shadow-sm hover:shadow-md flex items-center gap-2 justify-center"
                  >
                    <span className="text-base sm:text-lg">{prompt.icon}</span>
                    <span className="hidden sm:inline">{prompt.text}</span>
                    <span className="sm:hidden">{prompt.text.split(' ')[0]}</span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Input - Enhanced */}
          <div className="p-4 sm:p-6 border-t border-gray-100 bg-gradient-to-b from-white to-gray-50/50">
            <div className="flex gap-2 sm:gap-3">
              <div className="flex-1 relative">
                <Input
                  ref={inputRef}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  placeholder="پیام خود را بنویسید..."
                  className="border-2 border-gray-200 focus:border-rose-400 rounded-xl md:rounded-2xl bg-white text-sm sm:text-base py-3 sm:py-4 pr-12 sm:pr-14"
                />
                <div className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 flex gap-1">
                  <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
                    <Smile className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
                  </button>
                </div>
              </div>
              <Button
                onClick={handleSend}
                disabled={!inputValue.trim()}
                size="lg"
                className="bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 hover:from-rose-600 hover:via-pink-600 hover:to-purple-600 text-white shadow-lg rounded-xl md:rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed px-4 sm:px-6 shrink-0"
              >
                <Send className="w-4 h-4 sm:w-5 sm:h-5" />
              </Button>
            </div>
            <div className="flex items-center justify-center gap-4 mt-3 pt-3 border-t border-gray-100">
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors group">
                <Mic className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 group-hover:text-rose-500" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors group">
                <ImageIcon className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 group-hover:text-rose-500" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors group">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 group-hover:text-rose-500" />
              </button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
