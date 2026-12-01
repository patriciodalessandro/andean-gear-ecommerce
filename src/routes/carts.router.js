const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const cartModel = require("../models/cart.model");
const productModel = require("../models/product.model");

//crear carrito
router.post("/", async(req, res)=>{
    try {
        const carrito = await cartModel.create({});
        return res.status(201).json({
            status: "success",
            payload: carrito
        })
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            status: "error",
            message: "error del servidor al crear al carrito"
        });
    };
});

//obtener carrito por ID
router.get("/:cid", async (req, res)=>{
    try {
        const id = req.params.cid
        const carrito = await cartModel.findById(id).populate("products.product");
        if(carrito === null){
            return res.status(404).json({
                status: "error",
                message: "carrito no encontrado"
            });
        }
        return res.status(200).json({
            status: "success",
            payload: carrito
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            status: "error",
            message: "Error interno al obtener el carrito"
        });
    }

})


// agregar productos al carrito

router.post("/:cid/products/:pid", async (req, res)=>{
    try {
        const carrito = await cartModel.findById(req.params.cid);
        if(carrito === null){
            return res.status(404).json({
                status: "error",
                message: "carrito no encontrado"
            });
        };
        const producto = await productModel.findById(req.params.pid);
        if(producto === null){
            return res.status(404).json({
                status: "error",
                message: "producto no encontrado"
            });
        };
        const productoEnCarrito = carrito.products.find(p => p.product.toString() === producto._id.toString());
        if(!productoEnCarrito){
            carrito.products.push({
                product: producto._id,
                quantity: 1
            });
        } else{
            productoEnCarrito.quantity++;
        }
        await carrito.save();
        return res.status(200).json({
            status: "success",
            payload: carrito
        })
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            status: "error",
            message: "Error interno al intentar guardar el producto en el carrito"
        });
    }
})


//borrar productos por ID en el carrito
router.delete("/:cid/products/:pid", async(req, res)=>{
    try {
        const carrito = await cartModel.findById(req.params.cid);
        if(carrito === null){
            return res.status(404).json({
                status: "error",
                message: "carrito no encontrado"
            });
        };
        const producto = await productModel.findById(req.params.pid);
        if(producto === null){
            return res.status(404).json({
                status: "error",
                message: "el producto que intentas borrar no existe"
            });
        };
        const productoEnCarrito = carrito.products.find(p => p.product.toString() === producto._id.toString());
        if(!productoEnCarrito){
            return res.status(404).json({
                status: "error",
                message: "producto que intentas borrar no está dentro de tu carrito"
            });
        }
        carrito.products =  carrito.products.filter(
            p => p.product.toString() !== producto._id.toString()
        );
        await carrito.save();
        return res.status(200).json({
                status: "success",
                payload: carrito
            });
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            status: "error",
            message: "Error interno al intentar borrar el producto en el carrito"
        });
    }
})


//actualizar cantidad de productos en carrito
router.put("/:cid/products/:pid", async (req, res)=>{
    try {
        const cid = req.params.cid;
        const carrito = await cartModel.findById(cid);
        if(!carrito){
            return res.status(404).json({
                status: "error",
                message: "carrito no encontrado"
        });
        };
        const pid = req.params.pid;
        const producto = carrito.products.find(p=> p.product.toString() === pid.toString());
        if(!producto){
            return res.status(404).json({
                status: "error",
                message: "el producto no fue encontrado dentro del carrito"
            });
        };
        const cantidad = req.body.quantity;
        if(!Number.isInteger(Number(cantidad)) || cantidad < 1){
             return res.status(400).json({
                status: "error",
                message: "no se pueden agregar productos con números decimales o inferiores a 1"
        });
        };
        producto.quantity = cantidad;
        await carrito.save()
        return res.status(200).json({
                status: "success",
                payload: carrito
            });

    } catch (error) {
        console.error(error)
        return res.status(500).json({
            status: "error",
            message: "Error interno al intentar modificar el producto en el carrito"
        });
    }
})

//modificar productos del carrito
router.put("/:cid", async (req, res)=>{
    try {
        const id = req.params.cid
        const carrito = await cartModel.findById(id);
        if(!carrito){
            return res.status(404).json({
                status: "error",
                message: "carrito no encontrado"
            });
        };
        const productos = req.body.products;
        if(!Array.isArray(productos)){
            return res.status(400).json({
                status: "error",
                message: "carrito no cumple los requisitos básicos para la modificación"
            });
        };
        for (const producto of productos) {
            if (producto === null){
                return res.status(400).json({
                    status: "error",
                    message: "error en el formato de los productos que intentas agregar"
                })
            }
            if(!mongoose.isObjectIdOrHexString(producto.product)){
                return res.status(400).json({
                    status: "error",
                    message: "error en el formato del id de los productos que intentas agregar"
                })
            }
            if(!Number.isInteger(producto.quantity) || producto.quantity < 1){
            return res.status(400).json({
                status: "error",
                message: "no se pueden agregar productos con números decimales o inferiores a 1"
                });
            }
            const productoEncontrado = await productModel.findById(producto.product);
            if (productoEncontrado == null) {
                    return res.status(404).json({
                    status: "error",
                    message: "no existe un producto con ese ID"
                    });
                };
            
        };
                
        carrito.products = productos;
        await carrito.save()
        return res.status(200).json({
                status: "success",
                payload: carrito
            });
    
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            status: "error",
            message: "Error interno al intentar modificar el producto en el carrito"
        });
    }
})

//vaciar carrito
router.delete("/:cid", async(req, res)=>{
    try {
        const id = req.params.cid
        const carrito = await cartModel.findById(id);
        if(!carrito){
            return res.status(404).json({
                status: "error",
                message: "carrito no encontrado"
            });
        };
        carrito.products = [];
        await carrito.save()
        return res.status(200).json({
                status: "success",
                payload: carrito
            });
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            status: "error",
            message: "Error interno al intentar vaciar el carrito"
        });
    }
})
module.exports = router;