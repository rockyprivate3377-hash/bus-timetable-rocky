# 📝 Quick Database Update Guide

This guide shows you how to add cities, buses, banners, and notices to your bus timetable application.

## 🏙️ Adding a New City

Save this as `add-city.js`:

```javascript
const Database = require('better-sqlite3');
const db = new Database('./data/timetable.db');

const cityName = 'Mumbai';
const cityNameHindi = 'मुंबई';
const cityNameMarathi = 'मुंबई';

const result = db.prepare(`
  INSERT INTO cities (name, name_hi, name_mr)
  VALUES (?, ?, ?)
`).run(cityName, cityNameHindi, cityNameMarathi);

console.log(`✅ City added with ID: ${result.lastInsertRowid}`);
db.close();
```

Run it:
```bash
node add-city.js
```

## 🚌 Adding a New Bus

Save this as `add-bus.js`:

```javascript
const Database = require('better-sqlite3');
const db = new Database('./data/timetable.db');

// Get city ID first
const cities = db.prepare('SELECT * FROM cities').all();
console.log('Available cities:', cities);

// Bus details
const busData = {
  cityId: 1, // Change this to your city ID
  source: 'Omerga',
  sourceHi: 'ओमरगा',
  sourceMr: 'ओमरगा',
  destination: 'Mumbai',
  destinationHi: 'मुंबई',
  destinationMr: 'मुंबई',
  busNumber: 'MH24XX1234',
  departureTime: '14:30' // 24-hour format (HH:MM)
};

db.prepare(`
  INSERT INTO buses (
    city_id, source, source_hi, source_mr,
    destination, destination_hi, destination_mr,
    bus_number, departure_time
  )
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
`).run(
  busData.cityId,
  busData.source, busData.sourceHi, busData.sourceMr,
  busData.destination, busData.destinationHi, busData.destinationMr,
  busData.busNumber,
  busData.departureTime
);

console.log('✅ Bus added successfully!');
db.close();
```

Run it:
```bash
node add-bus.js
```

## 🎯 Adding a Banner

Save this as `add-banner.js`:

```javascript
const Database = require('better-sqlite3');
const db = new Database('./data/timetable.db');

const bannerData = {
  imageUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1200&h=400&fit=crop',
  title: 'New Route Available',
  titleHi: 'नया मार्ग उपलब्ध',
  titleMr: 'नवीन मार्ग उपलब्ध',
  link: '#', // Optional link
  displayOrder: 4, // Order in carousel
  active: 1 // 1 = active, 0 = inactive
};

db.prepare(`
  INSERT INTO banners (
    image_url, title, title_hi, title_mr,
    link, display_order, active
  )
  VALUES (?, ?, ?, ?, ?, ?, ?)
`).run(
  bannerData.imageUrl,
  bannerData.title, bannerData.titleHi, bannerData.titleMr,
  bannerData.link,
  bannerData.displayOrder,
  bannerData.active
);

console.log('✅ Banner added successfully!');
db.close();
```

Run it:
```bash
node add-banner.js
```

## 📢 Adding a Notice

Save this as `add-notice.js`:

```javascript
const Database = require('better-sqlite3');
const db = new Database('./data/timetable.db');

const noticeData = {
  message: 'Special holiday schedule in effect.',
  messageHi: 'विशेष अवकाश कार्यक्रम लागू है।',
  messageMr: 'विशेष सुट्टीचे वेळापत्रक लागू आहे.',
  active: 1 // 1 = active, 0 = inactive
};

db.prepare(`
  INSERT INTO notices (message, message_hi, message_mr, active)
  VALUES (?, ?, ?, ?)
`).run(
  noticeData.message,
  noticeData.messageHi,
  noticeData.messageMr,
  noticeData.active
);

console.log('✅ Notice added successfully!');
db.close();
```

Run it:
```bash
node add-notice.js
```

## 🔄 Viewing Current Data

### View all cities:
```bash
node -e "
const Database = require('better-sqlite3');
const db = new Database('./data/timetable.db');
const cities = db.prepare('SELECT * FROM cities').all();
console.table(cities);
db.close();
"
```

### View all buses:
```bash
node -e "
const Database = require('better-sqlite3');
const db = new Database('./data/timetable.db');
const buses = db.prepare('SELECT * FROM buses').all();
console.table(buses);
db.close();
"
```

### View all banners:
```bash
node -e "
const Database = require('better-sqlite3');
const db = new Database('./data/timetable.db');
const banners = db.prepare('SELECT * FROM banners').all();
console.table(banners);
db.close();
"
```

### View all notices:
```bash
node -e "
const Database = require('better-sqlite3');
const db = new Database('./data/timetable.db');
const notices = db.prepare('SELECT * FROM notices').all();
console.table(notices);
db.close();
"
```

## ✏️ Updating Existing Data

### Update bus departure time:
```javascript
const Database = require('better-sqlite3');
const db = new Database('./data/timetable.db');

db.prepare(`
  UPDATE buses
  SET departure_time = ?
  WHERE bus_number = ?
`).run('09:30', 'MH24AK7845');

console.log('✅ Bus updated!');
db.close();
```

### Deactivate a banner:
```javascript
const Database = require('better-sqlite3');
const db = new Database('./data/timetable.db');

db.prepare(`
  UPDATE banners
  SET active = 0
  WHERE id = ?
`).run(1);

console.log('✅ Banner deactivated!');
db.close();
```

### Deactivate a notice:
```javascript
const Database = require('better-sqlite3');
const db = new Database('./data/timetable.db');

db.prepare(`
  UPDATE notices
  SET active = 0
  WHERE id = ?
`).run(1);

console.log('✅ Notice deactivated!');
db.close();
```

## 🗑️ Deleting Data

### Delete a bus:
```javascript
const Database = require('better-sqlite3');
const db = new Database('./data/timetable.db');

db.prepare(`
  DELETE FROM buses
  WHERE id = ?
`).run(1);

console.log('✅ Bus deleted!');
db.close();
```

### Delete a city (and all its buses):
```javascript
const Database = require('better-sqlite3');
const db = new Database('./data/timetable.db');

// First delete all buses for this city
db.prepare('DELETE FROM buses WHERE city_id = ?').run(1);

// Then delete the city
db.prepare('DELETE FROM cities WHERE id = ?').run(1);

console.log('✅ City and its buses deleted!');
db.close();
```

## 📋 Bulk Operations

### Add multiple buses at once:
```javascript
const Database = require('better-sqlite3');
const db = new Database('./data/timetable.db');

const buses = [
  {
    cityId: 1,
    source: 'Omerga', sourceHi: 'ओमरगा', sourceMr: 'ओमरगा',
    destination: 'Pune', destinationHi: 'पुणे', destinationMr: 'पुणे',
    busNumber: 'MH24XX1111', departureTime: '06:00'
  },
  {
    cityId: 1,
    source: 'Omerga', sourceHi: 'ओमरगा', sourceMr: 'ओमरगा',
    destination: 'Pune', destinationHi: 'पुणे', destinationMr: 'पुणे',
    busNumber: 'MH24XX2222', departureTime: '12:00'
  },
  {
    cityId: 1,
    source: 'Omerga', sourceHi: 'ओमरगा', sourceMr: 'ओमरगा',
    destination: 'Pune', destinationHi: 'पुणे', destinationMr: 'पुणे',
    busNumber: 'MH24XX3333', departureTime: '18:00'
  }
];

const insertBus = db.prepare(`
  INSERT INTO buses (
    city_id, source, source_hi, source_mr,
    destination, destination_hi, destination_mr,
    bus_number, departure_time
  )
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
`);

const insertMany = db.transaction((buses) => {
  for (const bus of buses) {
    insertBus.run(
      bus.cityId,
      bus.source, bus.sourceHi, bus.sourceMr,
      bus.destination, bus.destinationHi, bus.destinationMr,
      bus.busNumber, bus.departureTime
    );
  }
});

insertMany(buses);

console.log(`✅ ${buses.length} buses added!`);
db.close();
```

## 🎯 Common Tasks

### Get buses for a specific city:
```bash
node -e "
const Database = require('better-sqlite3');
const db = new Database('./data/timetable.db');
const buses = db.prepare(\`
  SELECT b.*, c.name as city_name
  FROM buses b
  JOIN cities c ON b.city_id = c.id
  WHERE c.name = ?
\`).all('Omerga');
console.table(buses);
db.close();
"
```

### Count buses per city:
```bash
node -e "
const Database = require('better-sqlite3');
const db = new Database('./data/timetable.db');
const counts = db.prepare(\`
  SELECT c.name, COUNT(b.id) as bus_count
  FROM cities c
  LEFT JOIN buses b ON c.id = b.city_id
  GROUP BY c.id
\`).all();
console.table(counts);
db.close();
"
```

## 🔧 Important Notes

1. **Time Format**: Use 24-hour format (HH:MM) for departure times
   - Example: `08:00`, `14:30`, `23:45`

2. **Translations**: Always provide all three languages
   - English (name)
   - Hindi (name_hi)
   - Marathi (name_mr)

3. **Active Flag**: Use 1 for active, 0 for inactive
   - Inactive items won't show in the app

4. **Display Order**: For banners, lower numbers appear first
   - 1 = first banner, 2 = second, etc.

5. **Image URLs**: Use direct image URLs for banners
   - Recommended: 1200x400 pixels
   - Format: JPG or PNG
   - Free images: https://unsplash.com/

## 🚀 After Updates

After updating the database, the changes will appear automatically in the app (within 45 seconds due to auto-refresh).

No need to restart the server unless you're installing new dependencies!

## 📞 Need Help?

Check the logs if something doesn't work:
```bash
tail -n 100 /var/log/supervisor/nextjs.out.log
```

Or test the API directly:
```bash
curl http://localhost:3000/api/cities
curl http://localhost:3000/api/buses?cityId=1
curl http://localhost:3000/api/banners
curl http://localhost:3000/api/notices
```

---

Happy updating! 🚌✨
