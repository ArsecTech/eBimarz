import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useApp } from '@/contexts/AppContext';
import { Award, Flame, Edit, Settings } from 'lucide-react';
import { motion } from 'framer-motion';

const badges = [
  { id: '1', name: 'کاربر اولیه', icon: '🌟', earned: true },
  { id: '2', name: 'سازنده خاطرات', icon: '📸', earned: true },
  { id: '3', name: 'کاشف', icon: '🗺️', earned: true },
  { id: '4', name: 'اجتماعی', icon: '🦋', earned: false },
  { id: '5', name: 'ترندساز', icon: '✨', earned: false },
  { id: '6', name: 'راهنمای محلی', icon: '🎯', earned: false },
];

export default function ProfileView() {
  const { user } = useApp();

  if (!user) {
    return (
      <div className="flex items-center justify-center h-full">
        <Card className="p-8 text-center border-0 bg-white/80 backdrop-blur-sm shadow-xl">
          <p className="text-gray-700 mb-4 text-lg">لطفاً وارد شوید تا پروفایل خود را ببینید</p>
          <Button className="bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 hover:from-rose-600 hover:via-pink-600 hover:to-purple-600 text-white shadow-lg">
            ورود
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-20 md:pb-4">
      {/* Profile Header */}
      <Card className="p-6 bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50 border-0 shadow-xl">
        <div className="flex items-start gap-6">
          <Avatar className="w-28 h-28 border-4 border-white shadow-2xl ring-4 ring-rose-200">
            <AvatarImage src={user.avatar} />
            <AvatarFallback className="bg-gradient-to-br from-rose-400 to-pink-400 text-white text-2xl">
              {user.name[0]}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h2 className="text-3xl font-extrabold text-gray-900 mb-2">{user.name}</h2>
                <Badge className="bg-gradient-to-r from-rose-500 to-pink-500 text-white border-0 shadow-lg">
                  {user.role === 'vendor' ? 'صاحب کسب‌وکار' : 'عضو'}
                </Badge>
              </div>
              <Button size="icon" variant="outline" className="hover:bg-rose-50 hover:border-rose-300">
                <Edit className="w-4 h-4" />
              </Button>
            </div>
            <div className="flex items-center gap-4 sm:gap-6 mt-6">
              <div className="text-center flex-1">
                <p className="text-2xl sm:text-3xl font-bold persian-number bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">42</p>
                <p className="text-xs sm:text-sm text-gray-600 mt-1">خاطرات</p>
              </div>
              <div className="text-center flex-1">
                <p className="text-2xl sm:text-3xl font-bold persian-number bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">1.2K</p>
                <p className="text-xs sm:text-sm text-gray-600 mt-1">دنبال‌کننده</p>
              </div>
              <div className="text-center flex-1">
                <p className="text-2xl sm:text-3xl font-bold persian-number bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">856</p>
                <p className="text-xs sm:text-sm text-gray-600 mt-1">دنبال‌شونده</p>
              </div>
              <div className="text-center flex-1">
                <p className="text-2xl sm:text-3xl font-bold persian-number bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">15</p>
                <p className="text-xs sm:text-sm text-gray-600 mt-1">مکان‌ها</p>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Profile Completion */}
      <Card className="p-6 border-0 shadow-lg bg-white/80 backdrop-blur-sm">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-bold text-lg">تکمیل پروفایل</h3>
          <span className="text-sm font-semibold text-gray-700 persian-number">{user.profileCompletion}%</span>
        </div>
        <Progress value={user.profileCompletion} className="mb-3 h-3" />
        <p className="text-sm text-gray-600 leading-relaxed">
          پروفایل خود را تکمیل کنید تا ویژگی‌های بیشتر و پیشنهادات بهتری دریافت کنید!
        </p>
      </Card>

      {/* Streak */}
      <Card className="p-6 bg-gradient-to-br from-orange-50 via-red-50 to-rose-50 border-0 shadow-xl">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center shadow-2xl">
            <Flame className="w-10 h-10 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-3xl font-extrabold text-gray-900 mb-1">
              <span className="persian-number">{user.streak}</span> روز متوالی! 🔥
            </h3>
            <p className="text-gray-700">به پست گذاشتن ادامه دهید تا این رکورد حفظ شود</p>
          </div>
        </div>
      </Card>

      {/* Badges */}
      <Card className="p-6 border-0 shadow-lg bg-white/80 backdrop-blur-sm">
        <div className="flex items-center gap-2 mb-6">
          <Award className="w-6 h-6 text-rose-600" />
          <h3 className="font-bold text-xl text-gray-900">نشان‌ها</h3>
        </div>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
          {badges.map((badge, index) => (
            <motion.div
              key={badge.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className={`text-center cursor-pointer transition-all ${!badge.earned ? 'opacity-40' : 'hover:scale-110'}`}
            >
              <div className={`w-20 h-20 mx-auto rounded-full flex items-center justify-center text-4xl mb-3 transition-all ${
                badge.earned 
                  ? 'bg-gradient-to-br from-rose-100 to-pink-100 shadow-xl ring-2 ring-rose-200' 
                  : 'bg-gray-100'
              }`}>
                {badge.icon}
              </div>
              <p className="text-xs font-semibold text-gray-700">{badge.name}</p>
            </motion.div>
          ))}
        </div>
      </Card>

      {/* Settings */}
      <Card className="p-6 border-0 shadow-lg bg-white/80 backdrop-blur-sm">
        <Button variant="outline" className="w-full justify-start gap-3 h-12 hover:bg-rose-50 hover:border-rose-300">
          <Settings className="w-5 h-5" />
          <span className="font-semibold">تنظیمات حساب کاربری</span>
        </Button>
      </Card>
    </div>
  );
}
