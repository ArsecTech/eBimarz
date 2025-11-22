import { faker } from '@faker-js/faker';
import { Memory } from '@/contexts/AppContext';

export function generateMockMemories(count: number = 10): Memory[] {
  const memories: Memory[] = [];
  
  for (let i = 0; i < count; i++) {
    const type = faker.helpers.arrayElement(['text', 'voice', 'media'] as const);
    
    memories.push({
      id: faker.string.uuid(),
      userId: faker.string.uuid(),
      userName: faker.person.fullName(),
      userAvatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${faker.string.uuid()}`,
      content: faker.lorem.paragraph(),
      type,
      mediaUrl: type === 'media' ? `https://images.unsplash.com/photo-${faker.number.int({ min: 1500000000000, max: 1700000000000 })}?w=800&q=80` : undefined,
      voiceUrl: type === 'voice' ? '#' : undefined,
      location: faker.datatype.boolean() ? {
        lat: faker.location.latitude({ min: 35.5, max: 35.8 }),
        lng: faker.location.longitude({ min: 51.2, max: 51.5 }),
        name: faker.location.streetAddress(),
      } : undefined,
      reactions: {
        heart: faker.number.int({ min: 0, max: 100 }),
        wow: faker.number.int({ min: 0, max: 50 }),
        fire: faker.number.int({ min: 0, max: 30 }),
      },
      isPrivate: faker.datatype.boolean(),
      timestamp: faker.date.recent({ days: 30 }),
      isTrending: i < 3 && faker.datatype.boolean(),
      views: faker.number.int({ min: 10, max: 1000 }),
      comments: [],
    });
  }
  
  return memories.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
}

export interface MapLocation {
  id: string;
  name: string;
  category: 'restaurant' | 'park' | 'store' | 'cafe' | 'landmark';
  lat: number;
  lng: number;
  description: string;
  rating: number;
  imageUrl: string;
}

// مکان‌های معروف ایران
const iranianLocations = [
  { name: 'برج آزادی', category: 'landmark' as const, lat: 35.6997, lng: 51.3381, description: 'نماد شهر تهران و یکی از معروف‌ترین بناهای ایران', rating: 4.8 },
  { name: 'کافه نادری', category: 'cafe' as const, lat: 35.6892, lng: 51.3890, description: 'کافه تاریخی و معروف تهران با فضای دنج', rating: 4.6 },
  { name: 'رستوران شاندیز', category: 'restaurant' as const, lat: 35.6942, lng: 51.4200, description: 'رستوران سنتی با غذاهای خوشمزه ایرانی', rating: 4.7 },
  { name: 'پارک ملت', category: 'park' as const, lat: 35.7500, lng: 51.4100, description: 'پارک بزرگ و زیبا برای تفریح و پیاده‌روی', rating: 4.5 },
  { name: 'بازار بزرگ تهران', category: 'store' as const, lat: 35.6762, lng: 51.4160, description: 'بازار سنتی و تاریخی تهران', rating: 4.4 },
  { name: 'برج میلاد', category: 'landmark' as const, lat: 35.7448, lng: 51.3750, description: 'بلندترین برج ایران و نماد مدرن تهران', rating: 4.9 },
  { name: 'کافه کتاب', category: 'cafe' as const, lat: 35.7000, lng: 51.4000, description: 'کافه کتاب با فضای آرام و کتاب‌های متنوع', rating: 4.6 },
  { name: 'رستوران سنتی', category: 'restaurant' as const, lat: 35.6800, lng: 51.3800, description: 'غذاهای محلی و سنتی با طعم اصیل', rating: 4.5 },
  { name: 'پارک ساعی', category: 'park' as const, lat: 35.7200, lng: 51.3900, description: 'پارک زیبا با درختان سرسبز', rating: 4.3 },
  { name: 'فروشگاه مدرن', category: 'store' as const, lat: 35.7100, lng: 51.4100, description: 'فروشگاه مدرن با محصولات متنوع', rating: 4.2 },
];

export function generateMapLocations(count: number = 20): MapLocation[] {
  const locations: MapLocation[] = [];
  const categories = ['restaurant', 'park', 'store', 'cafe', 'landmark'] as const;
  
  // استفاده از مکان‌های واقعی ایران
  const usedLocations = [...iranianLocations];
  
  // اضافه کردن مکان‌های تصادفی بیشتر در محدوده ایران
  for (let i = usedLocations.length; i < count; i++) {
    const category = faker.helpers.arrayElement(categories);
    usedLocations.push({
      name: faker.company.name(),
      category,
      // محدوده جغرافیایی ایران (تهران و اطراف)
      lat: faker.number.float({ min: 35.5, max: 35.8 }),
      lng: faker.number.float({ min: 51.2, max: 51.5 }),
      description: faker.lorem.sentence(),
      rating: faker.number.float({ min: 3.5, max: 5, fractionDigits: 1 }),
    });
  }
  
  return usedLocations.map((loc, index) => ({
    id: faker.string.uuid(),
    name: loc.name,
    category: loc.category,
    lat: loc.lat,
    lng: loc.lng,
    description: loc.description,
    rating: loc.rating,
    imageUrl: `https://images.unsplash.com/photo-${faker.number.int({ min: 1500000000000, max: 1700000000000 })}?w=400&q=80`,
  }));
}
