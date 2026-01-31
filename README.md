# Bus Timetable & Schedule Application

## 🚌 Overview

A public, read-only full-stack bus timetable application built with Next.js and SQLite. No authentication required - accessible to anyone!

## ✨ Features

- **Read-Only Access**: Public timetable viewing without login
- **Multi-Language Support**: English, Hindi (हिंदी), Marathi (मराठी)
- **Real-Time Countdown**: Live countdown showing minutes until departure
- **Banner Carousel**: Auto-rotating banner ads
- **Auto-Refresh**: Schedule updates every 45 seconds
- **Mobile-First Design**: Fully responsive premium UI
- **Secure Backend**: Rate limiting, read-only database access
- **Color-Coded Urgency**: Visual indicators for departure times

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 (React), Tailwind CSS, shadcn/ui
- **Backend**: Next.js API Routes
- **Database**: SQLite (better-sqlite3)
- **Security**: Rate limiting, parameterized queries, CORS headers

## 📦 Installation

1. **Install Dependencies**:
```bash
yarn install
```

2. **Initialize Database**:
```bash
yarn init-db
```

This creates the SQLite database at `/app/data/timetable.db` with:
- Cities table
- Buses table with Omerga routes
- Banners table with sample data
- Notices table

3. **Start Development Server**:
```bash
yarn dev
```

4. **Access the App**:
Open http://localhost:3000

## 🗄️ Database Schema

### Cities Table
```sql
id, name, name_hi, name_mr, created_at
```

### Buses Table
```sql
id, city_id, source, source_hi, source_mr, 
destination, destination_hi, destination_mr,
bus_number, departure_time, created_at
```

### Banners Table
```sql
id, image_url, title, title_hi, title_mr, 
link, display_order, active, created_at
```

### Notices Table
```sql
id, message, message_hi, message_mr, 
active, created_at
```

## 🔒 Security Features

- **Read-Only Database**: Database connection is read-only
- **Rate Limiting**: 100 requests per minute per IP
- **Parameterized Queries**: Protection against SQL injection
- **Security Headers**: X-Content-Type-Options, X-Frame-Options, X-XSS-Protection
- **Input Validation**: All query parameters validated
- **CORS Protection**: Restricted to frontend domain
- **No Direct DB Access**: Frontend only communicates via API

## 🌐 API Endpoints

All endpoints are **READ-ONLY** (GET only):

- `GET /api/cities` - List all cities
- `GET /api/buses?cityId=1` - Get buses for a city
- `GET /api/banners` - Get active banners
- `GET /api/notices` - Get active notices

## 🎨 UI Features

- **Premium Color Scheme**: Clean, professional design
- **Smooth Animations**: Carousel transitions, hover effects
- **Skeleton Loaders**: Loading states for better UX
- **Empty States**: Clear messaging when no data
- **Urgency Indicators**:
  - 🔴 Red: < 30 minutes
  - 🟠 Orange: 30-60 minutes
  - 🟢 Green: > 60 minutes

## 📝 Manual Database Updates

To add or modify bus schedules:

1. Stop the application
2. Open the database:
```bash
sqlite3 /app/data/timetable.db
```

3. Insert new data:
```sql
INSERT INTO buses (city_id, source, source_hi, source_mr, 
                   destination, destination_hi, destination_mr,
                   bus_number, departure_time)
VALUES (1, 'Omerga', 'ओमरगा', 'ओमरगा',
        'Pune', 'पुणे', 'पुणे',
        'MH24XX1234', '14:30');
```

4. Restart the application

## 🚀 Production Deployment

1. Set environment variables:
```bash
NEXT_PUBLIC_BASE_URL=https://yourdomain.com
```

2. Build the application:
```bash
yarn build
```

3. Start production server:
```bash
yarn start
```

## 📱 Language Support

Switch between languages using the header buttons:
- **EN**: English
- **हिंदी**: Hindi
- **मराठी**: Marathi

All content (cities, routes, notices, banners) supports all three languages.

## 🎯 Key Features Explained

### Auto-Refresh
The app automatically refreshes bus schedules every 45 seconds to show updated countdown timers.

### Live Countdown
Countdown is calculated client-side in real-time, showing exact minutes until departure.

### Banner Carousel
Auto-rotates every 4 seconds with smooth transitions. Manual navigation available on hover.

## 🔧 Customization

### Adding New Cities
```sql
INSERT INTO cities (name, name_hi, name_mr)
VALUES ('Mumbai', 'मुंबई', 'मुंबई');
```

### Adding New Buses
Use the city_id from cities table:
```sql
INSERT INTO buses (city_id, source, source_hi, source_mr,
                   destination, destination_hi, destination_mr,
                   bus_number, departure_time)
VALUES (1, 'Source', 'स्रोत', 'स्रोत',
        'Destination', 'गंतव्य', 'गंतव्य',
        'MH24XX0000', '12:00');
```

### Adding Banners
```sql
INSERT INTO banners (image_url, title, title_hi, title_mr, 
                     display_order, active)
VALUES ('https://example.com/image.jpg',
        'Title', 'शीर्षक', 'शीर्षक',
        1, 1);
```

## 📊 Initial Data

The database comes pre-populated with:
- **City**: Omerga (ओमरगा)
- **Routes**:
  1. Omerga → Latur (MH24AK7845, 8:00 AM)
  2. Omerga → Solapur (MH24JA7845, 10:00 AM)
- **3 Sample Banners**
- **1 Sample Notice**

## 🐛 Troubleshooting

**Database not found?**
```bash
yarn init-db
```

**Port already in use?**
Change port in package.json or stop other services.

**Changes not reflecting?**
Check if auto-refresh is working or manually refresh the page.

## 📄 License

MIT License - Feel free to use for any purpose!

## 🤝 Support

For issues or questions, please check the logs:
```bash
tail -n 100 /var/log/supervisor/nextjs.out.log
```
