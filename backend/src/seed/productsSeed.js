const path = require("path");
const { pathToFileURL } = require("url");
const mongoose = require("mongoose");
require("dotenv").config();

const Product = require("../models/Product");

const seedProducts = async () => {
  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is missing. Add it to backend/.env first.");
  }

  await mongoose.connect(process.env.MONGO_URI);

  const productsPath = path.resolve(__dirname, "../../../src/data/products.js");
  const { PRODUCTS } = await import(pathToFileURL(productsPath).href);

  const products = PRODUCTS.map(({ id, ...product }) => ({
    ...product,
    legacyId: id,
    stock: product.stock || 10
  }));

  await Product.deleteMany({});
  await Product.insertMany(products);

  console.log(`Seeded ${products.length} products into MongoDB.`);
};

seedProducts()
  .then(() => mongoose.connection.close())
  .catch((error) => {
    console.error(error.message);
    mongoose.connection.close().finally(() => process.exit(1));
  });
