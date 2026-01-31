const Database = require('better-sqlite3');
const fs = require('fs');
const path = require('path');

const dataDir = path.join(process.cwd(), 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, 'timetable.db');
const db = new Database(dbPath);

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS cities (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    name_hi TEXT NOT NULL,
    name_mr TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS buses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    city_id INTEGER NOT NULL,
    source TEXT NOT NULL,
    source_hi TEXT NOT NULL,
    source_mr TEXT NOT NULL,
    destination TEXT NOT NULL,
    destination_hi TEXT NOT NULL,
    destination_mr TEXT NOT NULL,
    bus_number TEXT NOT NULL,
    departure_time TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (city_id) REFERENCES cities(id)
  );

  CREATE TABLE IF NOT EXISTS banners (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    image_url TEXT NOT NULL,
    title TEXT,
    title_hi TEXT,
    title_mr TEXT,
    link TEXT,
    display_order INTEGER DEFAULT 0,
    active INTEGER DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS notices (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    message TEXT NOT NULL,
    message_hi TEXT NOT NULL,
    message_mr TEXT NOT NULL,
    active INTEGER DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

// Insert dummy data
const insertCity = db.prepare('INSERT INTO cities (name, name_hi, name_mr) VALUES (?, ?, ?)');
const cityResult = insertCity.run('Omerga', 'ओमरगा', 'ओमरगा');
const cityId = cityResult.lastInsertRowid;

const insertBus = db.prepare(`
  INSERT INTO buses (city_id, source, source_hi, source_mr, destination, destination_hi, destination_mr, bus_number, departure_time)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
`);

insertBus.run(
  cityId,
  'Omerga',
  'ओमरगा',
  'ओमरगा',
  'Latur',
  'लातूर',
  'लातूर',
  'MH24AK7845',
  '08:00'
);

insertBus.run(
  cityId,
  'Omerga',
  'ओमरगा',
  'ओमरगा',
  'Solapur',
  'सोलापूर',
  'सोलापूर',
  'MH24JA7845',
  '10:00'
);

// Insert banner data
const insertBanner = db.prepare(`
  INSERT INTO banners (image_url, title, title_hi, title_mr, link, display_order, active)
  VALUES (?, ?, ?, ?, ?, ?, ?)
`);

insertBanner.run(
  'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1200&h=400&fit=crop',
  'Welcome to Bus Services',
  'बस सेवाओं में आपका स्वागत है',
  'बस सेवांमध्ये आपले स्वागत आहे',
  '#',
  1,
  1
);

insertBanner.run(
  'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=1200&h=400&fit=crop',
  'Safe & Comfortable Journey',
  'सुरक्षित और आरामदायक यात्रा',
  'सुरक्षित आणि आरामदायक प्रवास',
  '#',
  2,
  1
);

insertBanner.run(
  'https://images.unsplash.com/photo-1581262207295-f8fe34a2236e?w=1200&h=400&fit=crop',
  'Book Your Next Trip',
  'अपनी अगली यात्रा बुक करें',
  'तुमचा पुढील प्रवास बुक करा',
  '#',
  3,
  1
);

// Insert notice
const insertNotice = db.prepare(`
  INSERT INTO notices (message, message_hi, message_mr, active)
  VALUES (?, ?, ?, ?)
`);

insertNotice.run(
  'All buses are running on time. Please arrive 10 minutes before departure.',
  'सभी बसें समय पर चल रही हैं। कृपया प्रस्थान से 10 मिनट पहले पहुंचें।',
  'सर्व बसेस वेळेवर चालू आहेत. कृपया निघण्याच्या 10 मिनिटे आधी पोहोचा.',
  1
);

console.log('✅ Database initialized successfully!');
console.log(`📍 Database location: ${dbPath}`);
console.log(`🏙️  City added: Omerga (ID: ${cityId})`);
console.log('🚌 Buses added: 2');
console.log('🎯 Banners added: 3');
console.log('📢 Notices added: 1');

db.close();
