// sql/queries.js
module.exports = {
  // Staff
  getStaffByUsername: `SELECT staff_id, name, role, username, password_hash, is_active FROM rms.Staff WHERE username = @username`,
  getStaffById: `SELECT staff_id, name, role, username, is_active FROM rms.Staff WHERE staff_id = @staff_id`,
  createStaff: `INSERT INTO rms.Staff (restaurant_id, name, role, email, phone_number, salary, is_active, username, password_hash)
                OUTPUT INSERTED.staff_id
                VALUES (@restaurant_id, @name, @role, @email, @phone_number, @salary, @is_active, @username, @password_hash)`,

  // Menu
  createMenuItem: `INSERT INTO rms.MenuItems (restaurant_id, name, category, price, description, allergens, image_url, is_available)
                   OUTPUT INSERTED.item_id
                   VALUES (@restaurant_id, @name, @category, @price, @description, @allergens, @image_url, @is_available)`,
  getMenuByRestaurant: `SELECT * FROM rms.MenuItems WHERE restaurant_id = @restaurant_id`,

  // Inventory
  getInventoryByRestaurant: `SELECT * FROM rms.InventoryItems WHERE 1=1`, // you can scope by restaurant if you add restaurant_id to inventory
  updateInventoryStock: `UPDATE rms.InventoryItems SET current_stock = @current_stock WHERE inventory_id = @inventory_id`,

  // Orders
  createOrder: `INSERT INTO rms.Orders (restaurant_id, table_id, customer_id, order_type, order_status, order_time, total_amount)
                OUTPUT INSERTED.order_id
                VALUES (@restaurant_id, @table_id, @customer_id, @order_type, @order_status, @order_time, @total_amount)`,
  createOrderItem: `INSERT INTO rms.OrderItems (order_id, item_id, quantity, customization, item_price)
                    OUTPUT INSERTED.order_item_id
                    VALUES (@order_id, @item_id, @quantity, @customization, @item_price)`,
  getOrderById: `SELECT * FROM rms.Orders WHERE order_id = @order_id`,
  getOrderItems: `SELECT * FROM rms.OrderItems WHERE order_id = @order_id`
};
