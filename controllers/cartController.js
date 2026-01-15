const cartService = require("../service/cartService");

const addToCart = async (req, res, next) => {
  try {
    const user = req.user?.rows[0]; // from protect middleware
    const { product_id, quantity = 1 } = req.body;

    const cartItem = await cartService.addItemToCart(
      user?.user_id,
      product_id,
      quantity
    );

    res.status(200).json({
      success: true,
      message: "Item added to cart",
      data: cartItem,
    });
  } catch (err) {
    next(err);
  }
};

const removeToCart = async (req, res, next) => {
  try {
    const user = req.user?.rows[0]; // from protect middleware
    const { cart_id, product_id, quantity = 1 } = req.body;

    const cartItem = await cartService.removeItemToCart(
      user?.user_id,
      cart_id,
      product_id,
      quantity
    );

    res.status(200).json({
      success: true,
      message: "Item removed to Cart",
      data: cartItem?.length > 0 ? cartItem : [],
    });
  } catch (err) {
    next(err);
  }
};

const getAllCartItem = async (req, res, next) => {
  try {
    const user = req.user?.rows[0]; // from protect middleware

    const cartItem = await cartService.userAllCartItem(user?.user_id);

    res.status(200).json({
      success: true,
      message: "Get All Cart Item",
      data: cartItem?.rows.length > 0 ? cartItem?.rows : [],
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  addToCart,
  getAllCartItem,
  removeToCart,
};
