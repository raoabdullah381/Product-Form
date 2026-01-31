const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    description: String,
    price: {
      type: Number,
      required: true,
    },
    dicscount: {
      type: Number,
      default: 0,
    },

    finalprice: Number,
    category: String,
    brand: String,
    stock: String,
    sku: String,

    tags: [String],
    Images: [String],

    status: {
      type: String,
      enum: ['active', 'inactive'],
      default: 'active',
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Product", productSchema)