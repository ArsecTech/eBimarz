import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Heart, Flame, Sparkles, MapPin, Volume2, Lock, Globe, TrendingUp, Filter } from 'lucide-react';
import { Memory, useApp } from '@/contexts/AppContext';
import { generateMockMemories } from '@/lib/mockData';
import { motion } from 'framer-motion';

export const formatPersianTime = (date: Date): string => {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (days > 0) return `${days} روز پیش`;
  if (hours > 0) return `${hours} ساعت پیش`;
  if (minutes > 0) return `${minutes} دقیقه پیش`;
  return 'همین الان';
};

export default function MemoryFeed() {
  const { memories: contextMemories, setCurrentView, setSelectedMemory } = useApp();
  const [memories, setMemories] = useState<Memory[]>([]);
  const [reactedMemories, setReactedMemories] = useState<Set<string>>(new Set());
  const [filter, setFilter] = useState<'recent' | 'nearby' | 'popular' | 'trending'>('recent');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const mockMemories = generateMockMemories(15);
    setMemories(mockMemories);
  }, []);

  useEffect(() => {
    if (contextMemories.length > 0) {
      setMemories(prev => [...contextMemories, ...prev]);
    }
  }, [contextMemories]);

  const handleLoadMore = () => {
    setIsLoading(true);
    setTimeout(() => {
      const newMemories = generateMockMemories(5);
      setMemories(prev => [...prev, ...newMemories]);
      setIsLoading(false);
    }, 1000);
  };

  const handleReaction = (memoryId: string, reactionType: 'heart' | 'wow' | 'fire') => {
    setMemories(prev => prev.map(memory => {
      if (memory.id === memoryId) {
        return {
          ...memory,
          reactions: {
            ...memory.reactions,
            [reactionType]: memory.reactions[reactionType] + 1,
          },
        };
      }
      return memory;
    }));
    setReactedMemories(prev => new Set(prev).add(memoryId));
  };

  const filteredMemories = memories.filter(memory => {
    if (filter === 'trending') return memory.isTrending;
    if (filter === 'popular') return memory.reactions.heart > 10;
    return true;
  }).sort((a, b) => {
    if (filter === 'recent') return b.timestamp.getTime() - a.timestamp.getTime();
    if (filter === 'popular') return b.reactions.heart - a.reactions.heart;
    return 0;
  });

  return (
    <div className="space-y-6 pb-20 md:pb-4">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-3xl font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent mb-2">
              خاطرات جامعه
            </h2>
            <p className="text-gray-600">تجربیات و لحظات زیبای دیگران را ببینید و به اشتراک بگذارید</p>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {[
            { id: 'recent' as const, label: 'جدیدترین', icon: Filter },
            { id: 'popular' as const, label: 'محبوب‌ترین', icon: TrendingUp },
            { id: 'trending' as const, label: 'ترند', icon: TrendingUp },
          ].map((option) => {
            const Icon = option.icon;
            return (
              <button
                key={option.id}
                onClick={() => setFilter(option.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl whitespace-nowrap transition-all ${
                  filter === option.id
                    ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                <Icon className="w-4 h-4" />
                {option.label}
              </button>
            );
          })}
        </div>
      </motion.div>

      {filteredMemories.map((memory, index) => (
        <motion.div
          key={memory.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
        >
          <Card 
            className="p-6 hover:shadow-2xl transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm hover:scale-[1.01] cursor-pointer"
            onClick={() => {
              setSelectedMemory(memory);
              setCurrentView('detail');
            }}
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <Avatar className="ring-2 ring-rose-200">
                  <AvatarImage src={memory.userAvatar} />
                  <AvatarFallback className="bg-gradient-to-br from-rose-400 to-pink-400 text-white">
                    {memory.userName[0]}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-bold text-gray-900">{memory.userName}</p>
                  <p className="text-xs text-gray-500">
                    {formatPersianTime(memory.timestamp)}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {memory.isTrending && (
                  <Badge className="bg-gradient-to-r from-orange-500 to-red-500 text-white border-0 gap-1">
                    <TrendingUp className="w-3 h-3" />
                    ترند
                  </Badge>
                )}
                <Badge 
                  variant={memory.isPrivate ? 'secondary' : 'outline'} 
                  className={`gap-1 ${memory.isPrivate ? 'bg-rose-100 text-rose-700 border-rose-200' : 'bg-green-100 text-green-700 border-green-200'}`}
                >
                  {memory.isPrivate ? (
                    <>
                      <Lock className="w-3 h-3" />
                      خصوصی
                    </>
                  ) : (
                    <>
                      <Globe className="w-3 h-3" />
                      عمومی
                    </>
                  )}
                </Badge>
              </div>
            </div>

            {/* Content */}
            <div className="mb-4">
              <p className="text-gray-800 mb-3 leading-relaxed text-base">{memory.content}</p>
              
              {memory.type === 'voice' && (
                <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-rose-50 to-pink-50 rounded-xl border border-rose-100">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-400 to-pink-400 flex items-center justify-center">
                    <Volume2 className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1 h-10 bg-white rounded-full flex items-center px-4 shadow-inner">
                    <div className="flex gap-1 items-center h-full">
                      {[...Array(20)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="w-1 bg-gradient-to-t from-rose-500 to-pink-500 rounded-full"
                          style={{ height: `${Math.random() * 100}%` }}
                          animate={{ height: [`${Math.random() * 100}%`, `${Math.random() * 100}%`] }}
                          transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.05 }}
                        />
                      ))}
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-rose-600">0:45</span>
                </div>
              )}

              {memory.type === 'media' && memory.mediaUrl && (
                <div className="relative overflow-hidden rounded-xl">
                  <img
                    src={memory.mediaUrl}
                    alt="خاطره"
                    className="w-full h-64 object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </div>
              )}

              {memory.location && (
                <div className="flex items-center gap-2 mt-3 text-sm text-gray-600 bg-gray-50 px-3 py-2 rounded-lg w-fit">
                  <MapPin className="w-4 h-4 text-rose-500" />
                  <span>{memory.location.name}</span>
                </div>
              )}
            </div>

            {/* Reactions */}
            <div className="flex items-center gap-2 pt-4 border-t border-gray-100">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleReaction(memory.id, 'heart')}
                className={`gap-2 ${reactedMemories.has(memory.id) ? 'text-rose-600 bg-rose-50' : 'text-gray-600 hover:text-rose-600 hover:bg-rose-50'}`}
              >
                <Heart className={`w-5 h-5 ${reactedMemories.has(memory.id) ? 'fill-rose-600' : ''}`} />
                <span className="persian-number font-semibold">{memory.reactions.heart}</span>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleReaction(memory.id, 'wow')}
                className="gap-2 text-gray-600 hover:text-yellow-600 hover:bg-yellow-50"
              >
                <Sparkles className="w-5 h-5" />
                <span className="persian-number font-semibold">{memory.reactions.wow}</span>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleReaction(memory.id, 'fire')}
                className="gap-2 text-gray-600 hover:text-orange-600 hover:bg-orange-50"
              >
                <Flame className="w-5 h-5" />
                <span className="persian-number font-semibold">{memory.reactions.fire}</span>
              </Button>
            </div>
          </Card>
        </motion.div>
      ))}

      {/* Load More */}
      <div className="flex justify-center pt-4">
        <Button
          onClick={handleLoadMore}
          disabled={isLoading}
          variant="outline"
          className="rounded-xl"
        >
          {isLoading ? 'در حال بارگذاری...' : 'بارگذاری بیشتر'}
        </Button>
      </div>
    </div>
  );
}
