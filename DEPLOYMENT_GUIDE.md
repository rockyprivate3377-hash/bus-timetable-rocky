# 🚀 Bus Timetable Application - Deployment Guide

## ✅ What Has Been Built

A **production-ready**, public bus timetable web application with the following features:

### 🎯 Core Features Implemented

1. **Public Read-Only Access**
   - No authentication required
   - Anyone can view bus schedules
   - Secure backend with read-only database

2. **Multi-Language Support** (3 Languages)
   - English (EN)
   - Hindi (हिंदी)
   - Marathi (मराठी)
   - Instant language switching without page reload

3. **Real-Time Bus Information**
   - Live countdown timer showing minutes until departure
   - Auto-refresh every 45 seconds
   - Color-coded urgency indicators:
     - 🔴 Red: < 30 minutes (urgent)
     - 🟠 Orange: 30-60 minutes
     - 🟢 Green: > 60 minutes

4. **Banner Carousel**
   - Auto-rotating banner ads (4-second intervals)
   - Manual navigation on hover
   - Smooth transitions
   - Multi-language banner titles

5. **Notice Board**
   - Important announcements displayed prominently
   - Multi-language support

6. **Responsive Design**
   - Mobile-first approach
   - Works perfectly on all screen sizes
   - Premium, clean UI with Tailwind CSS

### 🔐 Security Features

1. **Rate Limiting**
   - 100 requests per minute per IP
   - Prevents abuse and DDoS

2. **Read-Only Database**
   - Database connection is read-only
   - No write operations from API

3. **Input Validation**
   - All query parameters validated
   - Parameterized SQL queries
   - Protection against SQL injection

4. **Security Headers**
   - X-Content-Type-Options: nosniff
   - X-Frame-Options: DENY
   - X-XSS-Protection: 1; mode=block

5. **Method Restriction**
   - Only GET requests allowed
   - POST, PUT, DELETE, PATCH blocked

6. **No Direct Database Access**
   - Frontend only communicates via API
   - Database credentials not exposed

## 📊 Database Structure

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

## 🎨 UI Components

1. **Header**
   - Logo with bus icon
   - App title
   - Language switcher (EN | हिंदी | मराठी)

2. **Banner Section**
   - Full-width carousel
   - Auto-rotating banners
   - Navigation controls on hover
   - Dot indicators

3. **Notice Board**
   - Blue accent design
   - Multi-language messages

4. **City Selector**
   - Dropdown menu
   - Fetches cities from database

5. **Bus Cards**
   - Bus number and icon
   - Route (Source → Destination)
   - Departure time
   - Live countdown badge
   - Color-coded border (left accent)
   - "Leaves in X minutes" indicator

## 🗺️ API Endpoints

All endpoints are **READ-ONLY** (GET only):

| Endpoint | Description | Parameters |
|----------|-------------|------------|
| `GET /api/cities` | List all cities | None |
| `GET /api/buses` | Get buses for a city | `cityId` (required) |
| `GET /api/banners` | Get active banners | None |
| `GET /api/notices` | Get active notices | None |

### Example API Responses

**GET /api/cities**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Omerga",
      "name_hi": "ओमरगा",
      "name_mr": "ओमरगा",
      "created_at": "2026-01-31 08:40:18"
    }
  ]
}
```

**GET /api/buses?cityId=1**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "city_id": 1,
      "source": "Omerga",
      "source_hi": "ओमरगा",
      "source_mr": "ओमरगा",
      "destination": "Latur",
      "destination_hi": "लातूर",
      "destination_mr": "लातूर",
      "bus_number": "MH24AK7845",
      "departure_time": "08:00",
      "created_at": "2026-01-31 08:40:18"
    }
  ]
}
```

## 📝 Initial Data

The database comes pre-populated with:

### City: Omerga (ओमरगा)

### Routes:
1. **Omerga → Latur**
   - Bus: MH24AK7845
   - Departure: 08:00 AM

2. **Omerga → Solapur**
   - Bus: MH24JA7845
   - Departure: 10:00 AM

### Banners:
- 3 sample banners with bus images from Unsplash
- Multi-language titles

### Notice:
- "All buses are running on time. Please arrive 10 minutes before departure."
- Available in EN, HI, MR

## 🛠️ How to Update Data

### Adding New Cities

```bash
node -e "
const Database = require('better-sqlite3');
const db = new Database('./data/timetable.db');

db.prepare(\`
  INSERT INTO cities (name, name_hi, name_mr)
  VALUES (?, ?, ?)
\`).run('Mumbai', 'मुंबई', 'मुंबई');

console.log('City added!');
db.close();
"
```

### Adding New Buses

```bash
node -e "
const Database = require('better-sqlite3');
const db = new Database('./data/timetable.db');

db.prepare(\`
  INSERT INTO buses (city_id, source, source_hi, source_mr,
                     destination, destination_hi, destination_mr,
                     bus_number, departure_time)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
\`).run(
  1, // city_id
  'Omerga', 'ओमरगा', 'ओमरगा',
  'Pune', 'पुणे', 'पुणे',
  'MH24XX1234',
  '14:30'
);

console.log('Bus added!');
db.close();
"
```

### Adding Banners

```bash
node -e "
const Database = require('better-sqlite3');
const db = new Database('./data/timetable.db');

db.prepare(\`
  INSERT INTO banners (image_url, title, title_hi, title_mr,
                       display_order, active)
  VALUES (?, ?, ?, ?, ?, ?)
\`).run(
  'https://example.com/banner.jpg',
  'New Offer', 'नई पेशकश', 'नवीन ऑफर',
  4, // display order
  1  // active
);

console.log('Banner added!');
db.close();
"
```

## 🚀 Running the Application

### Development Mode
```bash
yarn dev
```
Access at: http://localhost:3000

### Production Mode
```bash
yarn build
yarn start
```

### Initialize/Reset Database
```bash
yarn init-db
```

## 📱 Testing Checklist

✅ **Functionality**
- [x] Cities load correctly
- [x] Buses display for selected city
- [x] Banner carousel auto-rotates
- [x] Language switching works
- [x] Countdown timer updates
- [x] Auto-refresh every 45 seconds
- [x] Notices display correctly

✅ **Security**
- [x] GET requests work
- [x] POST requests blocked (405)
- [x] PUT requests blocked (405)
- [x] DELETE requests blocked (405)
- [x] Rate limiting active
- [x] Database is read-only
- [x] Security headers present

✅ **UI/UX**
- [x] Desktop responsive
- [x] Mobile responsive
- [x] Tablet responsive
- [x] Premium color scheme
- [x] Smooth animations
- [x] Loading skeletons
- [x] Empty states

✅ **Multi-Language**
- [x] English content
- [x] Hindi content (हिंदी)
- [x] Marathi content (मराठी)
- [x] Banner titles translate
- [x] City names translate
- [x] Routes translate
- [x] Notices translate

## 🎨 Design Features

1. **Premium Color Palette**
   - Slate grays for backgrounds
   - White cards with shadows
   - Color-coded urgency badges
   - Smooth gradients

2. **Typography**
   - Clear hierarchy
   - Readable fonts
   - Proper spacing

3. **Animations**
   - Smooth carousel transitions
   - Hover effects on cards
   - Button interactions
   - Loading skeletons

4. **Icons**
   - Lucide React icons
   - Consistent style
   - Proper sizing

## 📂 Project Structure

```
/app/
├── app/
│   ├── api/
│   │   └── [[...path]]/
│   │       └── route.js         # Backend API routes
│   ├── page.js                  # Frontend React app
│   ├── layout.js                # App layout
│   └── globals.css              # Global styles
├── components/
│   └── ui/
│       ├── badge.jsx            # Badge component
│       ├── skeleton.jsx         # Loading skeleton
│       ├── button.jsx           # Button component
│       ├── card.jsx             # Card component
│       └── select.jsx           # Select dropdown
├── lib/
│   ├── db.js                    # Database connection
│   └── utils.js                 # Utility functions
├── scripts/
│   └── init-db.js               # Database initialization
├── data/
│   └── timetable.db             # SQLite database
├── package.json                 # Dependencies
├── .env.example                 # Environment variables template
└── README.md                    # Documentation
```

## 🔧 Environment Variables

Create `.env` file:
```bash
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

For production, update with your domain:
```bash
NEXT_PUBLIC_BASE_URL=https://yourdomain.com
```

## 📊 Performance

- Fast page loads
- Optimized images
- Efficient database queries
- Client-side countdown (no server load)
- Smart auto-refresh (45s interval)

## 🐛 Troubleshooting

### Database not found
```bash
yarn init-db
```

### Server won't start
```bash
sudo supervisorctl restart nextjs
tail -n 100 /var/log/supervisor/nextjs.out.log
```

### Changes not reflecting
- Check if hot reload is enabled
- Restart the server
- Clear browser cache

### API returns errors
- Check database file exists: `ls -lh /app/data/timetable.db`
- Verify database permissions
- Check server logs

## 🎯 Next Steps / Future Enhancements

1. **Add More Cities**
   - Use the data update scripts above

2. **Add More Buses**
   - Follow the bus insertion script

3. **Update Banners**
   - Replace with your own images
   - Update links

4. **Customize Styling**
   - Edit `globals.css` for theme changes
   - Update Tailwind colors in `tailwind.config.js`

5. **Add Analytics**
   - Integrate Google Analytics
   - Track popular routes

6. **Add Search Feature**
   - Search by bus number
   - Search by destination

7. **Add Booking Link**
   - Link to booking system (external)
   - Keep read-only nature

## 📞 Support

For issues or questions:
1. Check logs: `tail -n 100 /var/log/supervisor/nextjs.out.log`
2. Review README.md
3. Check API responses: `curl http://localhost:3000/api/cities`

## 📄 License

MIT License - Free to use for any purpose!

---

## 🎉 Summary

You now have a **fully functional**, **secure**, **multi-language** bus timetable application that:
- Displays real-time bus schedules
- Shows live countdown timers
- Features a beautiful banner carousel
- Works perfectly on mobile and desktop
- Has strong security measures
- Is easy to update manually via database scripts

**Access your app at:** http://localhost:3000

Enjoy your premium bus timetable system! 🚌✨
