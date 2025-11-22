import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useApp } from '@/contexts/AppContext';
import { useToast } from '@/components/ui/use-toast';
import { Mail, Lock, ArrowRight, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Login() {
  const { setIsAuthenticated, setUser, setShowLanding } = useApp();
  const { toast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    setIsLoading(false);
    setIsAuthenticated(true);
    setUser({
      id: '1',
      name: 'کاربر تست',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user',
      role: 'user',
      badges: [],
      streak: 0,
      profileCompletion: 70,
    });
    setShowLanding(false);

    toast({
      title: 'خوش آمدید!',
      description: 'با موفقیت وارد شدید',
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <Card className="p-6 sm:p-8 bg-white/80 backdrop-blur-sm border-0 shadow-2xl rounded-3xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-extrabold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent mb-2">
              ورود به eBimarz
            </h1>
            <p className="text-gray-600">خوش آمدید! لطفاً وارد حساب کاربری خود شوید</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-gray-700 font-semibold">
                ایمیل
              </Label>
              <div className="relative">
                <Mail className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="example@email.com"
                  className="pr-10 h-12 rounded-xl border-2 border-gray-200 focus:border-rose-400"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-gray-700 font-semibold">
                رمز عبور
              </Label>
              <div className="relative">
                <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="pr-10 h-12 rounded-xl border-2 border-gray-200 focus:border-rose-400"
                  required
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm text-gray-600">
                <input type="checkbox" className="rounded" />
                مرا به خاطر بسپار
              </label>
              <a href="#" className="text-sm text-rose-600 hover:text-rose-700 font-semibold">
                رمز عبور را فراموش کرده‌اید؟
              </a>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full h-12 bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 hover:from-rose-600 hover:via-pink-600 hover:to-purple-600 text-white rounded-xl shadow-lg"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 ml-2 animate-spin" />
                  در حال ورود...
                </>
              ) : (
                <>
                  ورود
                  <ArrowRight className="w-4 h-4 mr-2" />
                </>
              )}
            </Button>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">یا</span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <Button variant="outline" className="rounded-xl">
                <span className="text-lg">G</span>
                Google
              </Button>
              <Button variant="outline" className="rounded-xl">
                <span className="text-lg">f</span>
                Facebook
              </Button>
            </div>
          </div>

          <p className="mt-6 text-center text-sm text-gray-600">
            حساب کاربری ندارید؟{' '}
            <button
              onClick={() => {/* Navigate to signup */}}
              className="text-rose-600 hover:text-rose-700 font-semibold"
            >
              ثبت نام کنید
            </button>
          </p>
        </Card>
      </motion.div>
    </div>
  );
}

