import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapLocation, generateMapLocations } from '@/lib/mockData';
import { Filter, Star, MapPin, Share2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '@/contexts/AppContext';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icons in React-Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const categoryColors: Record<string, string> = {
  restaurant: 'bg-red-500',
  park: 'bg-green-500',
  store: 'bg-blue-500',
  cafe: 'bg-orange-500',
  landmark: 'bg-purple-500',
};

export default function MapView() {
  const { setCurrentView } = useApp();
  const [locations, setLocations] = useState<MapLocation[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<MapLocation | null>(null);

  useEffect(() => {
    setLocations(generateMapLocations(20));
  }, []);

  const filteredLocations = selectedCategory
    ? locations.filter(loc => loc.category === selectedCategory)
    : locations;

  const getCategoryLabel = (category: string) => {
    return categories.find(c => c.id === category)?.label || category;
  };

  const categories = [
    { id: 'restaurant', label: 'رستوران' },
    { id: 'park', label: 'پارک' },
    { id: 'store', label: 'فروشگاه' },
    { id: 'cafe', label: 'کافه' },
    { id: 'landmark', label: 'جاذبه' },
  ];

  return (
    <div className="relative w-full h-[calc(100vh-5rem)] sm:h-[calc(100vh-4rem)] md:h-[calc(100vh-2rem)]">
      {/* Filter Controls - Mobile First */}
      <div className="absolute top-2 right-2 left-2 sm:top-4 sm:right-4 sm:left-4 z-[1000]">
        <Card className="p-2 sm:p-3 bg-white/95 backdrop-blur-md flex gap-1.5 sm:gap-2 flex-wrap border-0 shadow-2xl rounded-xl">
          <Button
            size="sm"
            variant={selectedCategory === null ? 'default' : 'outline'}
            onClick={() => setSelectedCategory(null)}
            className={`text-xs sm:text-sm px-2 sm:px-3 py-1.5 sm:py-2 ${
              selectedCategory === null 
                ? 'bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 text-white shadow-lg' 
                : 'hover:bg-rose-50'
            }`}
          >
            <Filter className="w-3 h-3 sm:w-4 sm:h-4 ml-1 sm:ml-2" />
            <span className="hidden xs:inline">همه</span>
          </Button>
          {categories.map(category => (
            <Button
              key={category.id}
              size="sm"
              variant={selectedCategory === category.id ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(category.id)}
              className={`text-xs sm:text-sm px-2 sm:px-3 py-1.5 sm:py-2 ${
                selectedCategory === category.id 
                  ? 'bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 text-white shadow-lg' 
                  : 'hover:bg-rose-50'
              }`}
            >
              <div className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full ${categoryColors[category.id]} ml-1 sm:ml-2`} />
              <span className="hidden sm:inline">{category.label}</span>
              <span className="sm:hidden">{category.label.charAt(0)}</span>
            </Button>
          ))}
        </Card>
      </div>

      {/* Map - Mobile First */}
      <MapContainer
        center={[35.6892, 51.3890]} // تهران، ایران
        zoom={11}
        minZoom={6}
        maxZoom={18}
        style={{ height: '100%', width: '100%', zIndex: 0 }}
        className="rounded-lg"
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {filteredLocations.map(location => (
          <Marker
            key={location.id}
            position={[location.lat, location.lng]}
            eventHandlers={{
              click: () => setSelectedLocation(location),
            }}
          >
            <Popup>
              <div className="p-3 text-right">
                <h3 className="font-bold mb-2 text-gray-900">{location.name}</h3>
                <Badge className={`${categoryColors[location.category]} text-white mb-2 border-0`}>
                  {getCategoryLabel(location.category)}
                </Badge>
                <p className="text-sm text-gray-700 mb-2 leading-relaxed">{location.description}</p>
                <div className="flex items-center gap-1 text-yellow-500">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="text-sm font-bold persian-number">{location.rating}</span>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Location Detail Card - Mobile First */}
      {selectedLocation && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          className="absolute bottom-2 right-2 left-2 sm:bottom-4 sm:right-4 sm:left-4 md:right-auto md:w-96 z-[1000]"
        >
          <Card className="p-3 sm:p-5 bg-white/98 backdrop-blur-xl border-0 shadow-2xl rounded-2xl">
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <img
                src={selectedLocation.imageUrl}
                alt={selectedLocation.name}
                className="w-full sm:w-28 sm:h-28 h-48 sm:h-auto object-cover rounded-xl shadow-lg"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-bold text-base sm:text-lg text-gray-900 truncate">{selectedLocation.name}</h3>
                  <button
                    onClick={() => setSelectedLocation(null)}
                    className="text-gray-400 hover:text-gray-700 text-2xl leading-none w-6 h-6 flex items-center justify-center rounded-full hover:bg-gray-100 flex-shrink-0 mr-2"
                  >
                    ×
                  </button>
                </div>
                <Badge className={`${categoryColors[selectedLocation.category]} text-white mb-2 border-0 text-xs sm:text-sm`}>
                  {getCategoryLabel(selectedLocation.category)}
                </Badge>
                <p className="text-xs sm:text-sm text-gray-700 mb-2 leading-relaxed line-clamp-2">{selectedLocation.description}</p>
                <div className="flex items-center gap-1 text-yellow-500">
                  <Star className="w-3 h-3 sm:w-4 sm:h-4 fill-current" />
                  <span className="text-xs sm:text-sm font-bold persian-number">{selectedLocation.rating}</span>
                </div>
              </div>
            </div>
            <div className="flex gap-2 mt-3 sm:mt-4">
              <Button 
                onClick={() => {
                  setCurrentView('create');
                }}
                variant="outline" 
                className="flex-1 rounded-xl border-2 border-rose-300 text-rose-600 hover:bg-rose-50 h-10 sm:h-11 text-xs sm:text-sm"
              >
                <MapPin className="w-3 h-3 sm:w-4 sm:h-4 ml-1 sm:ml-2" />
                خاطره بساز
              </Button>
              <Button 
                onClick={() => {
                  window.open(`https://www.google.com/maps/search/?api=1&query=${selectedLocation.lat},${selectedLocation.lng}`, '_blank');
                }}
                className="flex-1 bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 hover:from-rose-600 hover:via-pink-600 hover:to-purple-600 text-white shadow-lg h-10 sm:h-11 text-xs sm:text-sm rounded-xl"
              >
                مشاهده در نقشه
              </Button>
            </div>
            
            <Button 
              onClick={() => {
                if (navigator.share) {
                  navigator.share({
                    title: selectedLocation.name,
                    text: selectedLocation.description,
                    url: window.location.href,
                  });
                } else {
                  // Fallback: copy to clipboard
                  navigator.clipboard.writeText(`${selectedLocation.name} - ${selectedLocation.description}`);
                }
              }}
              variant="ghost"
              className="w-full mt-2 text-gray-600 hover:text-rose-600 rounded-xl text-xs sm:text-sm"
            >
              <Share2 className="w-3 h-3 sm:w-4 sm:h-4 ml-2 inline" />
              اشتراک‌گذاری
            </Button>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
