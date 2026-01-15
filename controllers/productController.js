const { SaveProductImage } = require("../service/imageService");
const {
  createNewProduct,
  updateProduct,
  deleteProductItem,
  getAllProducts,
} = require("../service/productService");
const { sendSuccess } = require("../utlits/ResponseFormat");
const { productSchema } = require("./Validator");

const createProduct = async (req, res, next) => {
  try {
    const {
      product_id,
      product_name,
      product_discription,
      product_price,
      product_stock,
    } = req.body;

    const { error } = productSchema.validate({
      product_name,
      product_discription,
      product_price,
      product_stock,
    });

    if (error) {
      return next(error);
    }

    let product;

    if (product_id) {
      const product = await updateProduct({
        product_id,
        product_name,
        product_discription,
        product_price,
        product_stock,
      });
      if (!product) {
        return sendSuccess(res, {
          status: 200,
          resultType: 2,
          message: "Product Updated",
        });
      }
    } else {
      const product = await createNewProduct({
        product_name,
        product_discription,
        product_price,
        product_stock,
      });

      if (!product) {
        return sendSuccess(res, {
          status: 200,
          resultType: 2,
          message: "Product Not Created",
        });
      }
    }

    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        console.log("Uploaded file:", file.filename);

        await SaveProductImage(product.product_id, file.filename);
      }
    }
    return sendSuccess(res, {
      status: 200,
      resultType: 0,
      message: product_id
        ? "Product updated successfully"
        : "Product created successfully",
      data: product,
    });
  } catch (error) {
    next(error);
  }
};

const deleteProduct = async (req, res, next) => {
  try {
    const { product_id } = req.params;

    const deleted = await deleteProductItem(product_id);

    if (!deleted) {
      return sendSuccess(res, {
        status: 200,
        resultType: 2,
        message: "Product not found",
      });
    }

    return sendSuccess(res, {
      status: 200,
      resultType: 0,
      message: "Product deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

const getAllProductsItem = async (req, res, next) => {
  try {
    const products = await getAllProducts();

    return sendSuccess(res, {
      status: 200,
      resultType: 0,
      data: products,
      message: "Products fetched successfully",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createProduct,
  deleteProduct,
  getAllProductsItem,
};
