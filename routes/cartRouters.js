const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const cartController = require("../controllers/cartController");

const route = express.Router();

route.post("/addToCart", protect, cartController.addToCart);
route.get("/allCartItem", protect, cartController.getAllCartItem);
route.post("/removeCartItem", protect, cartController.removeToCart);

module.exports = route;
