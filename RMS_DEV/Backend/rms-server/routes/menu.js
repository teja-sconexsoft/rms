// routes/menu.js
const express = require('express');
const router = express.Router();
const { poolPromise, sql } = require('../db');
const queries = require('../sql/queries');
const { authenticateJWT, authorizeRoles } = require('../middleware/auth');

// POST /api/menu  (manager or cashier can create)
router.post('/', authenticateJWT, authorizeRoles('manager','cashier'), async (req, res, next) => {
  try {
    const { restaurant_id, name, category, price, description, allergens, image_url, is_available = 1 } = req.body;
    const pool = await poolPromise;
    const reqDb = pool.request()
      .input('restaurant_id', sql.BigInt, restaurant_id)
      .input('name', sql.NVarChar(100), name)
      .input('category', sql.NVarChar(50), category)
      .input('price', sql.Decimal(10,2), price)
      .input('description', sql.NVarChar(sql.MAX), description)
      .input('allergens', sql.NVarChar(255), allergens)
      .input('image_url', sql.NVarChar(255), image_url)
      .input('is_available', sql.Bit, is_available);

    const result = await reqDb.query(queries.createMenuItem);
    res.status(201).json({ item_id: result.recordset[0].item_id });
  } catch (err) { next(err); }
});

// GET /api/menu/:restaurant_id
router.get('/:restaurant_id', authenticateJWT, async (req, res, next) => {
  try {
    const pool = await poolPromise;
    const request = pool.request().input('restaurant_id', sql.BigInt, req.params.restaurant_id);
    const result = await request.query(queries.getMenuByRestaurant);
    res.json(result.recordset);
  } catch (err) { next(err); }
});

module.exports = router;
