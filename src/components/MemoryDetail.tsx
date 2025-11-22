import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { useApp } from '@/contexts/AppContext';
import { X, Heart, Sparkles, Flame, Send, MapPin, Lock, Globe, UserPlus } from 'lucide-react';
import { formatPersianTime } from './MemoryFeed';

export default function MemoryDetail() {
  const { selectedMemory, setCurrentView, updateMemory, user } = useApp();
  const [comment, setComment] = useState('');
  const [reacted, setReacted] = useState(false);

  if (!selectedMemory) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">خاطره‌ای انتخاب نشده است</p>
      </div>
    );
  }

  const handleReaction = (type: 'heart' | 'wow' | 'fire') => {
    if (!reacted) {
      updateMemory(selectedMemory.id, {
        reactions: {
          ...selectedMemory.reactions,
          [type]: selectedMemory.reactions[type] + 1,
        },
      });
      setReacted(true);
    }
  };

  const handleComment = () => {
    if (!comment.trim()) return;

    const newComment = {
      id: Date.now().toString(),
      userId: user?.id || '1',
      userName: user?.name || 'کاربر',
      userAvatar: user?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=user',
      content: comment,
      timestamp: new Date(),
    };

    updateMemory(selectedMemory.id, {
      comments: [...(selectedMemory.comments || []), newComment],
    });

    setComment('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-lg border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCurrentView('home')}
            className="rounded-full"
          >
            <X className="w-5 h-5" />
          </Button>
          <h1 className="text-lg font-bold">جزئیات خاطره</h1>
          <div className="w-10" />
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-4 space-y-6 pb-20">
        {/* Memory Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="p-6 bg-white/80 backdrop-blur-sm border-0 shadow-xl rounded-3xl">
            {/* User Info */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Avatar className="ring-2 ring-rose-200">
                  <AvatarImage src={selectedMemory.userAvatar} />
                  <AvatarFallback className="bg-gradient-to-br from-rose-400 to-pink-400 text-white">
                    {selectedMemory.userName[0]}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-bold text-gray-900">{selectedMemory.userName}</p>
                  <p className="text-xs text-gray-500">{formatPersianTime(selectedMemory.timestamp)}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="gap-2">
                  <UserPlus className="w-4 h-4" />
                  دنبال کردن
                </Button>
                <Badge
                  variant={selectedMemory.isPrivate ? 'secondary' : 'outline'}
                  className={selectedMemory.isPrivate ? 'bg-rose-100 text-rose-700' : 'bg-green-100 text-green-700'}
                >
                  {selectedMemory.isPrivate ? (
                    <>
                      <Lock className="w-3 h-3 ml-1" />
                      خصوصی
                    </>
                  ) : (
                    <>
                      <Globe className="w-3 h-3 ml-1" />
                      عمومی
                    </>
                  )}
                </Badge>
              </div>
            </div>

            {/* Content */}
            <div className="mb-4">
              <p className="text-gray-800 mb-3 leading-relaxed text-base">{selectedMemory.content}</p>

              {selectedMemory.type === 'media' && selectedMemory.mediaUrl && (
                <div className="relative overflow-hidden rounded-2xl mb-3">
                  <img
                    src={selectedMemory.mediaUrl}
                    alt="خاطره"
                    className="w-full h-96 object-cover"
                  />
                </div>
              )}

              {selectedMemory.location && (
                <div className="flex items-center gap-2 mt-3 text-sm text-gray-600 bg-gray-50 px-3 py-2 rounded-lg w-fit">
                  <MapPin className="w-4 h-4 text-rose-500" />
                  <span>{selectedMemory.location.name}</span>
                </div>
              )}
            </div>

            {/* Reactions */}
            <div className="flex items-center gap-2 pt-4 border-t border-gray-100">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleReaction('heart')}
                className={`gap-2 ${reacted ? 'text-rose-600 bg-rose-50' : 'text-gray-600 hover:text-rose-600 hover:bg-rose-50'}`}
              >
                <motion.div
                  animate={reacted ? { scale: [1, 1.3, 1] } : {}}
                  transition={{ duration: 0.3 }}
                >
                  <Heart className={`w-5 h-5 ${reacted ? 'fill-rose-600' : ''}`} />
                </motion.div>
                <span className="persian-number font-semibold">{selectedMemory.reactions.heart}</span>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleReaction('wow')}
                className="gap-2 text-gray-600 hover:text-yellow-600 hover:bg-yellow-50"
              >
                <Sparkles className="w-5 h-5" />
                <span className="persian-number font-semibold">{selectedMemory.reactions.wow}</span>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleReaction('fire')}
                className="gap-2 text-gray-600 hover:text-orange-600 hover:bg-orange-50"
              >
                <Flame className="w-5 h-5" />
                <span className="persian-number font-semibold">{selectedMemory.reactions.fire}</span>
              </Button>
            </div>
          </Card>
        </motion.div>

        {/* Comments Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="p-6 bg-white/80 backdrop-blur-sm border-0 shadow-xl rounded-3xl">
            <h2 className="text-xl font-bold mb-4 text-gray-900">
              نظرات ({selectedMemory.comments?.length || 0})
            </h2>

            {/* Comments List */}
            <div className="space-y-4 mb-6">
              <AnimatePresence>
                {selectedMemory.comments?.map((comment) => (
                  <motion.div
                    key={comment.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="flex gap-3"
                  >
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={comment.userAvatar} />
                      <AvatarFallback>{comment.userName[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="bg-gray-50 rounded-2xl p-3">
                        <p className="font-semibold text-sm text-gray-900 mb-1">{comment.userName}</p>
                        <p className="text-sm text-gray-700">{comment.content}</p>
                      </div>
                      <p className="text-xs text-gray-500 mt-1 mr-3">
                        {formatPersianTime(comment.timestamp)}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Comment Input */}
            <div className="flex gap-2">
              <Textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="نظر خود را بنویسید..."
                className="flex-1 min-h-[60px] border-2 border-gray-200 focus:border-rose-400 rounded-2xl resize-none"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleComment();
                  }
                }}
              />
              <Button
                onClick={handleComment}
                disabled={!comment.trim()}
                className="bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white rounded-2xl px-4"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </Card>
        </motion.div>

        {/* Related Memories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-xl font-bold mb-4 text-gray-900">خاطرات مرتبط</h2>
          <div className="grid grid-cols-2 gap-4">
            {[1, 2].map((i) => (
              <Card key={i} className="p-4 bg-white/80 backdrop-blur-sm border-0 shadow-lg rounded-2xl">
                <div className="aspect-square bg-gradient-to-br from-rose-100 to-pink-100 rounded-xl mb-2" />
                <p className="text-sm font-semibold text-gray-900 line-clamp-2">
                  خاطره مرتبط {i}
                </p>
              </Card>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

