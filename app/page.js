'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Clock, MapPin, Bus, ChevronLeft, ChevronRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';

const translations = {
  en: {
    title: 'Bus Timetable',
    selectCity: 'Select City',
    noBuses: 'No buses available',
    loading: 'Loading...',
    refreshing: 'Refreshing...',
    leavesIn: 'Leaves in',
    minutes: 'minutes',
    departed: 'Departed',
    busNumber: 'Bus No.',
    route: 'Route',
  },
  hi: {
    title: 'बस समय सारणी',
    selectCity: 'शहर चुनें',
    noBuses: 'कोई बस उपलब्ध नहीं',
    loading: 'लोड हो रहा है...',
    refreshing: 'रिफ्रेश हो रहा है...',
    leavesIn: 'में निकलेगी',
    minutes: 'मिनट',
    departed: 'प्रस्थान कर गई',
    busNumber: 'बस नं.',
    route: 'मार्ग',
  },
  mr: {
    title: 'बस वेळापत्रक',
    selectCity: 'शहर निवडा',
    noBuses: 'बस उपलब्ध नाहीत',
    loading: 'लोड होत आहे...',
    refreshing: 'रिफ्रेश होत आहे...',
    leavesIn: 'मध्ये निघेल',
    minutes: 'मिनिटे',
    departed: 'निघून गेली',
    busNumber: 'बस क्र.',
    route: 'मार्ग',
  },
};

function BannerCarousel({ banners, language }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (banners.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [banners.length]);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + banners.length) % banners.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % banners.length);
  };

  if (banners.length === 0) {
    return (
      <div className="w-full h-64 bg-gradient-to-r from-slate-800 to-slate-900 rounded-xl" />
    );
  }

  const getTitleByLanguage = (banner) => {
    if (language === 'hi') return banner.title_hi || banner.title;
    if (language === 'mr') return banner.title_mr || banner.title;
    return banner.title;
  };

  return (
    <div className="relative w-full h-64 rounded-xl overflow-hidden group">
      <div
        className="flex transition-transform duration-500 ease-out h-full"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {banners.map((banner) => (
          <div key={banner.id} className="min-w-full h-full relative">
            <img
              src={banner.image_url}
              alt={getTitleByLanguage(banner)}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <h3 className="text-2xl font-bold">{getTitleByLanguage(banner)}</h3>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={goToPrevious}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <ChevronLeft className="w-5 h-5 text-slate-900" />
      </button>

      <button
        onClick={goToNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <ChevronRight className="w-5 h-5 text-slate-900" />
      </button>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              index === currentIndex ? 'bg-white w-8' : 'bg-white/50'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

function BusCard({ bus, language }) {
  const [minutesLeft, setMinutesLeft] = useState(0);
  const t = translations[language];

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const [hours, minutes] = bus.departure_time.split(':').map(Number);
      const departureTime = new Date();
      departureTime.setHours(hours, minutes, 0, 0);

      if (departureTime < now) {
        departureTime.setDate(departureTime.getDate() + 1);
      }

      const diff = departureTime - now;
      const mins = Math.floor(diff / 60000);
      setMinutesLeft(mins);
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 30000);
    return () => clearInterval(interval);
  }, [bus.departure_time]);

  const getUrgencyColor = () => {
    if (minutesLeft < 0) return 'bg-slate-500';
    if (minutesLeft < 30) return 'bg-red-500';
    if (minutesLeft < 60) return 'bg-orange-500';
    return 'bg-green-500';
  };

  const getSource = () => {
    if (language === 'hi') return bus.source_hi;
    if (language === 'mr') return bus.source_mr;
    return bus.source;
  };

  const getDestination = () => {
    if (language === 'hi') return bus.destination_hi;
    if (language === 'mr') return bus.destination_mr;
    return bus.destination;
  };

  return (
    <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300 border-l-4" style={{ borderLeftColor: minutesLeft < 30 ? '#ef4444' : '#10b981' }}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-slate-900 rounded-lg">
              <Bus className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm text-slate-600 dark:text-slate-400">{t.busNumber}</p>
              <p className="text-xl font-bold text-slate-900 dark:text-white">{bus.bus_number}</p>
            </div>
          </div>
          <Badge className={`${getUrgencyColor()} text-white border-0`}>
            {minutesLeft < 0 ? t.departed : `${minutesLeft} ${t.minutes}`}
          </Badge>
        </div>

        <div className="flex items-center gap-3 mb-4">
          <div className="flex-1">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">{t.route}</p>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-slate-500" />
              <span className="font-semibold text-slate-900 dark:text-white">{getSource()}</span>
              <span className="text-slate-400">→</span>
              <span className="font-semibold text-slate-900 dark:text-white">{getDestination()}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 pt-4 border-t border-slate-200 dark:border-slate-700">
          <Clock className="w-4 h-4 text-slate-500" />
          <span className="text-sm text-slate-600 dark:text-slate-400">
            {minutesLeft < 0 ? t.departed : `${t.leavesIn} ${minutesLeft} ${t.minutes}`}
          </span>
          <span className="text-lg font-bold text-slate-900 dark:text-white ml-auto">
            {bus.departure_time}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}

function LoadingSkeleton() {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <Skeleton className="w-12 h-12 rounded-lg" />
            <div>
              <Skeleton className="w-20 h-4 mb-2" />
              <Skeleton className="w-32 h-6" />
            </div>
          </div>
          <Skeleton className="w-20 h-6 rounded-full" />
        </div>
        <Skeleton className="w-full h-8 mb-4" />
        <Skeleton className="w-full h-6" />
      </CardContent>
    </Card>
  );
}

export default function App() {
  const [language, setLanguage] = useState('en');
  const [cities, setCities] = useState([]);
  const [selectedCity, setSelectedCity] = useState(null);
  const [buses, setBuses] = useState([]);
  const [banners, setBanners] = useState([]);
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const t = translations[language];

  useEffect(() => {
    fetchInitialData();
  }, []);

  useEffect(() => {
    if (selectedCity) {
      fetchBuses(selectedCity);
    }
  }, [selectedCity]);

  useEffect(() => {
    if (!selectedCity) return;
    const interval = setInterval(() => {
      fetchBuses(selectedCity, true);
    }, 45000);
    return () => clearInterval(interval);
  }, [selectedCity]);

  const fetchInitialData = async () => {
    try {
      const [citiesRes, bannersRes, noticesRes] = await Promise.all([
        fetch('/api/cities'),
        fetch('/api/banners'),
        fetch('/api/notices'),
      ]);

      const citiesData = await citiesRes.json();
      const bannersData = await bannersRes.json();
      const noticesData = await noticesRes.json();

      if (citiesData.success) setCities(citiesData.data);
      if (bannersData.success) setBanners(bannersData.data);
      if (noticesData.success) setNotices(noticesData.data);

      if (citiesData.success && citiesData.data.length > 0) {
        setSelectedCity(citiesData.data[0].id);
      }
    } catch (error) {
      console.error('Error fetching initial data:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchBuses = async (cityId, silent = false) => {
    if (!silent) setLoading(true);
    else setRefreshing(true);

    try {
      const res = await fetch(`/api/buses?cityId=${cityId}`);
      const data = await res.json();
      if (data.success) {
        setBuses(data.data);
      }
    } catch (error) {
      console.error('Error fetching buses:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const getCityName = (city) => {
    if (language === 'hi') return city.name_hi;
    if (language === 'mr') return city.name_mr;
    return city.name;
  };

  const getNoticMessage = (notice) => {
    if (language === 'hi') return notice.message_hi;
    if (language === 'mr') return notice.message_mr;
    return notice.message;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* Header */}
      <header className="bg-white dark:bg-slate-900 shadow-md sticky top-0 z-50 border-b border-slate-200 dark:border-slate-700">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-slate-900 dark:bg-white rounded-lg">
                <Bus className="w-8 h-8 text-white dark:text-slate-900" />
              </div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{t.title}</h1>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex gap-1 bg-slate-100 dark:bg-slate-800 rounded-lg p-1">
                {['en', 'hi', 'mr'].map((lang) => (
                  <Button
                    key={lang}
                    onClick={() => setLanguage(lang)}
                    variant={language === lang ? 'default' : 'ghost'}
                    size="sm"
                    className={language === lang ? 'bg-slate-900 text-white hover:bg-slate-800' : ''}
                  >
                    {lang === 'en' ? 'EN' : lang === 'hi' ? 'हिंदी' : 'मराठी'}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Banner Carousel */}
        <div className="mb-8">
          <BannerCarousel banners={banners} language={language} />
        </div>

        {/* Notices */}
        {notices.length > 0 && (
          <div className="mb-6">
            {notices.map((notice) => (
              <div
                key={notice.id}
                className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-lg"
              >
                <p className="text-blue-900 dark:text-blue-200">{getNoticMessage(notice)}</p>
              </div>
            ))}
          </div>
        )}

        {/* City Selector */}
        <div className="mb-8">
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            {t.selectCity}
          </label>
          <Select
            value={selectedCity?.toString()}
            onValueChange={(value) => setSelectedCity(parseInt(value))}
          >
            <SelectTrigger className="w-full md:w-64 bg-white dark:bg-slate-800">
              <SelectValue placeholder={t.selectCity} />
            </SelectTrigger>
            <SelectContent>
              {cities.map((city) => (
                <SelectItem key={city.id} value={city.id.toString()}>
                  {getCityName(city)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Refreshing indicator */}
        {refreshing && (
          <div className="mb-4 text-center text-sm text-slate-600 dark:text-slate-400">
            {t.refreshing}
          </div>
        )}

        {/* Bus Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading ? (
            <>
              <LoadingSkeleton />
              <LoadingSkeleton />
              <LoadingSkeleton />
            </>
          ) : buses.length === 0 ? (
            <div className="col-span-full text-center py-12">
              <Bus className="w-16 h-16 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
              <p className="text-slate-600 dark:text-slate-400 text-lg">{t.noBuses}</p>
            </div>
          ) : (
            buses.map((bus) => <BusCard key={bus.id} bus={bus} language={language} />)
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700 mt-16">
        <div className="container mx-auto px-4 py-6 text-center text-slate-600 dark:text-slate-400">
          <p className="text-sm">© 2025 Bus Timetable. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
