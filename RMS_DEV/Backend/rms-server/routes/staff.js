// routes/staff.js
const express = require('express');
const router = express.Router();
const { authenticateJWT, authorizeRoles } = require('../middleware/auth');
const { poolPromise, sql } = require('../db');
const queries = require('../sql/queries');

// GET /api/staff/me
router.get('/me', authenticateJWT, async (req, res, next) => {
  try {
    const pool = await poolPromise;
    const request = pool.request().input('staff_id', sql.BigInt, req.user.staff_id);
    const result = await request.query(queries.getStaffById);
    if (!result.recordset[0]) return res.status(404).json({ message: 'Staff not found' });
    res.json(result.recordset[0]);
  } catch (err) { next(err); }
});

// Example: GET /api/staff/list (only manager)
router.get('/list', authenticateJWT, authorizeRoles('manager'), async (req, res, next) => {
  try {
    const pool = await poolPromise;
    const result = await pool.request().query(`SELECT staff_id, name, role, username, is_active FROM rms.Staff`);
    res.json(result.recordset);
  } catch (err) { next(err); }
});

module.exports = router;
