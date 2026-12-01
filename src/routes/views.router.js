const express = require("express");
const router = express.Router();
const productModel = require("../models/product.model");

router.get("/", (req,res)=>{
    res.render("index")
})

router.get("/products", async (req, res) => {
    try {
        const products = await productModel.find().lean();
        return  res.render("products", {products: products});
    } catch (error) {
        console.error(error)
    }
   
});


module.exports = router