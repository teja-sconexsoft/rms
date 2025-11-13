// routes/auth.js
const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
dotenv.config();
const { poolPromise, sql } = require('../db');
const queries = require('../sql/queries');

const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS || '10', 10);

// POST /api/auth/login
router.post('/login',
  body('username').notEmpty(),
  body('password').notEmpty(),
  async (req, res, next) => {
    try {
      const errors = validationResult(req); if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

      const { username, password } = req.body;
      const pool = await poolPromise;
      const request = pool.request().input('username', sql.NVarChar(50), username);
      const result = await request.query(queries.getStaffByUsername);
      const user = result.recordset[0];
      if (!user) return res.status(401).json({ message: 'Invalid credentials' });
      if (!user.is_active) return res.status(403).json({ message: 'User inactive' });

      const ok = await bcrypt.compare(password, user.password_hash);
      if (!ok) return res.status(401).json({ message: 'Invalid credentials' });

      const payload = { sub: `staff_${user.staff_id}`, staff_id: user.staff_id, role: user.role };
      const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '1h' });

      res.json({ token, profile: { staff_id: user.staff_id, name: user.name, role: user.role } });
    } catch (err) { next(err); }
  }
);

// POST /api/auth/register  (protect this: only admin/manager should call in production)
// minimal register for demo
router.post('/register',
  body('username').notEmpty(),
  body('password').isLength({ min: 6 }),
  body('name').notEmpty(),
  body('role').notEmpty(),
  async (req, res, next) => {
    try {
      const errors = validationResult(req); if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

      const { restaurant_id = null, name, role, email = null, phone_number = null, salary = null, is_active = 1, username, password } = req.body;
      const password_hash = await bcrypt.hash(password, saltRounds);

      const pool = await poolPromise;
      const request = pool.request()
        .input('restaurant_id', sql.BigInt, restaurant_id)
        .input('name', sql.NVarChar(100), name)
        .input('role', sql.NVarChar(50), role)
        .input('email', sql.NVarChar(100), email)
        .input('phone_number', sql.NVarChar(15), phone_number)
        .input('salary', sql.Decimal(10,2), salary)
        .input('is_active', sql.Bit, is_active)
        .input('username', sql.NVarChar(50), username)
        .input('password_hash', sql.NVarChar(255), password_hash);

      const result = await request.query(queries.createStaff);
      const staff_id = result.recordset[0].staff_id;
      res.status(201).json({ staff_id, username });
    } catch (err) {
      // handle unique username error gracefully
      if (err && err.number === 2627) return res.status(409).json({ message: 'Username already exists' });
      next(err);
    }
  }
);

module.exports = router;
