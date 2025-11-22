import { useState, useEffect } from 'react';
import Mascot from './Mascot';
import { useApp } from '@/contexts/AppContext';

export default function FloatingMascot() {
  const { currentView } = useApp();
  const [expression, setExpression] = useState<'happy' | 'curious' | 'excited' | 'thinking'>('happy');
  const [message, setMessage] = useState<string>('');

  // تغییر expression بر اساس view فعلی
  useEffect(() => {
    const viewMessages: Record<string, { expression: typeof expression; message: string }> = {
      home: {
        expression: 'happy',
        message: 'خوش آمدید! خاطرات جدید دوستانتون رو ببینید 🌟',
      },
      search: {
        expression: 'curious',
        message: 'دنبال چی می‌گردید؟ من می‌تونم کمک کنم! 🔍',
      },
      map: {
        expression: 'excited',
        message: 'نقشه رو بررسی کنید! مکان‌های جالب زیادی هست 🗺️',
      },
      memories: {
        expression: 'happy',
        message: 'خاطرات خودتون رو مدیریت کنید 📝',
      },
      profile: {
        expression: 'happy',
        message: 'پروفایل خودتون رو کامل کنید! ✨',
      },
    };

    const config = viewMessages[currentView] || { expression: 'happy', message: '' };
    setExpression(config.expression);
    
    // نمایش پیام فقط در اولین بار
    if (config.message) {
      setMessage(config.message);
      setTimeout(() => setMessage(''), 5000);
    }
  }, [currentView]);

  return (
    <Mascot
      expression={expression}
      size="md"
      position="bottom-left"
      interactive={true}
      showIdleTips={true}
      message={message}
      onInteraction={() => {
        // واکنش به تعامل کاربر
        setExpression('excited');
        setTimeout(() => setExpression('happy'), 1000);
      }}
    />
  );
}

