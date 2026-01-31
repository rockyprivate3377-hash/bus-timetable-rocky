import { NextResponse } from 'next/server';
const Database = require('better-sqlite3');
const path = require('path');

// Rate limiting store
const rateLimitStore = new Map();
const RATE_LIMIT_WINDOW = 60000; // 1 minute
const RATE_LIMIT_MAX_REQUESTS = 100;

function rateLimit(ip) {
  const now = Date.now();
  const userRequests = rateLimitStore.get(ip) || [];
  
  // Clean old requests
  const recentRequests = userRequests.filter(time => now - time < RATE_LIMIT_WINDOW);
  
  if (recentRequests.length >= RATE_LIMIT_MAX_REQUESTS) {
    return false;
  }
  
  recentRequests.push(now);
  rateLimitStore.set(ip, recentRequests);
  return true;
}

function getDatabase() {
  const dbPath = path.join(process.cwd(), 'data', 'timetable.db');
  const db = new Database(dbPath, { readonly: true });
  db.pragma('journal_mode = WAL');
  return db;
}

function validateCityId(cityId) {
  if (!cityId) return null;
  const id = parseInt(cityId, 10);
  if (isNaN(id) || id < 1) return null;
  return id;
}

export async function GET(request, { params }) {
  // Get client IP for rate limiting
  const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown';
  
  if (!rateLimit(ip)) {
    return NextResponse.json(
      { error: 'Too many requests. Please try again later.' },
      { 
        status: 429,
        headers: {
          'Content-Type': 'application/json',
          'X-Content-Type-Options': 'nosniff',
          'X-Frame-Options': 'DENY',
          'X-XSS-Protection': '1; mode=block'
        }
      }
    );
  }

  const pathSegments = params.path || [];
  const endpoint = pathSegments.join('/');
  
  const headers = {
    'Content-Type': 'application/json',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'X-XSS-Protection': '1; mode=block',
    'Cache-Control': 'public, max-age=30'
  };

  try {
    const db = getDatabase();

    // GET /api/cities
    if (endpoint === 'cities') {
      const cities = db.prepare('SELECT * FROM cities ORDER BY name').all();
      return NextResponse.json({ success: true, data: cities }, { headers });
    }

    // GET /api/buses?cityId=1
    if (endpoint === 'buses') {
      const { searchParams } = new URL(request.url);
      const cityId = validateCityId(searchParams.get('cityId'));
      
      if (!cityId) {
        return NextResponse.json(
          { success: false, error: 'Invalid cityId parameter' },
          { status: 400, headers }
        );
      }

      const buses = db.prepare(`
        SELECT * FROM buses 
        WHERE city_id = ? 
        ORDER BY departure_time
      `).all(cityId);
      
      return NextResponse.json({ success: true, data: buses }, { headers });
    }

    // GET /api/banners
    if (endpoint === 'banners') {
      const banners = db.prepare(`
        SELECT * FROM banners 
        WHERE active = 1 
        ORDER BY display_order
      `).all();
      
      return NextResponse.json({ success: true, data: banners }, { headers });
    }

    // GET /api/notices
    if (endpoint === 'notices') {
      const notices = db.prepare(`
        SELECT * FROM notices 
        WHERE active = 1 
        ORDER BY created_at DESC
      `).all();
      
      return NextResponse.json({ success: true, data: notices }, { headers });
    }

    return NextResponse.json(
      { success: false, error: 'Endpoint not found' },
      { status: 404, headers }
    );

  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500, headers }
    );
  }
}

// Block all other HTTP methods
export async function POST() {
  return NextResponse.json(
    { success: false, error: 'Method not allowed' },
    { status: 405 }
  );
}

export async function PUT() {
  return NextResponse.json(
    { success: false, error: 'Method not allowed' },
    { status: 405 }
  );
}

export async function DELETE() {
  return NextResponse.json(
    { success: false, error: 'Method not allowed' },
    { status: 405 }
  );
}

export async function PATCH() {
  return NextResponse.json(
    { success: false, error: 'Method not allowed' },
    { status: 405 }
  );
}
