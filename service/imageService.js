exports.SaveProductImage = async (product_id, imageUrl) => {
  const uploadImage = await pool.query(
    `INSERT INTO product_images (product_id, image_url)VALUES ($1,$2)`,
    [product_id, imageUrl]
  );
  return uploadImage
};
