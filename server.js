const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');

const app = express();
app.use(cors());
app.use(express.json());

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || '0000',
  database: process.env.DB_NAME || 'tourismdb',
};

const buildId = (prefix) => `${prefix}-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
let db;

const destinationsSeed = [
  {
    id: '1',
    name: 'Taj Mahal',
    state: 'Uttar Pradesh',
    category: 'Historical',
    description: 'One of the Seven Wonders of the World',
    longDescription: 'The Taj Mahal is an ivory-white marble mausoleum on the south bank of the Yamuna river in the Indian city of Agra. It was built in the 17th century by Mughal emperor Shah Jahan to house the tomb of his favorite wife, Mumtaz Mahal.',
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1000&q=80',
    rating: 4.9,
    reviews: 5432,
    price: 1500,
    bestTime: 'October to March',
    distance: '206 km from Delhi',
    attractions: ['Taj Mahal Main Tomb', 'Gardens', 'Mosque', 'Museum'],
    activities: ['Photography', 'Sightseeing', 'Guided Tours', 'Sunset View'],
  },
  {
    id: '2',
    name: 'Kerala Backwaters',
    state: 'Kerala',
    category: 'Beach',
    description: 'Scenic network of lagoons and lakes',
    longDescription: 'Kerala Backwaters is a system of brackish lagoons and lakes lying parallel to the Arabian Sea coast of Kerala. It forms a unique ecosystem and is known for its tranquil beauty and biodiversity.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80',
    rating: 4.8,
    reviews: 4321,
    price: 2000,
    bestTime: 'June to March',
    distance: 'Spread across Kerala',
    attractions: ['Kumarakom', 'Alleppey', 'Varkala', 'Houseboats'],
    activities: ['Houseboat Cruise', 'Fishing', 'Bird Watching', 'Swimming'],
  },
  {
    id: '3',
    name: 'Varanasi - City of Gods',
    state: 'Uttar Pradesh',
    category: 'Spiritual',
    description: 'Spiritual capital of India on the banks of Ganga',
    longDescription: 'Varanasi is one of the oldest continuously inhabited cities in the world and is considered the spiritual capital of India. Located on the banks of the Holy Ganga river, it attracts millions of pilgrims and tourists every year.',
    image: 'https://images.unsplash.com/photo-1506925925297-98d356541c48?auto=format&fit=crop&w=1000&q=80',
    rating: 4.7,
    reviews: 3890,
    price: 1200,
    bestTime: 'October to March',
    distance: '775 km from Delhi',
    attractions: ['Ghats', 'Kashi Vishwanath Temple', 'Manikarnika Ghat', 'Sarnath'],
    activities: ['Boat Rides', 'Temple Visits', 'Spiritual Tours', 'Aarti Ceremony'],
  },
  {
    id: '4',
    name: 'Jaipur - Pink City',
    state: 'Rajasthan',
    category: 'Historical',
    description: 'The Pink City with royal heritage',
    longDescription: 'Jaipur, the capital of Rajasthan, is known as the Pink City due to its distinctive pink-colored buildings. Founded in 1727, it is one of India\'s most well-planned cities and a major tourist hub.',
    image: 'https://images.unsplash.com/photo-1575632264408-6c69725d1ebb?auto=format&fit=crop&w=1000&q=80',
    rating: 4.6,
    reviews: 4100,
    price: 1800,
    bestTime: 'October to March',
    distance: '262 km from Delhi',
    attractions: ['City Palace', 'Hawa Mahal', 'Jantar Mantar', 'Albert Hall Museum'],
    activities: ['Heritage Walks', 'Shopping', 'Photography', 'Palace Tours'],
  },
  {
    id: '5',
    name: 'Manali - Adventure Paradise',
    state: 'Himachal Pradesh',
    category: 'Adventure',
    description: 'Adventure hub in the Himalayas',
    longDescription: 'Manali is a high-altitude Himalayan town known for its scenic beauty and adventure activities. Nestled at the northern end of the Kullu Valley, it serves as a gateway to several adventure sports and trekking trails.',
    image: 'https://images.unsplash.com/photo-1626299645769-0a2ad5007033?auto=format&fit=crop&w=1000&q=80',
    rating: 4.7,
    reviews: 3654,
    price: 2500,
    bestTime: 'March to June, September to October',
    distance: '554 km from Delhi',
    attractions: ['Rohtang Pass', 'Solang Valley', 'Hadimba Temple', 'Old Manali'],
    activities: ['Paragliding', 'Trekking', 'Skiing', 'Mountain Biking'],
  },
];

const usersSeed = [
  { id: 'user-1', name: 'Ravi Sharma', email: 'ravi@example.com', phone: '9876543210', password: 'pass123' },
  { id: 'user-2', name: 'Neha Singh', email: 'neha@example.com', phone: '9123456780', password: 'pass123' },
  { id: 'user-3', name: 'Amit Patel', email: 'amit@example.com', phone: '9988776655', password: 'pass123' },
  { id: 'user-4', name: 'Sima Khan', email: 'sima@example.com', phone: '9012345678', password: 'pass123' },
  { id: 'user-5', name: 'Vikram Joshi', email: 'vikram@example.com', phone: '9034567891', password: 'pass123' },
];

const bookingsSeed = [
  { id: 'booking-1', userId: 'user-1', destinationId: '1', checkIn: '2025-12-10', checkOut: '2025-12-14', guests: 2 },
  { id: 'booking-2', userId: 'user-2', destinationId: '2', checkIn: '2025-11-05', checkOut: '2025-11-10', guests: 3 },
  { id: 'booking-3', userId: 'user-3', destinationId: '4', checkIn: '2025-10-01', checkOut: '2025-10-05', guests: 2 },
];

async function initDatabase() {
  const connection = await mysql.createConnection({
    host: dbConfig.host,
    user: dbConfig.user,
    password: dbConfig.password,
    multipleStatements: true,
  });

  await connection.query(`CREATE DATABASE IF NOT EXISTS \`${dbConfig.database}\``);
  await connection.query(`USE \`${dbConfig.database}\``);

  await connection.query(`
    CREATE TABLE IF NOT EXISTS destinations (
      id VARCHAR(50) PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      state VARCHAR(255) NOT NULL,
      category VARCHAR(100) NOT NULL,
      description TEXT,
      longDescription TEXT,
      image TEXT,
      rating FLOAT,
      reviews INT,
      price INT,
      bestTime VARCHAR(255),
      distance VARCHAR(255),
      attractions TEXT,
      activities TEXT
    );
  `);

  await connection.query(`
    CREATE TABLE IF NOT EXISTS users (
      id VARCHAR(50) PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL UNIQUE,
      phone VARCHAR(100) NOT NULL,
      password VARCHAR(255) NOT NULL,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  await connection.query(`
    CREATE TABLE IF NOT EXISTS bookings (
      id VARCHAR(50) PRIMARY KEY,
      userId VARCHAR(50) NOT NULL,
      destinationId VARCHAR(50) NOT NULL,
      destinationName VARCHAR(255) NOT NULL,
      checkIn DATE NOT NULL,
      checkOut DATE NOT NULL,
      guests INT NOT NULL,
      totalPrice INT NOT NULL,
      status VARCHAR(50) NOT NULL,
      bookingDate DATE NOT NULL,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (userId) REFERENCES users(id),
      FOREIGN KEY (destinationId) REFERENCES destinations(id)
    );
  `);

  const [[{ count: destinationCount }]] = await connection.query('SELECT COUNT(*) AS count FROM destinations');
  if (destinationCount === 0) {
    for (const dest of destinationsSeed) {
      await connection.query(
        `INSERT INTO destinations (id, name, state, category, description, longDescription, image, rating, reviews, price, bestTime, distance, attractions, activities)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          dest.id,
          dest.name,
          dest.state,
          dest.category,
          dest.description,
          dest.longDescription,
          dest.image,
          dest.rating,
          dest.reviews,
          dest.price,
          dest.bestTime,
          dest.distance,
          JSON.stringify(dest.attractions),
          JSON.stringify(dest.activities),
        ]
      );
    }
  }

  const [[{ count: userCount }]] = await connection.query('SELECT COUNT(*) AS count FROM users');
  if (userCount === 0) {
    for (const user of usersSeed) {
      await connection.query(
        'INSERT INTO users (id, name, email, phone, password) VALUES (?, ?, ?, ?, ?)',
        [user.id, user.name, user.email, user.phone, user.password]
      );
    }
  }

  const [[{ count: bookingCount }]] = await connection.query('SELECT COUNT(*) AS count FROM bookings');
  if (bookingCount === 0) {
    for (const booking of bookingsSeed) {
      const [[destination]] = await connection.query('SELECT name, price FROM destinations WHERE id = ?', [booking.destinationId]);
      await connection.query(
        `INSERT INTO bookings (id, userId, destinationId, destinationName, checkIn, checkOut, guests, totalPrice, status, bookingDate)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          booking.id,
          booking.userId,
          booking.destinationId,
          destination.name,
          booking.checkIn,
          booking.checkOut,
          booking.guests,
          destination.price * booking.guests,
          'Confirmed',
          booking.checkIn,
        ]
      );
    }
  }

  return connection;
}

const normalizeDestination = (row) => ({
  ...row,
  attractions: row.attractions ? JSON.parse(row.attractions) : [],
  activities: row.activities ? JSON.parse(row.activities) : [],
});

app.get('/', (req, res) => {
  res.json({ message: 'Express backend is running. Use /api/* endpoints.' });
});

app.get('/api/status', async (req, res) => {
  res.json({ status: 'ok', message: 'Backend is running' });
});

app.get('/api/categories', async (req, res) => {
  const [rows] = await db.query('SELECT DISTINCT category FROM destinations ORDER BY category');
  res.json(rows.map((row) => row.category));
});

app.get('/api/destinations', async (req, res) => {
  const [rows] = await db.query('SELECT * FROM destinations ORDER BY name');
  res.json(rows.map(normalizeDestination));
});

app.get('/api/destinations/:id', async (req, res) => {
  const [rows] = await db.query('SELECT * FROM destinations WHERE id = ?', [req.params.id]);
  if (rows.length === 0) {
    return res.status(404).json({ message: 'Destination not found' });
  }
  res.json(normalizeDestination(rows[0]));
});

app.post('/api/signup', async (req, res) => {
  const { name, email, phone, password } = req.body;
  if (!name || !email || !phone || !password) {
    return res.status(400).json({ message: 'Please provide name, email, phone, and password.' });
  }

  const [existing] = await db.query('SELECT id FROM users WHERE email = ?', [email]);
  if (existing.length > 0) {
    return res.status(400).json({ message: 'A user with that email already exists.' });
  }

  const userId = buildId('user');
  await db.query('INSERT INTO users (id, name, email, phone, password) VALUES (?, ?, ?, ?, ?)', [userId, name, email, phone, password]);
  res.status(201).json({ user: { id: userId, name, email, phone } });
});

app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required.' });
  }

  const [rows] = await db.query('SELECT id, name, email, phone FROM users WHERE email = ? AND password = ?', [email, password]);
  if (rows.length === 0) {
    return res.status(401).json({ message: 'Invalid credentials.' });
  }

  const user = rows[0];
  const [bookings] = await db.query('SELECT * FROM bookings WHERE userId = ? ORDER BY createdAt DESC', [user.id]);
  res.json({ user, bookings });
});

app.post('/api/bookings', async (req, res) => {
  const { userId, destinationId, checkIn, checkOut, guests } = req.body;
  if (!userId || !destinationId || !checkIn || !checkOut || !guests) {
    return res.status(400).json({ message: 'Missing booking fields.' });
  }

  const [userRows] = await db.query('SELECT id FROM users WHERE id = ?', [userId]);
  if (userRows.length === 0) {
    return res.status(404).json({ message: 'User not found.' });
  }

  const [destRows] = await db.query('SELECT name, price FROM destinations WHERE id = ?', [destinationId]);
  if (destRows.length === 0) {
    return res.status(404).json({ message: 'Destination not found.' });
  }

  const destination = destRows[0];
  const bookingId = buildId('booking');
  const totalPrice = destination.price * guests;
  const bookingDate = new Date().toISOString().split('T')[0];

  await db.query(
    `INSERT INTO bookings (id, userId, destinationId, destinationName, checkIn, checkOut, guests, totalPrice, status, bookingDate)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [bookingId, userId, destinationId, destination.name, checkIn, checkOut, guests, totalPrice, 'Confirmed', bookingDate]
  );

  const [newBookingRows] = await db.query('SELECT * FROM bookings WHERE id = ?', [bookingId]);
  res.status(201).json(newBookingRows[0]);
});

app.get('/api/bookings', async (req, res) => {
  const { userId } = req.query;
  if (!userId) {
    return res.status(400).json({ message: 'userId is required as a query parameter.' });
  }
  const [rows] = await db.query('SELECT * FROM bookings WHERE userId = ? ORDER BY createdAt DESC', [userId]);
  res.json(rows);
});

app.delete('/api/bookings/:id', async (req, res) => {
  const { id } = req.params;
  const { userId } = req.query;
  if (!userId) {
    return res.status(400).json({ message: 'userId is required as a query parameter.' });
  }

  const [rows] = await db.query('SELECT * FROM bookings WHERE id = ? AND userId = ?', [id, userId]);
  if (rows.length === 0) {
    return res.status(404).json({ message: 'Booking not found.' });
  }

  await db.query('DELETE FROM bookings WHERE id = ? AND userId = ?', [id, userId]);
  res.json(rows[0]);
});

async function start() {
  db = await initDatabase();
  const port = process.env.PORT || 5000;
  app.listen(port, () => {
    console.log(`Backend running on http://localhost:${port}`);
  });
}

start().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
