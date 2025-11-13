// server.js
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();

const logger = require('./helpers/logger');
const authRouter = require('./routes/auth');
const staffRouter = require('./routes/staff');
const menuRouter = require('./routes/menu');
const inventoryRouter = require('./routes/inventory');
const ordersRouter = require('./routes/orders');
const errorHandler = require('./middleware/errorHandler');

// DB connection
const { poolPromise } = require('./db'); // ✅ now uses mysql2

const app = express();
app.use(cors());
app.use(express.json());

// logging middleware
app.use((req, res, next) => {
  logger.info(`${req.method} ${req.path}`);
  next();
});

// routes
app.use('/api/auth', authRouter);
app.use('/api/staff', staffRouter);
app.use('/api/menu', menuRouter);
app.use('/api/inventory', inventoryRouter);
app.use('/api/orders', ordersRouter);

app.get('/', (req, res) => res.send('RMS API running'));

// global error handler
app.use(errorHandler);

const port = process.env.PORT || 4000;

// Start server
(async () => {
  try {
    const pool = await poolPromise.getConnection(); // ✅ test connection
    console.log('✅ Connected to DB successfully');
    pool.release();

    app.listen(port, () => {
      console.log(`✅ Server started on port ${port}`);
    });
  } catch (err) {
    console.error('❌ Failed to connect DB on startup:', err.message);
    process.exit(1);
  }
})();
