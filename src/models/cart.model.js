const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema({
    products:{
        type: [
            {product: {type: mongoose.Schema.Types.ObjectId, ref:"Product", required: true},
            quantity:{type: Number, required: true, min: 1, default: 1}
        }
        ],
        default: []
    }
})

const cartModel = mongoose.model("Cart", cartSchema, "carritos")

module.exports = cartModel;