const pool = require("../config/dbConnection");

exports.createNewProduct = async ({
  product_name,
  product_discription,
  product_price,
  product_stock,
}) => {
  const productResult = await pool.query(
    `INSERT INTO products
      (product_name, product_description, product_price, product_stock)
      VALUES ($1,$2,$3,$4) RETURNING product_id`,
    [product_name, product_discription, product_price, product_stock]
  );

  return productResult.rows[0].product_id;
};

exports.updateProduct = async ({
  product_id,
  product_name,
  product_discription,
  product_price,
  product_stock,
}) => {
  const result = await pool.query(
    `UPDATE products
     SET product_name = $1,
         product_description = $2,
         product_price = $3,
         product_stock = $4,
         updated_at = NOW()
     WHERE product_id = $5
     RETURNING *`,
    [
      product_name,
      product_discription,
      product_price,
      product_stock,
      product_id,
    ]
  );

  return result.rows[0];
};

exports.deleteProductItem = async (product_id) => {
  const result = await pool.query(
    `UPDATE products
     SET is_deleted = true,
         updated_at = NOW()
     WHERE product_id = $1
     RETURNING *`,
    [product_id]
  );

  return result.rows[0];
};

// services/productService.js
exports.getAllProducts = async () => {
  const result = await pool.query(
    `SELECT product_id,
            product_name,
            product_description,
            product_price,
            product_stock,
            created_at,
            updated_at
     FROM products
     WHERE is_deleted = false
     ORDER BY created_at DESC`
  );

  return result.rows;
};


