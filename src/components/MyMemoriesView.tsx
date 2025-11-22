import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, Edit, Trash2, Lock, Globe } from 'lucide-react';
import { motion } from 'framer-motion';
import { useApp } from '@/contexts/AppContext';

const myMemories = [
  {
    id: '1',
    content: 'غروب خورشید امروز در ساحل فوق‌العاده بود! رنگ‌ها واقعاً نفس‌گیر بودند.',
    type: 'text',
    isPrivate: false,
    timestamp: new Date('2024-01-15'),
    reactions: { heart: 24, wow: 8, fire: 12 },
  },
  {
    id: '2',
    content: 'تازه این گنجینه پنهان کافه در مرکز شهر رو کشف کردم.',
    type: 'media',
    mediaUrl: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400&q=80',
    isPrivate: false,
    timestamp: new Date('2024-01-14'),
    reactions: { heart: 45, wow: 12, fire: 8 },
  },
  {
    id: '3',
    content: 'یادداشت شخصی درباره روزم',
    type: 'voice',
    isPrivate: true,
    timestamp: new Date('2024-01-13'),
    reactions: { heart: 0, wow: 0, fire: 0 },
  },
];

export default function MyMemoriesView() {
  const [memories] = useState(myMemories);
  const { user } = useApp();

  if (!user) {
    return (
      <div className="flex items-center justify-center h-full">
        <Card className="p-8 text-center border-0 bg-white/80 backdrop-blur-sm shadow-xl">
          <p className="text-gray-700 mb-4 text-lg">لطفاً وارد شوید تا خاطرات خود را ببینید</p>
          <Button className="bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 hover:from-rose-600 hover:via-pink-600 hover:to-purple-600 text-white shadow-lg">
            ورود
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-20 md:pb-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-extrabold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
            خاطرات من
          </h2>
          <p className="text-gray-600 mt-1">شما <span className="persian-number font-semibold">{memories.length}</span> خاطره دارید</p>
        </div>
        <Button className="bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 hover:from-rose-600 hover:via-pink-600 hover:to-purple-600 text-white shadow-xl">
          <Plus className="w-5 h-5 ml-2" />
          ایجاد خاطره
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="p-5 text-center border-0 bg-gradient-to-br from-white to-rose-50/50 shadow-lg hover:shadow-xl transition-all">
          <p className="text-3xl font-extrabold persian-number bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">{memories.length}</p>
          <p className="text-sm text-gray-600 mt-1 font-semibold">کل</p>
        </Card>
        <Card className="p-5 text-center border-0 bg-gradient-to-br from-white to-green-50/50 shadow-lg hover:shadow-xl transition-all">
          <p className="text-3xl font-extrabold persian-number bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
            {memories.filter(m => !m.isPrivate).length}
          </p>
          <p className="text-sm text-gray-600 mt-1 font-semibold">عمومی</p>
        </Card>
        <Card className="p-5 text-center border-0 bg-gradient-to-br from-white to-blue-50/50 shadow-lg hover:shadow-xl transition-all">
          <p className="text-3xl font-extrabold persian-number bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
            {memories.filter(m => m.isPrivate).length}
          </p>
          <p className="text-sm text-gray-600 mt-1 font-semibold">خصوصی</p>
        </Card>
      </div>

      {/* Memories List */}
      <div className="space-y-4">
        {memories.map((memory, index) => (
          <motion.div
            key={memory.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Card className="p-6 hover:shadow-2xl transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm hover:scale-[1.01]">
              <div className="flex items-start justify-between mb-4">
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
                <div className="flex gap-2">
                  <Button size="icon" variant="ghost" className="hover:bg-rose-50 hover:text-rose-600">
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button size="icon" variant="ghost" className="text-red-500 hover:text-red-600 hover:bg-red-50">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <p className="text-gray-800 mb-3 leading-relaxed text-base">{memory.content}</p>

              {memory.type === 'media' && memory.mediaUrl && (
                <div className="relative overflow-hidden rounded-xl mb-3">
                  <img
                    src={memory.mediaUrl}
                    alt="خاطره"
                    className="w-full h-48 object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )}

              <div className="flex items-center justify-between text-sm text-gray-600 pt-4 border-t border-gray-100">
                <span className="persian-number">{memory.timestamp.toLocaleDateString('fa-IR')}</span>
                <div className="flex gap-4">
                  <span className="persian-number">❤️ {memory.reactions.heart}</span>
                  <span className="persian-number">✨ {memory.reactions.wow}</span>
                  <span className="persian-number">🔥 {memory.reactions.fire}</span>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
