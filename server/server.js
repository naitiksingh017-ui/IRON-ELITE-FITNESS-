import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet());
app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true,
  })
);
app.use(
  '/api',
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 200,
    standardHeaders: true,
    legacyHeaders: false,
  })
);
app.use(express.json({ limit: '1mb' }));

if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'));
}

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'IronPulse API is running',
    time: new Date().toISOString(),
  });

  const demoProducts = [
    { id: '1', name: 'IronPulse Whey Protein', slug: 'ironpulse-whey-protein', category: 'Supplements', price: 2499, stock: 18 },
    { id: '2', name: 'Performance Pre-Workout', slug: 'performance-pre-workout', category: 'Supplements', price: 1899, stock: 24 },
    { id: '3', name: 'ProLifting Belt', slug: 'prolifting-belt', category: 'Accessories', price: 3499, stock: 10 },
    { id: '4', name: 'Training Shaker 700ml', slug: 'training-shaker-700ml', category: 'Accessories', price: 599, stock: 44 },
  ];
  const users = [];
  const memberships = [];
  const contactMessages = [];

  if (process.env.MONGO_URI) {
    mongoose.connect(process.env.MONGO_URI)
      .then(() => console.log('MongoDB connected'))
      .catch((error) => console.warn('MongoDB unavailable:', error.message));
  }

  app.get('/api/products', (req, res) => {
    const { search = '', category = 'All' } = req.query;
    const normalizedSearch = String(search).toLowerCase();
    const filtered = demoProducts.filter((product) =>
      (category === 'All' || product.category === category) &&
      product.name.toLowerCase().includes(normalizedSearch)
    );
    res.json({ products: filtered });
  });

  app.get('/api/products/:slug', (req, res) => {
    const product = demoProducts.find((item) => item.slug === req.params.slug);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    return res.json({ product });
  });

  app.post('/api/auth/register', async (req, res) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: 'Name, email and password are required' });
    if (users.some((user) => user.email === email.toLowerCase())) return res.status(409).json({ message: 'Email already registered' });
    const passwordHash = await bcrypt.hash(password, 10);
    const user = { id: String(users.length + 1), name, email: email.toLowerCase(), passwordHash, role: 'user' };
    users.push(user);
    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET || 'demo-only-secret', { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
    return res.status(201).json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  });

  app.post('/api/auth/login', async (req, res) => {
    const { email, password } = req.body;
    const normalizedEmail = String(email || '').toLowerCase();
    const user = users.find((item) => item.email === normalizedEmail);
    if (!user) return res.status(401).json({ message: 'Invalid email or password' });
    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) return res.status(401).json({ message: 'Invalid email or password' });
    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET || 'demo-only-secret', { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
    return res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  });

  app.post('/api/memberships', (req, res) => {
    const application = { id: String(memberships.length + 1), ...req.body, status: 'Pending', createdAt: new Date().toISOString() };
    memberships.push(application);
    res.status(201).json({ membership: application });
  });

  app.post('/api/contact', (req, res) => {
    const message = { id: String(contactMessages.length + 1), ...req.body, isRead: false, createdAt: new Date().toISOString() };
    contactMessages.push(message);
    res.status(201).json({ message: 'Message received', contactMessage: message });
  });
});

app.use((req, res) => {
  res.status(404).json({ message: `Route not found: ${req.originalUrl}` });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.statusCode || 500).json({
    message: err.message || 'Server error',
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
