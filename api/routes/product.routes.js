const { Router } = require("express");
const { createProduct,getAllproduct,updateProduct,deleteProduct } = require("../controllers/product.controllers");

const PRODUCT_ROUTER = Router()

PRODUCT_ROUTER.post("/createProduct", createProduct);
PRODUCT_ROUTER.get("/getAllProduct", getAllproduct);
PRODUCT_ROUTER.put("/updateProduct/:id",updateProduct);
PRODUCT_ROUTER.delete("/deleteProduct/:id", deleteProduct);

module.exports = PRODUCT_ROUTER