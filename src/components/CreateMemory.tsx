import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { useApp } from '@/contexts/AppContext';
import { X, Image, Mic, MapPin, Send, Loader2 } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

export default function CreateMemory() {
  const { setCurrentView, addMemory, user } = useApp();
  const { toast } = useToast();
  const [content, setContent] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [memoryType, setMemoryType] = useState<'text' | 'media' | 'voice'>('text');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setMemoryType('media');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleVoiceRecord = () => {
    setIsRecording(true);
    // Simulate voice recording
    setTimeout(() => {
      setIsRecording(false);
      setContent('این یک پیام صوتی تبدیل شده به متن است...');
      setMemoryType('voice');
      toast({
        title: 'صوت تبدیل شد',
        description: 'پیام صوتی شما به متن تبدیل شد',
      });
    }, 2000);
  };

  const handlePublish = async () => {
    if (!content.trim() && !selectedImage) {
      toast({
        title: 'خطا',
        description: 'لطفاً محتوایی برای خاطره خود وارد کنید',
        variant: 'destructive',
      });
      return;
    }

    setIsPublishing(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    const newMemory = {
      id: Date.now().toString(),
      userId: user?.id || '1',
      userName: user?.name || 'کاربر',
      userAvatar: user?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=user',
      content: content || 'خاطره با تصویر',
      type: memoryType,
      mediaUrl: selectedImage || undefined,
      reactions: { heart: 0, wow: 0, fire: 0 },
      isPrivate: false,
      timestamp: new Date(),
    };

    addMemory(newMemory);
    setIsPublishing(false);
    
    toast({
      title: 'موفق!',
      description: 'خاطره شما با موفقیت منتشر شد',
    });

    // Reset form
    setContent('');
    setSelectedImage(null);
    setMemoryType('text');
    setCurrentView('home');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50 p-4 md:p-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
            ایجاد خاطره جدید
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

        <Card className="p-4 sm:p-6 bg-white/80 backdrop-blur-sm border-0 shadow-xl rounded-3xl">
          {/* Type Selector */}
          <div className="flex gap-2 mb-6">
            {[
              { type: 'text' as const, label: 'متن', icon: '📝' },
              { type: 'media' as const, label: 'عکس', icon: '📷' },
              { type: 'voice' as const, label: 'صدا', icon: '🎤' },
            ].map((option) => (
              <button
                key={option.type}
                onClick={() => {
                  setMemoryType(option.type);
                  if (option.type === 'media') {
                    fileInputRef.current?.click();
                  }
                }}
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl transition-all ${
                  memoryType === option.type
                    ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <span className="text-xl">{option.icon}</span>
                <span className="font-semibold">{option.label}</span>
              </button>
            ))}
          </div>

          {/* Content Input */}
          <div className="space-y-4">
            <Textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="خاطره خود را بنویسید..."
              className="min-h-[200px] text-lg border-2 border-gray-200 focus:border-rose-400 rounded-2xl resize-none"
            />

            {/* Image Preview */}
            <AnimatePresence>
              {selectedImage && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="relative rounded-2xl overflow-hidden"
                >
                  <img
                    src={selectedImage}
                    alt="Selected"
                    className="w-full h-64 object-cover"
                  />
                  <button
                    onClick={() => {
                      setSelectedImage(null);
                      setMemoryType('text');
                    }}
                    className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm rounded-full p-2 hover:bg-white transition-all"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Voice Recording */}
            {memoryType === 'voice' && (
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-200">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      isRecording ? 'bg-red-500 animate-pulse' : 'bg-purple-500'
                    }`}>
                      <Mic className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">
                        {isRecording ? 'در حال ضبط...' : 'ضبط صدا'}
                      </p>
                      <p className="text-sm text-gray-600">
                        {isRecording ? '0:00' : 'برای شروع ضبط کلیک کنید'}
                      </p>
                    </div>
                  </div>
                  <Button
                    onClick={handleVoiceRecord}
                    disabled={isRecording}
                    className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                  >
                    {isRecording ? 'توقف' : 'شروع ضبط'}
                  </Button>
                </div>
                {isRecording && (
                  <div className="flex gap-1 items-center h-12 bg-white rounded-full px-4">
                    {[...Array(20)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="w-1 bg-purple-500 rounded-full"
                        animate={{
                          height: [`${Math.random() * 100}%`, `${Math.random() * 100}%`],
                        }}
                        transition={{
                          duration: 0.3,
                          repeat: Infinity,
                          delay: i * 0.05,
                        }}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Location Picker */}
            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl">
              <MapPin className="w-5 h-5 text-rose-500" />
              <Input
                placeholder="مکان (اختیاری)"
                className="border-0 bg-transparent focus-visible:ring-0"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4">
              <Button
                variant="outline"
                onClick={() => fileInputRef.current?.click()}
                className="flex-1"
              >
                <Image className="w-4 h-4 ml-2" />
                افزودن عکس
              </Button>
              <Button
                onClick={handlePublish}
                disabled={isPublishing}
                className="flex-1 bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 hover:from-rose-600 hover:via-pink-600 hover:to-purple-600 text-white"
              >
                {isPublishing ? (
                  <>
                    <Loader2 className="w-4 h-4 ml-2 animate-spin" />
                    در حال انتشار...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 ml-2" />
                    انتشار
                  </>
                )}
              </Button>
            </div>
          </div>
        </Card>

        {/* Hidden File Input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleImageSelect}
          className="hidden"
        />
      </div>
    </div>
  );
}

