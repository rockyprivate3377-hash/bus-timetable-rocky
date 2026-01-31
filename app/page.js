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
import { Input } from '@/components/ui/input';
import { Clock, MapPin, Bus, ChevronLeft, ChevronRight, Search, Phone, Send, Globe, Code, Package } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';

const translations = {
  en: {
    title: 'Bus Timetable',
    live: 'LIVE',
    liveTooltip: 'Updated in real-time',
    selectCity: 'Select City / Stop',
    noBuses: 'No buses available',
    loading: 'Loading...',
    refreshing: 'Refreshing...',
    leavesIn: 'Leaves in',
    minutes: 'min',
    departed: 'Departed',
    busNumber: 'Bus No.',
    route: 'Route',
    onTime: 'On Time',
    search: 'Search route or destination',
    morning: 'Morning',
    afternoon: 'Afternoon',
    evening: 'Evening',
    all: 'All',
    sponsored: 'Sponsored',
    callNow: 'Call Now',
    whatsapp: 'WhatsApp',
    visitSite: 'Visit',
    servicesTitle: 'Get Digital Services From Us',
    servicesSubtitle: 'Professional web solutions for your business',
    landingPage: 'Landing Page Development',
    landingPageDesc: 'High-converting single-page websites',
    websiteDev: 'Website Development',
    websiteDevDesc: 'Custom websites tailored to your needs',
    inventorySystem: 'Inventory Management',
    inventorySystemDesc: 'Streamline your business operations',
    contactUs: 'Contact Us',
    getQuote: 'Get Quote',
    name: 'Your Name',
    phoneWhatsapp: 'Phone / WhatsApp',
    selectService: 'Select Service',
    submit: 'Submit',
    thankYou: 'Thank you! We will contact you soon.',
  },
  hi: {
    title: 'बस समय सारणी',
    live: 'LIVE',
    liveTooltip: 'रियल-टाइम में अपडेट किया गया',
    selectCity: 'शहर / स्टॉप चुनें',
    noBuses: 'कोई बस उपलब्ध नहीं',
    loading: 'लोड हो रहा है...',
    refreshing: 'रिफ्रेश हो रहा है...',
    leavesIn: 'में निकलेगी',
    minutes: 'मिनट',
    departed: 'प्रस्थान कर गई',
    busNumber: 'बस नं.',
    route: 'मार्ग',
    onTime: 'समय पर',
    search: 'मार्ग या गंतव्य खोजें',
    morning: 'सुबह',
    afternoon: 'दोपहर',
    evening: 'शाम',
    all: 'सभी',
    sponsored: 'प्रायोजित',
    callNow: 'कॉल करें',
    whatsapp: 'WhatsApp',
    visitSite: 'विजिट',
    servicesTitle: 'हमसे डिजिटल सेवाएं प्राप्त करें',
    servicesSubtitle: 'आपके व्यवसाय के लिए पेशेवर वेब समाधान',
    landingPage: 'लैंडिंग पेज विकास',
    landingPageDesc: 'उच्च-परिवर्तन एकल-पृष्ठ वेबसाइट',
    websiteDev: 'वेबसाइट विकास',
    websiteDevDesc: 'आपकी आवश्यकताओं के अनुरूप कस्टम वेबसाइट',
    inventorySystem: 'इन्वेंटरी प्रबंधन',
    inventorySystemDesc: 'अपने व्यवसाय संचालन को सुव्यवस्थित करें',
    contactUs: 'संपर्क करें',
    getQuote: 'कोट प्राप्त करें',
    name: 'आपका नाम',
    phoneWhatsapp: 'फोन / WhatsApp',
    selectService: 'सेवा चुनें',
    submit: 'जमा करें',
    thankYou: 'धन्यवाद! हम जल्द ही आपसे संपर्क करेंगे।',
  },
  mr: {
    title: 'बस वेळापत्रक',
    live: 'LIVE',
    liveTooltip: 'रिअल-टाइममध्ये अपडेट केले',
    selectCity: 'शहर / स्टॉप निवडा',
    noBuses: 'बस उपलब्ध नाहीत',
    loading: 'लोड होत आहे...',
    refreshing: 'रिफ्रेश होत आहे...',
    leavesIn: 'मध्ये निघेल',
    minutes: 'मिनिटे',
    departed: 'निघून गेली',
    busNumber: 'बस क्र.',
    route: 'मार्ग',
    onTime: 'वेळेवर',
    search: 'मार्ग किंवा गंतव्य शोधा',
    morning: 'सकाळ',
    afternoon: 'दुपार',
    evening: 'संध्याकाळ',
    all: 'सर्व',
    sponsored: 'प्रायोजित',
    callNow: 'कॉल करा',
    whatsapp: 'WhatsApp',
    visitSite: 'भेट द्या',
    servicesTitle: 'आमच्याकडून डिजिटल सेवा मिळवा',
    servicesSubtitle: 'तुमच्या व्यवसायासाठी व्यावसायिक वेब उपाय',
    landingPage: 'लँडिंग पेज विकास',
    landingPageDesc: 'उच्च-रूपांतरण एकल-पृष्ठ वेबसाइट',
    websiteDev: 'वेबसाइट विकास',
    websiteDevDesc: 'तुमच्या गरजेनुसार सानुकूल वेबसाइट',
    inventorySystem: 'इन्व्हेंटरी व्यवस्थापन',
    inventorySystemDesc: 'तुमचे व्यवसाय ऑपरेशन्स सुव्यवस्थित करा',
    contactUs: 'आमच्याशी संपर्क साधा',
    getQuote: 'कोट मिळवा',
    name: 'तुमचे नाव',
    phoneWhatsapp: 'फोन / WhatsApp',
    selectService: 'सेवा निवडा',
    submit: 'सबमिट करा',
    thankYou: 'धन्यवाद! आम्ही लवकरच तुमच्याशी संपर्क साधू.',
  },
};

const sponsoredAds = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1556155092-490a1ba16284?w=400&h=200&fit=crop',
    title: 'Premium Bus Tours',
    subtitle: 'Book your luxury travel',
    cta: 'Call Now',
    link: 'tel:+919876543210'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=200&fit=crop',
    title: 'Hotel Booking',
    subtitle: 'Best rates guaranteed',
    cta: 'WhatsApp',
    link: 'https://wa.me/919876543210'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1528127269322-539801943592?w=400&h=200&fit=crop',
    title: 'Travel Insurance',
    subtitle: 'Travel worry-free',
    cta: 'Visit',
    link: '#'
  },
];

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
      <div className="w-full h-48 bg-slate-200 rounded-lg" />
    );
  }

  const getTitleByLanguage = (banner) => {
    if (language === 'hi') return banner.title_hi || banner.title;
    if (language === 'mr') return banner.title_mr || banner.title;
    return banner.title;
  };

  return (
    <div className="relative w-full h-48 rounded-lg overflow-hidden group">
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
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
              <h3 className="text-lg font-semibold">{getTitleByLanguage(banner)}</h3>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={goToPrevious}
        className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-1.5 rounded-full shadow opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <ChevronLeft className="w-4 h-4 text-slate-900" />
      </button>

      <button
        onClick={goToNext}
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-1.5 rounded-full shadow opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <ChevronRight className="w-4 h-4 text-slate-900" />
      </button>

      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-1.5 h-1.5 rounded-full transition-all ${
              index === currentIndex ? 'bg-white w-6' : 'bg-white/50'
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

  const isLive = minutesLeft >= 0 && minutesLeft <= 15;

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
    <Card className="overflow-hidden hover:shadow-md transition-all duration-200 border border-slate-200 bg-white">
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-600 rounded-lg">
              <Bus className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-xs text-slate-500">{t.busNumber}</p>
              <p className="text-lg font-bold text-slate-900">{bus.bus_number}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-slate-900">{bus.departure_time}</p>
            {isLive && (
              <div className="inline-flex items-center gap-1 bg-red-600 text-white text-xs font-semibold px-2 py-0.5 rounded-full mt-1">
                <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                {t.live}
              </div>
            )}
          </div>
        </div>

        <div className="mb-3">
          <p className="text-xs text-slate-500 mb-1">{t.route}</p>
          <div className="flex items-center gap-2 text-sm">
            <span className="font-semibold text-slate-900">{getSource()}</span>
            <span className="text-slate-400">→</span>
            <span className="font-semibold text-slate-900">{getDestination()}</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-slate-400" />
            <span className="text-sm text-slate-600">
              {minutesLeft < 0 ? t.departed : `${t.leavesIn} ${minutesLeft} ${t.minutes}`}
            </span>
          </div>
          {minutesLeft >= 0 && !isLive && (
            <span className="text-xs text-green-600 font-medium">{t.onTime}</span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function LoadingSkeleton() {
  return (
    <Card className="border border-slate-200">
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <Skeleton className="w-10 h-10 rounded-lg" />
            <div>
              <Skeleton className="w-16 h-3 mb-2" />
              <Skeleton className="w-24 h-5" />
            </div>
          </div>
          <Skeleton className="w-16 h-8" />
        </div>
        <Skeleton className="w-full h-6 mb-3" />
        <Skeleton className="w-full h-4" />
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
  const [searchQuery, setSearchQuery] = useState('');
  const [timeFilter, setTimeFilter] = useState('all');
  const [formData, setFormData] = useState({ name: '', phone: '', service: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);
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

  const filterBuses = () => {
    let filtered = buses;

    if (searchQuery) {
      filtered = filtered.filter((bus) => {
        const source = getSourceText(bus).toLowerCase();
        const destination = getDestinationText(bus).toLowerCase();
        const busNumber = bus.bus_number.toLowerCase();
        const query = searchQuery.toLowerCase();
        return source.includes(query) || destination.includes(query) || busNumber.includes(query);
      });
    }

    if (timeFilter !== 'all') {
      filtered = filtered.filter((bus) => {
        const [hours] = bus.departure_time.split(':').map(Number);
        if (timeFilter === 'morning') return hours >= 6 && hours < 12;
        if (timeFilter === 'afternoon') return hours >= 12 && hours < 18;
        if (timeFilter === 'evening') return hours >= 18 || hours < 6;
        return true;
      });
    }

    return filtered;
  };

  const getSourceText = (bus) => {
    if (language === 'hi') return bus.source_hi;
    if (language === 'mr') return bus.source_mr;
    return bus.source;
  };

  const getDestinationText = (bus) => {
    if (language === 'hi') return bus.destination_hi;
    if (language === 'mr') return bus.destination_mr;
    return bus.destination;
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: '', phone: '', service: '' });
    }, 3000);
  };

  const filteredBuses = filterBuses();

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header with LIVE Indicator */}
      <header className="bg-white shadow-sm sticky top-0 z-50 border-b border-slate-200">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-indigo-600 rounded-lg">
                <Bus className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-xl font-bold text-slate-900">{t.title}</h1>
              {/* Global LIVE Indicator */}
              <div className="hidden sm:flex items-center gap-1.5 bg-red-600 text-white text-xs font-semibold px-2.5 py-1 rounded-full" title={t.liveTooltip}>
                <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                {t.live}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex gap-1 bg-slate-100 rounded-lg p-1">
                {['en', 'hi', 'mr'].map((lang) => (
                  <Button
                    key={lang}
                    onClick={() => setLanguage(lang)}
                    variant={language === lang ? 'default' : 'ghost'}
                    size="sm"
                    className={language === lang ? 'bg-indigo-600 text-white hover:bg-indigo-700 h-8 text-xs' : 'h-8 text-xs'}
                  >
                    {lang === 'en' ? 'EN' : lang === 'hi' ? 'हिं' : 'मर'}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 max-w-4xl">
        {/* Banner Carousel */}
        <div className="mb-6">
          <BannerCarousel banners={banners} language={language} />
        </div>

        {/* Notices */}
        {notices.length > 0 && (
          <div className="mb-6">
            {notices.map((notice) => (
              <div
                key={notice.id}
                className="bg-blue-50 border-l-4 border-blue-500 p-3 rounded text-sm text-blue-900"
              >
                {getNoticMessage(notice)}
              </div>
            ))}
          </div>
        )}

        {/* Filters Section */}
        <div className="mb-6 space-y-3">
          {/* City Selector */}
          <Select
            value={selectedCity?.toString()}
            onValueChange={(value) => setSelectedCity(parseInt(value))}
          >
            <SelectTrigger className="w-full bg-white border-slate-200">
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

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input
              type="text"
              placeholder={t.search}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-white border-slate-200"
            />
          </div>

          {/* Time Filter Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {['all', 'morning', 'afternoon', 'evening'].map((filter) => (
              <Button
                key={filter}
                onClick={() => setTimeFilter(filter)}
                variant={timeFilter === filter ? 'default' : 'outline'}
                size="sm"
                className={timeFilter === filter ? 'bg-indigo-600 hover:bg-indigo-700 whitespace-nowrap' : 'whitespace-nowrap'}
              >
                {t[filter]}
              </Button>
            ))}
          </div>
        </div>

        {/* Refreshing indicator */}
        {refreshing && (
          <div className="mb-4 text-center text-sm text-slate-600">
            {t.refreshing}
          </div>
        )}

        {/* Bus Timetable */}
        <div className="mb-8">
          <div className="space-y-3">
            {loading ? (
              <>
                <LoadingSkeleton />
                <LoadingSkeleton />
                <LoadingSkeleton />
              </>
            ) : filteredBuses.length === 0 ? (
              <div className="text-center py-12">
                <Bus className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-600">{t.noBuses}</p>
              </div>
            ) : (
              filteredBuses.map((bus) => <BusCard key={bus.id} bus={bus} language={language} />)
            )}
          </div>
        </div>

        {/* Sponsored Section */}
        <div className="mb-8">
          <p className="text-xs text-slate-500 uppercase tracking-wide mb-3">{t.sponsored}</p>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {sponsoredAds.map((ad) => (
              <Card key={ad.id} className="min-w-[280px] overflow-hidden border border-slate-200">
                <img src={ad.image} alt={ad.title} className="w-full h-32 object-cover" />
                <CardContent className="p-3">
                  <h3 className="font-semibold text-sm text-slate-900 mb-1">{ad.title}</h3>
                  <p className="text-xs text-slate-600 mb-3">{ad.subtitle}</p>
                  <Button size="sm" className="w-full bg-indigo-600 hover:bg-indigo-700" asChild>
                    <a href={ad.link}>{ad.cta}</a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Services Section */}
        <div className="mb-8">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">{t.servicesTitle}</h2>
            <p className="text-sm text-slate-600">{t.servicesSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <Card className="border border-slate-200">
              <CardContent className="p-4 text-center">
                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Globe className="w-6 h-6 text-indigo-600" />
                </div>
                <h3 className="font-semibold text-sm text-slate-900 mb-2">{t.landingPage}</h3>
                <p className="text-xs text-slate-600 mb-3">{t.landingPageDesc}</p>
                <Button size="sm" variant="outline" className="w-full">
                  {t.getQuote}
                </Button>
              </CardContent>
            </Card>

            <Card className="border border-slate-200">
              <CardContent className="p-4 text-center">
                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Code className="w-6 h-6 text-indigo-600" />
                </div>
                <h3 className="font-semibold text-sm text-slate-900 mb-2">{t.websiteDev}</h3>
                <p className="text-xs text-slate-600 mb-3">{t.websiteDevDesc}</p>
                <Button size="sm" variant="outline" className="w-full">
                  {t.getQuote}
                </Button>
              </CardContent>
            </Card>

            <Card className="border border-slate-200">
              <CardContent className="p-4 text-center">
                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Package className="w-6 h-6 text-indigo-600" />
                </div>
                <h3 className="font-semibold text-sm text-slate-900 mb-2">{t.inventorySystem}</h3>
                <p className="text-xs text-slate-600 mb-3">{t.inventorySystemDesc}</p>
                <Button size="sm" variant="outline" className="w-full">
                  {t.getQuote}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <Card className="border border-slate-200">
            <CardContent className="p-6">
              <h3 className="font-semibold text-lg text-slate-900 mb-4">{t.contactUs}</h3>
              {formSubmitted ? (
                <div className="text-center py-8 text-green-600 font-medium">
                  {t.thankYou}
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <Input
                    type="text"
                    placeholder={t.name}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="bg-white border-slate-200"
                  />
                  <Input
                    type="tel"
                    placeholder={t.phoneWhatsapp}
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                    className="bg-white border-slate-200"
                  />
                  <Select
                    value={formData.service}
                    onValueChange={(value) => setFormData({ ...formData, service: value })}
                    required
                  >
                    <SelectTrigger className="bg-white border-slate-200">
                      <SelectValue placeholder={t.selectService} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="landing">{t.landingPage}</SelectItem>
                      <SelectItem value="website">{t.websiteDev}</SelectItem>
                      <SelectItem value="inventory">{t.inventorySystem}</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700">
                    <Send className="w-4 h-4 mr-2" />
                    {t.submit}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-4">
        <div className="container mx-auto px-4 text-center text-xs text-slate-600">
          © 2025 Bus Timetable. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
