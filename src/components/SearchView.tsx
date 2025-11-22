import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Mic, Search, Sparkles, MapPin, TrendingUp } from 'lucide-react';
import Mascot from './Mascot';
import { motion, AnimatePresence } from 'framer-motion';

const suggestions = [
  'بهترین کافه‌های نزدیک',
  'گنجینه‌های پنهان شهر',
  'فعالیت‌های آخر هفته',
  'رستوران‌های محلی',
];

const recommendations = [
  {
    id: '1',
    title: 'کافه گوشه دنج',
    type: 'مکان',
    reason: 'محبوب در بین عاشقان قهوه در منطقه شما',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400&q=80',
    rating: 4.8,
  },
  {
    id: '2',
    title: 'پارک دروازه طلایی',
    type: 'موقعیت',
    reason: 'عالی برای پیاده‌روی آخر هفته بر اساس علایق شما',
    image: 'https://images.unsplash.com/photo-1519331379826-f10be5486c6f?w=400&q=80',
    rating: 4.9,
  },
  {
    id: '3',
    title: 'خاطرات ساحل غروب',
    type: 'خاطره',
    reason: 'شبیه به مکان‌هایی که بازدید کرده‌اید',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&q=80',
    rating: 4.7,
  },
];

export default function SearchView() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const handleVoiceSearch = () => {
    setIsRecording(!isRecording);
    // Simulate voice recording
    if (!isRecording) {
      setTimeout(() => {
        setIsRecording(false);
        setSearchQuery('Coffee shops near me');
        setShowResults(true);
      }, 2000);
    }
  };

  const handleSearch = () => {
    if (searchQuery.trim()) {
      setShowResults(true);
    }
  };

  return (
    <div className="space-y-6 pb-20 md:pb-4">
      {/* Hero Search Section */}
      <div className="bg-gradient-to-br from-rose-100 via-pink-100 to-purple-100 rounded-3xl p-8 relative overflow-hidden shadow-2xl">
        <div className="absolute top-4 left-4">
          <Mascot size="md" expression="curious" message="دنبال چی می‌گردی؟" />
        </div>

        <h2 className="text-4xl font-extrabold mb-6 bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
          کشف و جستجو
        </h2>
        
        <div className="flex gap-2 max-w-2xl">
          <div className="flex-1 relative">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              placeholder="جستجو برای مکان‌ها، خاطرات یا تجربیات..."
              className="pr-10 pl-12 h-14 text-lg bg-white/90 backdrop-blur-sm border-0 shadow-lg"
            />
            <Button
              size="icon"
              variant="ghost"
              onClick={handleVoiceSearch}
              className={`absolute left-1 top-1/2 -translate-y-1/2 ${isRecording ? 'text-red-500 animate-pulse' : ''}`}
            >
              <Mic className="w-5 h-5" />
            </Button>
          </div>
          <Button 
            onClick={handleSearch} 
            size="lg" 
            className="bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 hover:from-rose-600 hover:via-pink-600 hover:to-purple-600 text-white shadow-xl h-14 px-8"
          >
            جستجو
          </Button>
        </div>

        {/* Autocomplete Suggestions */}
        <AnimatePresence>
          {searchQuery && !showResults && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mt-4 bg-white/95 backdrop-blur-sm rounded-xl shadow-xl p-2 max-w-2xl border border-gray-100"
            >
              {suggestions
                .filter(s => s.includes(searchQuery))
                .map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setSearchQuery(suggestion);
                      setShowResults(true);
                    }}
                    className="w-full text-right px-4 py-3 hover:bg-gradient-to-r hover:from-rose-50 hover:to-pink-50 rounded-lg flex items-center gap-2 transition-all"
                  >
                    <TrendingUp className="w-4 h-4 text-rose-500" />
                    <span className="font-medium">{suggestion}</span>
                  </button>
                ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* AI Recommendations */}
      {showResults && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-rose-600" />
            <h3 className="text-2xl font-bold text-gray-900">پیشنهادات هوشمند</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {recommendations.map((rec, index) => (
              <motion.div
                key={rec.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 cursor-pointer group border-0 bg-white/90 backdrop-blur-sm hover:scale-105">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={rec.image}
                      alt={rec.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <Badge className="absolute top-3 left-3 bg-white/95 text-gray-900 border-0 shadow-lg font-semibold">
                      {rec.type}
                    </Badge>
                  </div>
                  <div className="p-5">
                    <div className="flex items-start justify-between mb-3">
                      <h4 className="font-bold text-lg text-gray-900">{rec.title}</h4>
                      <div className="flex items-center gap-1 text-yellow-500">
                        <span className="text-sm font-bold persian-number">{rec.rating}</span>
                        <span className="text-lg">★</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-2 text-sm text-gray-700 leading-relaxed">
                      <Sparkles className="w-4 h-4 mt-0.5 flex-shrink-0 text-rose-500" />
                      <p>{rec.reason}</p>
                    </div>
                    {rec.type === 'مکان' && (
                      <div className="flex items-center gap-1 mt-3 text-sm text-gray-600 bg-gray-50 px-3 py-1.5 rounded-lg w-fit">
                        <MapPin className="w-4 h-4 text-rose-500" />
                        <span className="persian-number">2.3 کیلومتر دورتر</span>
                      </div>
                    )}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Trending Searches */}
      {!showResults && (
        <div className="space-y-4">
          <h3 className="text-2xl font-bold text-gray-900">جستجوهای پرطرفدار</h3>
          <div className="flex flex-wrap gap-2">
            {suggestions.map((suggestion, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="cursor-pointer hover:bg-gradient-to-r hover:from-rose-100 hover:to-pink-100 px-5 py-2.5 text-sm font-semibold border-0 shadow-md hover:shadow-lg transition-all hover:scale-105"
                onClick={() => {
                  setSearchQuery(suggestion);
                  setShowResults(true);
                }}
              >
                {suggestion}
              </Badge>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
