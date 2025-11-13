// routes/orders.js
const express = require('express');
const router = express.Router();
const { poolPromise, sql } = require('../db');
const queries = require('../sql/queries');
const { authenticateJWT, authorizeRoles } = require('../middleware/auth');

// POST /api/orders  (create order with items)
router.post('/', authenticateJWT, authorizeRoles('waiter','cashier','manager','chef'), async (req, res, next) => {
  try {
    const { restaurant_id, table_id = null, customer_id = null, order_type, items = [] } = req.body;
    const pool = await poolPromise;
    const tx = pool.transaction();
    await tx.begin();
    try {
      const request = tx.request()
        .input('restaurant_id', sql.BigInt, restaurant_id)
        .input('table_id', sql.BigInt, table_id)
        .input('customer_id', sql.BigInt, customer_id)
        .input('order_type', sql.NVarChar(50), order_type)
        .input('order_status', sql.NVarChar(50), 'New')
        .input('order_time', sql.DateTime2, new Date())
        .input('total_amount', sql.Decimal(10,2), 0);

      const orderResult = await request.query(queries.createOrder);
      const order_id = orderResult.recordset[0].order_id;

      // Insert items
      let total = 0;
      for (const it of items) {
        const itemPrice = it.item_price;
        const qty = it.quantity;
        total += (itemPrice * qty);
        await tx.request()
          .input('order_id', sql.BigInt, order_id)
          .input('item_id', sql.BigInt, it.item_id)
          .input('quantity', sql.Int, qty)
          .input('customization', sql.NVarChar(sql.MAX), it.customization || null)
          .input('item_price', sql.Decimal(10,2), itemPrice)
          .query(queries.createOrderItem);
      }

      // update order total (simple)
      await tx.request()
        .query(`UPDATE rms.Orders SET total_amount = @total WHERE order_id = @order_id`);
      // But parameterize properly:
      await tx.request()
        .input('total', sql.Decimal(10,2), total)
        .input('order_id', sql.BigInt, order_id)
        .query(`UPDATE rms.Orders SET total_amount = @total WHERE order_id = @order_id`);

      await tx.commit();
      res.status(201).json({ order_id, total });
    } catch (innerErr) {
      await tx.rollback();
      throw innerErr;
    }
  } catch (err) { next(err); }
});

// GET /api/orders/:id
router.get('/:id', authenticateJWT, async (req, res, next) => {
  try {
    const pool = await poolPromise;
    const order = await pool.request().input('order_id', sql.BigInt, req.params.id).query(queries.getOrderById);
    if (!order.recordset[0]) return res.status(404).json({ message: 'Order not found' });
    const items = await pool.request().input('order_id', sql.BigInt, req.params.id).query(queries.getOrderItems);
    res.json({ order: order.recordset[0], items: items.recordset });
  } catch (err) { next(err); }
});

module.exports = router;
