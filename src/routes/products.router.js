const express = require("express");
const router = express.Router();
const productModel = require("../models/product.model");
const uploader = require("../utils")

// Obtener todos los productos
router.get("/", async (req, res) => {
    try {
        const {page = 1, limit = 10, sort, query} = req.query
         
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

        if(sort !== "asc" && sort !=="desc" && sort !== undefined){
            return res.status(400).json({
                    status: "error",
                    message: "El parámetro sort es incorrecto"
                });
        }
        
        const sortOptions = {};
        sort === "asc" && (sortOptions.price = 1);
        sort === "desc" && (sortOptions.price = -1);

        const filter = {};
        if (query === "true") {
            filter.status = true;
        } else if (query === "false") {
            filter.status = false;
        } else if (query !== undefined) {
            filter.category = query;
        }

        const products = await productModel.paginate(filter,({page: Number(page), limit: Number(limit), sort: sortOptions}));
        
        let prevLink = null;
        let nextLink = null;
        const params = new URLSearchParams(req.query);
        params.set("limit", limit);

        if(products.hasPrevPage){
            params.set("page", products.prevPage);
            prevLink = `/api/products?${params.toString()}`;
        }
        if(products.hasNextPage){
            params.set("page", products.nextPage);
            nextLink = `/api/products?${params.toString()}`;
        }

        return res.status(200).json({
            status: "success",
            payload: products.docs,
            totalPages: products.totalPages,
            prevPage: products.prevPage,
            nextPage: products.nextPage,
            page: products.page,
            hasPrevPage: products.hasPrevPage, 
            hasNextPage: products.hasNextPage,
            prevLink: products.prevLink,
            nextLink: products.nextLink
        });
    } catch (error) {
        console.error("Error al obtener productos:", error);s

        return res.status(500).json({
            status: "error",
            message: "Error al obtener los productos"
        });
    }
});

// Crear un producto
router.post("/", async (req, res) => {
    try {
        const data = req.body;
        const product = await productModel.create(data);

        return res.status(201).json({
            status: "success",
            payload: product
        });

    } catch (error) {
        console.error("Error al crear producto:", error);

        // Error de validación de Mongoose
        if (error.name === "ValidationError") {
            return res.status(400).json({
                status: "error",
                message: "Los datos del producto no son válidos"
            });
        }

        // Código de producto duplicado
        if (error.code === 11000) {
            return res.status(409).json({
                status: "error",
                message: "Ya existe un producto con ese código"
            });
        }

        // Cualquier otro error inesperado
        return res.status(500).json({
            status: "error",
            message: "No se pudo crear el producto"
        });
    }
});

// Obtener producto por id
router.get("/:pid", async (req, res) =>{
    try {
        const id = req.params.pid;
        const product = await productModel.findById(id);
        if (product === null) {
            return res.status(404).json({
                status: "error",
                message: "Producto no encontrado"
            });
        }

        return res.status(200).json({
            status: "success",
            payload: product
        });
    } catch (error) {
        console.error("Error al obtener producto:", error);

        if (error.name === "CastError") {
            return res.status(400).json({
                status: "error",
                message: "El ID proporcionado no es válido"
            });
        }

        return res.status(500).json({
            status: "error",
            message: "Error interno al obtener el producto"
        });
    }
} )


router.put("/:pid", async (req, res) => {
    try {
        const product = await productModel.findByIdAndUpdate(
            req.params.pid,
            req.body,
            { new: true, runValidators: true }
        );
    if (product === null) {
            return res.status(404).json({
                status: "error",
                message: "Producto no encontrado"
            });
        }

        return res.status(200).json({
            status: "success",
            payload: product
        });
    } catch (error) {
        console.error("Error al actualizar producto:", error);
        if (error.name === "CastError") {
        return res.status(400).json({
            status: "error",
            message: error.path === "_id"
                ? "El ID proporcionado no es válido"
                : `El valor del campo ${error.path} no es válido`
        });
    }
        return res.status(500).json({
            status: "error",
            message: "Error interno al actualizar el producto"
        });
    }
});


router.delete("/:pid", async (req, res) => {
    try {
        const productToDelete = await productModel.findByIdAndDelete(req.params.pid);
         if (productToDelete === null) {
            return res.status(404).json({
                status: "error",
                message: "Producto no encontrado"
            });
        }

        return res.status(200).json({
            status: "success",
            payload: productToDelete
        });
    } catch (error) {
        console.error("Error al borrar producto:", error);
        return res.status(500).json({
            status: "error",
            message: "Error interno al borrar el producto"
        });
    }
});

// RECIBIR IMÁGENES
router.post("/upload", uploader.single("imagen"), (req, res)=>{
    console.log(req.file);
    res.send("Archivo recibido")
})


module.exports = router;