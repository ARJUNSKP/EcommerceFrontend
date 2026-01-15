const Joi = require("joi");

exports.userSchema = Joi.object({
  user_name: Joi.string().min(3).required(),
  user_email: Joi.string().email().required(),
  user_password: Joi.string().min(6).required(),
  user_role:Joi.string().required(),
});

exports.productSchema = Joi.object({
    product_name:Joi.string().min(3).required(),
    product_discription:Joi.string().min(3).required(),
    product_price:Joi.number().precision(2).default(0),
    product_stock:Joi.number().min(0).default(0),
})

