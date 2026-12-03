const express = require("express");
const router = express.Router();
const productModel = require("../models/product.model");
const cartModel = require("../models/cart.model");

//vista del index
router.get("/", (req,res)=>{
    res.render("index")
})
//vista de products
router.get("/products", async (req, res) => {
    try {
        const {page= 1, limit=10} = req.query;
        if (!Number.isInteger(Number(page)) || Number(page) < 1) {
            return res.status(400).json({
                status: "error",
                message: "El parámetro page debe ser un número entero mayor que cero"
            });
        }

        if (!Number.isInteger(Number(limit)) || Number(limit) < 1) {
            return res.status(400).json({
                status: "error",
                message: "El parámetro limit debe ser un número entero mayor que cero"
            });
        }
        const products = await productModel.paginate({},{page:Number(page), limit:Number(limit), lean:true});

        return res.render("products",{
            products:products.docs,
            page: products.page,
            totalPages: products.totalPages,
            hasPrevPage: products.hasPrevPage,
            hasNextPage: products.hasNextPage,
            prevPage: products.prevPage,
            nextPage: products.nextPage,
            limit: products.limit
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            status: "error",
            message: "Error al obtener los productos"
        });
    };
   
});

router.get("/carts/:cid", async(req, res) => {
    try {
        const cid = req.params.cid;
        const cart = await cartModel.findById(cid).populate("products.product").lean();
        if(!cart){
            return res.status(404).json({
                status: "error",
                message: "No existe ningún carrito con ese id"
            });
        }
        const total = cart.products.reduce((acumulador, product)=>{
            return acumulador + (product.quantity * product.product.price)
        },0); 

        return res.render("cart",{
            cartId: cart._id.toString(),
            products: cart.products,
            total: total
        });
        
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            status: "error",
            message: "Error al obtener el carrito"
        });
    }
})


module.exports = router;