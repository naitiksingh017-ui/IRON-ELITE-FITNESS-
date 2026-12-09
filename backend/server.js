const express = require('express');
const path = require('path');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const dotenv = require('dotenv');

dotenv.config({ path: path.resolve(__dirname, '../.env') });
dotenv.config({ path: path.resolve(__dirname, '.env') });

const { connectDB, getDbMode } = require('./config/db');
const { seedIfEmpty } = require('./utils/seedData');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const supplementRoutes = require('./routes/supplementRoutes');
const membershipRoutes = require('./routes/membershipRoutes');
const trainingRoutes = require('./routes/trainingRoutes');
const workoutRoutes = require('./routes/workoutRoutes');
const cartOrderRoutes = require('./routes/cartOrderRoutes');
const reviewContactRoutes = require('./routes/reviewContactRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();

app.use(helmet({ crossOriginResourcePolicy: false }));
app.use(
  cors({
    origin: process.env.CLIENT_URL ? process.env.CLIENT_URL.split(',') : ['http://localhost:5173', 'http://127.0.0.1:5173'],
    credentials: true,
  })
);
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));

if (process.env.NODE_ENV !== 'test') {
  app.use(morgan('dev'));
}

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 500,
  standardHeaders: true,
  legacyHeaders: false,
});
app.use('/api', apiLimiter);

app.get('/api/health', (_req, res) => {
  res.json({
    success: true,
    brand: 'IRON ELITE FITNESS',
    status: 'healthy',
    dbMode: getDbMode(),
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/supplements', supplementRoutes);
app.use('/api/memberships', membershipRoutes);
app.use('/api/training', trainingRoutes);
app.use('/api/workouts', workoutRoutes);
app.use('/api/shop', cartOrderRoutes);
app.use('/api/community', reviewContactRoutes);
app.use('/api/admin', adminRoutes);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();
  const seedResult = await seedIfEmpty({ force: false });
  if (seedResult.seeded) {
    console.log(seedResult.message);
  }
  app.listen(PORT, () => {
    console.log(`IRON ELITE FITNESS API running on http://localhost:${PORT}`);
  });
};

if (require.main === module) {
  startServer();
}

module.exports = { app, startServer };
