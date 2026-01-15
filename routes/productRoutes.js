const express = require("express");
const upload = require("../config/multer");
const productControler = require("../controllers/productController");
const { protect } = require("../middleware/authMiddleware");

const route = express.Router();

route.post(
  "/create",
  protect,
  upload.array("productImage", 5),
  productControler.createProduct
);
route.post("/delete/:product_id", protect, productControler.deleteProduct);
route.get("/allProduct",protect, productControler.getAllProductsItem);

module.exports = route;
