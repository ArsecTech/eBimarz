import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { useApp } from '@/contexts/AppContext';
import { useToast } from '@/components/ui/use-toast';
import { X, Upload, Check, Star } from 'lucide-react';

const plans = [
  {
    id: 'free',
    name: 'رایگان',
    price: 0,
    features: ['5 خاطره در ماه', 'پروفایل پایه', 'پشتیبانی ایمیل'],
    popular: false,
  },
  {
    id: 'premium',
    name: 'پریمیوم',
    price: 99000,
    features: ['خاطرات نامحدود', 'پروفایل پیشرفته', 'پشتیبانی 24/7', 'آمار پیشرفته', 'اولویت در نتایج جستجو'],
    popular: true,
  },
];

export default function VendorRegistration() {
  const { setCurrentView } = useApp();
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    address: '',
    phone: '',
    email: '',
  });
  const [images, setImages] = useState<string[]>([]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      Array.from(files).forEach(file => {
        const reader = new FileReader();
        reader.onloadend = () => {
          setImages(prev => [...prev, reader.result as string]);
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const handleSubmit = () => {
    if (!selectedPlan) {
      toast({
        title: 'خطا',
        description: 'لطفاً یک پلن انتخاب کنید',
        variant: 'destructive',
      });
      return;
    }

    toast({
      title: 'موفق!',
      description: 'ثبت‌نام شما با موفقیت انجام شد',
    });

    setCurrentView('home');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50 p-4 md:p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
            ثبت کسب‌وکار
          </h1>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCurrentView('home')}
            className="rounded-full"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-between mb-8">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center flex-1">
              <div className={`flex items-center justify-center w-10 h-10 rounded-full ${
                step >= s ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white' : 'bg-gray-200 text-gray-500'
              }`}>
                {step > s ? <Check className="w-5 h-5" /> : s}
              </div>
              {s < 3 && (
                <div className={`flex-1 h-1 mx-2 ${
                  step > s ? 'bg-gradient-to-r from-rose-500 to-pink-500' : 'bg-gray-200'
                }`} />
              )}
            </div>
          ))}
        </div>

        {/* Step 1: Business Info */}
        {step === 1 && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Card className="p-6 bg-white/80 backdrop-blur-sm border-0 shadow-xl rounded-3xl">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">اطلاعات کسب‌وکار</h2>
              
              <div className="space-y-4">
                <div>
                  <Label className="text-gray-700 font-semibold">نام کسب‌وکار</Label>
                  <Input
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="مثال: کافه دنج"
                    className="mt-2 h-12 rounded-xl"
                  />
                </div>

                <div>
                  <Label className="text-gray-700 font-semibold">دسته‌بندی</Label>
                  <Input
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    placeholder="مثال: کافه، رستوران، فروشگاه"
                    className="mt-2 h-12 rounded-xl"
                  />
                </div>

                <div>
                  <Label className="text-gray-700 font-semibold">توضیحات</Label>
                  <Textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="درباره کسب‌وکار خود بنویسید..."
                    className="mt-2 min-h-[120px] rounded-xl"
                  />
                </div>

                <div>
                  <Label className="text-gray-700 font-semibold">آدرس</Label>
                  <Input
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="آدرس کامل"
                    className="mt-2 h-12 rounded-xl"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-gray-700 font-semibold">تلفن</Label>
                    <Input
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="09123456789"
                      className="mt-2 h-12 rounded-xl"
                    />
                  </div>
                  <div>
                    <Label className="text-gray-700 font-semibold">ایمیل</Label>
                    <Input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="email@example.com"
                      className="mt-2 h-12 rounded-xl"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-gray-700 font-semibold mb-2 block">عکس‌ها</Label>
                  <div className="grid grid-cols-3 gap-4 mb-4">
                    {images.map((img, i) => (
                      <div key={i} className="relative aspect-square rounded-xl overflow-hidden">
                        <img src={img} alt={`Image ${i + 1}`} className="w-full h-full object-cover" />
                        <button
                          onClick={() => setImages(images.filter((_, idx) => idx !== i))}
                          className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                    {images.length < 6 && (
                      <label className="aspect-square border-2 border-dashed border-gray-300 rounded-xl flex items-center justify-center cursor-pointer hover:border-rose-400 transition-colors">
                        <Upload className="w-8 h-8 text-gray-400" />
                        <input
                          type="file"
                          multiple
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                      </label>
                    )}
                  </div>
                </div>

                <Button
                  onClick={() => setStep(2)}
                  className="w-full h-12 bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white rounded-xl"
                >
                  ادامه
                </Button>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Step 2: Plan Selection */}
        {step === 2 && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Card className="p-6 bg-white/80 backdrop-blur-sm border-0 shadow-xl rounded-3xl">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">انتخاب پلن</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {plans.map((plan) => (
                  <motion.div
                    key={plan.id}
                    whileHover={{ scale: 1.05 }}
                    onClick={() => setSelectedPlan(plan.id)}
                    className={`relative p-6 rounded-3xl border-2 cursor-pointer transition-all ${
                      selectedPlan === plan.id
                        ? 'border-rose-500 bg-gradient-to-br from-rose-50 to-pink-50 shadow-xl'
                        : 'border-gray-200 hover:border-rose-300'
                    } ${plan.popular ? 'ring-2 ring-rose-200' : ''}`}
                  >
                    {plan.popular && (
                      <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-rose-500 to-pink-500 text-white">
                        محبوب
                      </Badge>
                    )}
                    
                    <div className="text-center mb-6">
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                      <div className="flex items-baseline justify-center gap-1">
                        <span className="text-4xl font-extrabold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
                          {plan.price.toLocaleString()}
                        </span>
                        {plan.price > 0 && (
                          <span className="text-gray-600">تومان</span>
                        )}
                        {plan.price > 0 && <span className="text-gray-500 text-sm">/ماه</span>}
                      </div>
                    </div>

                    <ul className="space-y-3 mb-6">
                      {plan.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2 text-gray-700">
                          <Check className="w-5 h-5 text-rose-500 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <Button
                      className={`w-full rounded-xl ${
                        selectedPlan === plan.id
                          ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {selectedPlan === plan.id ? 'انتخاب شده' : 'انتخاب'}
                    </Button>
                  </motion.div>
                ))}
              </div>

              <div className="flex gap-4 mt-6">
                <Button
                  variant="outline"
                  onClick={() => setStep(1)}
                  className="flex-1 rounded-xl"
                >
                  بازگشت
                </Button>
                <Button
                  onClick={() => {
                    if (selectedPlan) {
                      setStep(3);
                    } else {
                      toast({
                        title: 'خطا',
                        description: 'لطفاً یک پلن انتخاب کنید',
                        variant: 'destructive',
                      });
                    }
                  }}
                  className="flex-1 bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white rounded-xl"
                >
                  ادامه
                </Button>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Step 3: Review */}
        {step === 3 && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Card className="p-6 bg-white/80 backdrop-blur-sm border-0 shadow-xl rounded-3xl">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">بررسی نهایی</h2>
              
              <div className="space-y-4 mb-6">
                <div>
                  <Label className="text-gray-500 text-sm">نام کسب‌وکار</Label>
                  <p className="text-gray-900 font-semibold">{formData.name}</p>
                </div>
                <div>
                  <Label className="text-gray-500 text-sm">دسته‌بندی</Label>
                  <p className="text-gray-900 font-semibold">{formData.category}</p>
                </div>
                <div>
                  <Label className="text-gray-500 text-sm">پلن انتخاب شده</Label>
                  <p className="text-gray-900 font-semibold">
                    {plans.find(p => p.id === selectedPlan)?.name}
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Button
                  variant="outline"
                  onClick={() => setStep(2)}
                  className="flex-1 rounded-xl"
                >
                  بازگشت
                </Button>
                <Button
                  onClick={handleSubmit}
                  className="flex-1 bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white rounded-xl"
                >
                  ثبت نهایی
                </Button>
              </div>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}

