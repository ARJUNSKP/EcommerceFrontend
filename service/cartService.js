const pool = require("../config/dbConnection");

exports.addItemToCart = async (userId, productId, qty) => {
  const existing = await pool.query(
    `SELECT * FROM cart_items 
     WHERE user_id=$1 AND product_id=$2`,
    [userId, productId]
  );

  if (existing.rows.length > 0) {
    const updated = await pool.query(
      `UPDATE cart_items
       SET quantity = quantity + $1
       WHERE user_id=$2 AND product_id=$3
       RETURNING *`,
      [qty, userId, productId]
    );
    return updated.rows[0];
  }

  const inserted = await pool.query(
    `INSERT INTO cart_items (user_id, product_id, quantity)
     VALUES ($1, $2, $3)
     RETURNING *`,
    [userId, productId, qty]
  );

  return inserted.rows[0];
};

exports.removeItemToCart = async (userId, cart_id, productId, qty) => {
  const existing = await pool.query(
    `SELECT * FROM cart_items 
     WHERE user_id=$1 AND cart_item_id=$2 AND product_id=$3`,
    [userId, cart_id, productId]
  );

  if (existing.rows.length > 0) {
    const updated = await pool.query(
      `UPDATE cart_items
       SET quantity = quantity - $1
       WHERE user_id=$2 AND cart_item_id=$3 AND  product_id=$4
       RETURNING *`,
      [qty, userId, cart_id, productId]
    );
    return updated.rows;
  }

  const removed = await pool.query(
    `DELETE FROM cart_items
      WHERE user_id = $1 AND product_id = $2
      RETURNING *`,
    [userId, productId]
  );

  return removed;
};

exports.userAllCartItem = async (user_id) => {
  const getAllCartItem = await pool.query(
    `
    SELECT 
      ci.quantity,
      p.product_name        AS product_name,
      p.product_price,
      p.product_description,
      p.product_stock,
      p.product_id,
      ci.cart_item_id
    FROM cart_items ci
    JOIN products p 
      ON ci.product_id = p.product_id 
    WHERE ci.user_id = $1 AND ci.quantity > 0
    `,
    [user_id]
  );

  return getAllCartItem;
};
