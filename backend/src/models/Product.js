const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    price: {
      type: Number,
      required: true
    },
    category: {
      type: String,
      required: true,
      trim: true
    },
    subcategory: {
      type: String,
      trim: true,
      default: ""
    },
    image: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    },
    sizes: {
      type: [String],
      default: []
    },
    colors: {
      type: [String],
      default: []
    },
    isNew: {
      type: Boolean,
      default: false
    },
    legacyId: {
      type: Number
    },
    stock: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true,
    suppressReservedKeysWarning: true
  }
);

module.exports = mongoose.model("Product", productSchema);
