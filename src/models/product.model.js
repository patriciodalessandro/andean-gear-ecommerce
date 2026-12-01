const mongoose = require("mongoose");
const paginate = require("mongoose-paginate-v2");

const productSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, min: 0, required: true },
    stock: { type: Number, min: 0, required: true },
    status: { type: Boolean, default: true },
    code: { type: String, required: true, unique: true },
    category: { type: String, required: true },
    thumbnails: { type: [String] }
});

productSchema.index({category: 1, price: 1});
productSchema.plugin(paginate);

const productModel = mongoose.model("Product", productSchema, "productos");

module.exports = productModel;
