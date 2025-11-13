// routes/inventory.js
const express = require('express');
const router = express.Router();
const { poolPromise, sql } = require('../db');
const { authenticateJWT, authorizeRoles } = require('../middleware/auth');
const queries = require('../sql/queries');

// GET /api/inventory
router.get('/', authenticateJWT, authorizeRoles('manager','chef','cashier'), async (req, res, next) => {
  try {
    const pool = await poolPromise;
    const result = await pool.request().query(queries.getInventoryByRestaurant);
    res.json(result.recordset);
  } catch (err) { next(err); }
});

// PUT /api/inventory/:inventory_id/stock
router.put('/:inventory_id/stock', authenticateJWT, authorizeRoles('manager'), async (req, res, next) => {
  try {
    const { current_stock } = req.body;
    const pool = await poolPromise;
    await pool.request()
      .input('inventory_id', sql.BigInt, req.params.inventory_id)
      .input('current_stock', sql.Decimal(10,2), current_stock)
      .query(queries.updateInventoryStock);
    res.json({ message: 'Stock updated' });
  } catch (err) { next(err); }
});

module.exports = router;
