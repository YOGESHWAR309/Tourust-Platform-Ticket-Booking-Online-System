const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
const Razorpay = require('razorpay');
const crypto = require('crypto');
const { destinations, categories } = require('./data/destinations');

const app = express();
app.use(cors());
app.use(express.json());

let users = [];
let bookings = [];

console.log('Environment variables loaded:');
console.log('DB_HOST:', process.env.DB_HOST);
console.log('DB_USER:', process.env.DB_USER);
console.log('DB_NAME:', process.env.DB_NAME);

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'india_tour',
};

// Initialize Razorpay
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || 'rzp_test_WPJjd06k8kxrPJ',
  key_secret: process.env.RAZORPAY_KEY_SECRET || 'WTlxnXKJBrS7L3K8m9Q2P1V5',
});

console.log('Razorpay initialized:', !!razorpay);

const pool = mysql.createPool({
  host: dbConfig.host,
  user: dbConfig.user,
  password: dbConfig.password,
  database: dbConfig.database,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

let dbReady = false;
let contacts = []; // In-memory fallback for contacts

const initDatabase = async () => {
  try {
    const connection = await mysql.createConnection({
      host: dbConfig.host,
      user: dbConfig.user,
      password: dbConfig.password,
    });

    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${dbConfig.database}\``);
    await connection.end();

    const poolConnection = await pool.getConnection();
    await poolConnection.query(`
      CREATE TABLE IF NOT EXISTS users (
        id VARCHAR(50) PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL UNIQUE,
        phone VARCHAR(100),
        password VARCHAR(255) NOT NULL,
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await poolConnection.query(`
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
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await poolConnection.query(`
      CREATE TABLE IF NOT EXISTS contacts (
        id VARCHAR(50) PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        phone VARCHAR(100),
        subject VARCHAR(255) NOT NULL,
        message TEXT NOT NULL,
        submittedAt DATETIME NOT NULL
      )
    `);

    await poolConnection.query(`
      CREATE TABLE IF NOT EXISTS payments (
        id VARCHAR(50) PRIMARY KEY,
        userId VARCHAR(50) NOT NULL,
        bookingId VARCHAR(50) NOT NULL,
        destinationName VARCHAR(255) NOT NULL,
        amount DECIMAL(10, 2) NOT NULL,
        paymentMethod VARCHAR(50) NOT NULL,
        razorpayOrderId VARCHAR(100),
        razorpayPaymentId VARCHAR(100),
        razorpaySignature VARCHAR(100),
        status VARCHAR(50) NOT NULL,
        paymentDate DATETIME,
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (userId) REFERENCES users(id),
        FOREIGN KEY (bookingId) REFERENCES bookings(id)
      )
    `);

    await poolConnection.query(`
      CREATE TABLE IF NOT EXISTS transactions (
        id VARCHAR(50) PRIMARY KEY,
        paymentId VARCHAR(50) NOT NULL,
        userId VARCHAR(50) NOT NULL,
        transactionType VARCHAR(50) NOT NULL,
        amount DECIMAL(10, 2) NOT NULL,
        status VARCHAR(50) NOT NULL,
        description TEXT,
        transactionDate DATETIME NOT NULL,
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (paymentId) REFERENCES payments(id),
        FOREIGN KEY (userId) REFERENCES users(id)
      )
    `);

    poolConnection.release();

    dbReady = true;
    console.log('✓ MySQL database initialized:', dbConfig.database);
  } catch (error) {
    console.warn('⚠ MySQL database connection failed. Using in-memory storage:', error.message);
    dbReady = false;
  }
};

// Initialize database without blocking server startup
initDatabase().catch(err => {
  console.warn('Database initialization error (non-blocking):', err.message);
});

const buildId = (prefix) => `${prefix}-${Date.now()}-${Math.floor(Math.random() * 10000)}`;

app.get('/api/status', (req, res) => {
  res.json({ status: 'ok', message: 'India Tour backend is running' });
});

app.get('/api/destinations', (req, res) => {
  res.json(destinations);
});

app.get('/api/destinations/:id', (req, res) => {
  const destination = destinations.find((item) => item.id === req.params.id);
  if (!destination) {
    return res.status(404).json({ message: 'Destination not found' });
  }
  res.json(destination);
});

app.get('/api/categories', (req, res) => {
  res.json(categories);
});

app.post('/api/signup', async (req, res) => {
  const { name, email, phone, password } = req.body;
  if (!name || !email || !phone || !password) {
    return res.status(400).json({ message: 'Please provide name, email, phone, and password' });
  }

  if (dbReady) {
    const [existingUsers] = await pool.query('SELECT id FROM users WHERE email = ?', [email]);
    if (existingUsers.length > 0) {
      return res.status(400).json({ message: 'A user with that email already exists' });
    }

    const newUser = {
      id: buildId('user'),
      name,
      email,
      phone,
      password,
    };

    await pool.query(
      'INSERT INTO users (id, name, email, phone, password) VALUES (?, ?, ?, ?, ?)',
      [newUser.id, newUser.name, newUser.email, newUser.phone, newUser.password]
    );

    return res.status(201).json({ user: { id: newUser.id, name: newUser.name, email: newUser.email, phone: newUser.phone }, bookings: [] });
  }

  const existingUser = users.find((user) => user.email === email);
  if (existingUser) {
    return res.status(400).json({ message: 'A user with that email already exists' });
  }

  const newUser = {
    id: buildId('user'),
    name,
    email,
    phone,
    password,
    reviews: [],
  };

  users.push(newUser);
  return res.status(201).json({ user: { ...newUser, password: undefined }, bookings: [] });
});

app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  if (dbReady) {
    const [rows] = await pool.query('SELECT id, name, email, phone, password FROM users WHERE email = ?', [email]);
    if (rows.length === 0 || rows[0].password !== password) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const user = rows[0];
    delete user.password;
    const [userBookings] = await pool.query('SELECT * FROM bookings WHERE userId = ? ORDER BY createdAt DESC', [user.id]);
    return res.json({ user, bookings: userBookings });
  }

  let user = users.find((item) => item.email === email);
  if (!user) {
    user = {
      id: buildId('user'),
      name: 'Guest Traveler',
      email,
      phone: '',
      password,
      reviews: [],
    };
    users.push(user);
  } else if (user.password !== password) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const userBookings = bookings.filter((booking) => booking.userId === user.id);
  res.json({ user: { ...user, password: undefined }, bookings: userBookings });
});

app.get('/api/bookings', async (req, res) => {
  const { userId } = req.query;
  if (!userId) {
    return res.status(400).json({ message: 'userId is required' });
  }

  if (dbReady) {
    const [rows] = await pool.query('SELECT * FROM bookings WHERE userId = ? ORDER BY createdAt DESC', [userId]);
    return res.json(rows);
  }

  const userBookings = bookings.filter((booking) => booking.userId === userId);
  res.json(userBookings);
});

app.get('/api/admin/bookings', async (req, res) => {
  if (dbReady) {
    const [rows] = await pool.query('SELECT * FROM bookings ORDER BY createdAt DESC');
    return res.json(rows);
  }

  res.json(bookings);
});

app.get('/api/admin/users', async (req, res) => {
  if (dbReady) {
    const [rows] = await pool.query('SELECT id, name, email, phone, createdAt FROM users ORDER BY createdAt DESC');
    return res.json(rows);
  }

  res.json(users.map(user => ({ ...user, password: undefined })));
});

app.post('/api/bookings', async (req, res) => {
  const { userId, destinationId, destinationName, checkIn, checkOut, guests, totalPrice, bookingDate } = req.body;
  if (!userId || !destinationId || !checkIn || !checkOut || !guests) {
    return res.status(400).json({ message: 'Missing required booking fields' });
  }

  const bookedAt = bookingDate || new Date().toISOString().split('T')[0];
  const newBooking = {
    id: buildId('booking'),
    userId,
    destinationId,
    destinationName,
    checkIn,
    checkOut,
    guests,
    totalPrice,
    status: 'Confirmed',
    bookingDate: bookedAt,
  };

  if (dbReady) {
    await pool.query(
      `INSERT INTO bookings (id, userId, destinationId, destinationName, checkIn, checkOut, guests, totalPrice, status, bookingDate)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [newBooking.id, userId, destinationId, destinationName, checkIn, checkOut, guests, totalPrice, newBooking.status, bookedAt]
    );

    const [rows] = await pool.query('SELECT * FROM bookings WHERE id = ?', [newBooking.id]);
    return res.status(201).json(rows[0]);
  }

  bookings.push(newBooking);
  res.status(201).json(newBooking);
});

app.delete('/api/bookings/:id', async (req, res) => {
  const { id } = req.params;
  const { userId } = req.query;

  if (!userId) {
    return res.status(400).json({ message: 'userId query parameter is required' });
  }

  if (dbReady) {
    const [rows] = await pool.query('SELECT * FROM bookings WHERE id = ? AND userId = ?', [id, userId]);
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    await pool.query('DELETE FROM bookings WHERE id = ? AND userId = ?', [id, userId]);
    return res.json(rows[0]);
  }

  const index = bookings.findIndex((booking) => booking.id === id && booking.userId === userId);
  if (index === -1) {
    return res.status(404).json({ message: 'Booking not found' });
  }

  const removed = bookings.splice(index, 1)[0];
  res.json(removed);
});

app.post('/api/contact', async (req, res) => {
  const { name, email, phone, subject, message } = req.body;
  if (!name || !email || !subject || !message) {
    return res.status(400).json({ message: 'Please complete all required fields' });
  }

  const newContact = {
    id: buildId('contact'),
    name,
    email,
    phone,
    subject,
    message,
    submittedAt: new Date().toISOString().slice(0, 19).replace('T', ' '),
  };

  try {
    if (dbReady) {
      let connection;
      try {
        connection = await pool.getConnection();
        
        await connection.execute(
          'INSERT INTO contacts (id, name, email, phone, subject, message, submittedAt) VALUES (?, ?, ?, ?, ?, ?, ?)',
          [newContact.id, newContact.name, newContact.email, newContact.phone, newContact.subject, newContact.message, newContact.submittedAt],
        );
        
        res.status(201).json({ message: 'Your message has been received. We will contact you shortly.', contact: newContact });
      } finally {
        if (connection) {
          await connection.release();
        }
      }
    } else {
      // Fallback to in-memory storage if database is not available
      contacts.push(newContact);
      console.log('Contact saved to memory (DB offline):', newContact.id);
      res.status(201).json({ message: 'Your message has been received. We will contact you shortly.', contact: newContact });
    }
  } catch (error) {
    console.error('Failed to save contact message:', error);
    
    // Try fallback in-memory storage
    try {
      contacts.push(newContact);
      res.status(201).json({ message: 'Your message has been received. We will contact you shortly.', contact: newContact });
    } catch (fallbackError) {
      res.status(500).json({ message: 'Failed to save contact message. Please try again later.' });
    }
  }
});

app.get('/api/contacts', async (req, res) => {
  try {
    if (dbReady) {
      const [rows] = await pool.query('SELECT * FROM contacts ORDER BY submittedAt DESC');
      res.json(rows);
    } else {
      // Return in-memory contacts if database is not ready
      res.json(contacts.sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt)));
    }
  } catch (error) {
    console.error('Failed to load contacts:', error);
    // Fallback to in-memory contacts
    res.json(contacts.sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt)));
  }
});

// ==================== PAYMENT ENDPOINTS ====================

// Create Razorpay Order
app.post('/api/payments/create-order', async (req, res) => {
  try {
    const { amount, bookingId, destinationName, userId } = req.body;

    if (!amount || !bookingId || !destinationName || !userId) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    // Amount should be in paise
    const amountInPaise = Math.round(amount * 100);

    const options = {
      amount: amountInPaise,
      currency: 'INR',
      receipt: `booking_${bookingId}`,
      payment_capture: 1,
    };

    const order = await razorpay.orders.create(options);

    if (dbReady) {
      const paymentId = buildId('payment');
      await pool.query(
        `INSERT INTO payments (id, userId, bookingId, destinationName, amount, paymentMethod, razorpayOrderId, status)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [paymentId, userId, bookingId, destinationName, amount, 'pending', order.id, 'pending']
      );
    }

    res.json({
      orderId: order.id,
      amount: amountInPaise,
      currency: 'INR',
      bookingId,
      keyId: process.env.RAZORPAY_KEY_ID || 'rzp_test_WPJjd06k8kxrPJ',
    });
  } catch (error) {
    console.error('Payment order creation error:', error);
    res.status(500).json({ message: 'Failed to create payment order', error: error.message });
  }
});

// Verify Payment
app.post('/api/payments/verify', async (req, res) => {
  try {
    const { razorpayPaymentId, razorpayOrderId, razorpaySignature, bookingId, userId, amount, paymentMethod } = req.body;

    if (!razorpayPaymentId || !razorpayOrderId || !razorpaySignature) {
      return res.status(400).json({ message: 'Missing payment verification details' });
    }

    // Verify signature
    const body = razorpayOrderId + '|' + razorpayPaymentId;
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET || 'WTlxnXKJBrS7L3K8m9Q2P1V5')
      .update(body)
      .digest('hex');

    if (expectedSignature !== razorpaySignature) {
      return res.status(400).json({ message: 'Payment verification failed' });
    }

    // Payment verified successfully
    if (dbReady) {
      // Update payment in database
      await pool.query(
        `UPDATE payments SET razorpayPaymentId = ?, razorpaySignature = ?, status = ?, paymentDate = NOW(), paymentMethod = ?
         WHERE razorpayOrderId = ?`,
        [razorpayPaymentId, razorpaySignature, 'completed', paymentMethod, razorpayOrderId]
      );

      // Create transaction record
      const transactionId = buildId('transaction');
      await pool.query(
        `INSERT INTO transactions (id, paymentId, userId, transactionType, amount, status, description, transactionDate)
         SELECT ?, id, ?, 'payment', ?, 'completed', ?, NOW()
         FROM payments WHERE razorpayOrderId = ?`,
        [transactionId, userId, amount, `Payment for booking ${bookingId}`, razorpayOrderId]
      );

      // Update booking status
      await pool.query(
        `UPDATE bookings SET status = 'Paid' WHERE id = ?`,
        [bookingId]
      );
    }

    res.json({
      message: 'Payment verified successfully',
      paymentId: razorpayPaymentId,
      bookingId,
      status: 'completed',
    });
  } catch (error) {
    console.error('Payment verification error:', error);
    res.status(500).json({ message: 'Payment verification failed', error: error.message });
  }
});

// Get Payments for User
app.get('/api/payments/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    if (!userId) {
      return res.status(400).json({ message: 'userId is required' });
    }

    if (dbReady) {
      const [payments] = await pool.query(
        `SELECT * FROM payments WHERE userId = ? ORDER BY createdAt DESC`,
        [userId]
      );
      return res.json(payments);
    }

    res.json([]);
  } catch (error) {
    console.error('Error fetching payments:', error);
    res.status(500).json({ message: 'Failed to fetch payments' });
  }
});

// Get Payment Status
app.get('/api/payments/status/:orderId', async (req, res) => {
  try {
    const { orderId } = req.params;

    if (dbReady) {
      const [payment] = await pool.query(
        `SELECT * FROM payments WHERE razorpayOrderId = ?`,
        [orderId]
      );

      if (payment.length > 0) {
        return res.json(payment[0]);
      }
    }

    res.status(404).json({ message: 'Payment not found' });
  } catch (error) {
    console.error('Error fetching payment status:', error);
    res.status(500).json({ message: 'Failed to fetch payment status' });
  }
});

// Get Transactions for User
app.get('/api/transactions/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    if (!userId) {
      return res.status(400).json({ message: 'userId is required' });
    }

    if (dbReady) {
      const [transactions] = await pool.query(
        `SELECT * FROM transactions WHERE userId = ? ORDER BY transactionDate DESC`,
        [userId]
      );
      return res.json(transactions);
    }

    res.json([]);
  } catch (error) {
    console.error('Error fetching transactions:', error);
    res.status(500).json({ message: 'Failed to fetch transactions' });
  }
});

// Get all payments (Admin)
app.get('/api/admin/payments', async (req, res) => {
  try {
    if (dbReady) {
      const [payments] = await pool.query(
        `SELECT p.*, b.checkIn, b.checkOut, b.guests FROM payments p
         LEFT JOIN bookings b ON p.bookingId = b.id
         ORDER BY p.createdAt DESC`
      );
      return res.json(payments);
    }

    res.json([]);
  } catch (error) {
    console.error('Error fetching admin payments:', error);
    res.status(500).json({ message: 'Failed to fetch payments' });
  }
});

// ==================== END PAYMENT ENDPOINTS ====================

const port = process.env.PORT || 5000;
app.listen(port, () => {
  console.log(`India Tour backend running on http://localhost:${port}`);
});
