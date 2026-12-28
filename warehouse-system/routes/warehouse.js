const express = require("express");
const router = express.Router();
const Inventory = require("../models/Inventory");

// Add or update inventory
router.post("/stock", async (req, res) => {
  const { name, category, price, stock, attributes } = req.body;
  if (
    !name ||
    !category ||
    typeof price !== "number" ||
    typeof stock !== "number"
  ) {
    return res.status(400).json({
      error:
        "Missing or wrong parameter: name, category, price, stock are necessary",
    });
  }
  try {
    let item = await Inventory.findOne({ name });
    if (item) {
      item.stock += stock;
    } else {
      item = new Inventory({ name, category, price, stock, attributes });
    }
    await item.save();
    res.json({
      name: item.name,
      category: item.category,
      price: item.price,
      stock: item.stock,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Outgoing: Deduction of inventory
router.post("/deduct", async (req, res) => {
  const { name, stock } = req.body;
  if (!name || typeof stock !== "number") {
    return res
      .status(400)
      .json({ error: "Missing or wrong parameter: name 和 stock" });
  }
  try {
    const item = await Inventory.findOne({ name });
    if (!item) {
      return res.status(404).json({ error: "Product does not exist" });
    }
    if (item.stock < stock) {
      return res.status(400).json({ error: "Insufficient inventory" });
    }
    item.stock -= stock;
    await item.save();
    res.json({ name: item.name, newStock: item.stock });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Check inventory information for individual products
router.get("/stock/:name", async (req, res) => {
  const { name } = req.params;
  try {
    const item = await Inventory.findOne({ name });
    if (!item) {
      return res.status(404).json({ error: "Produt doesn't exist" });
    }
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Check stock information for all products
router.get("/stock", async (req, res) => {
  try {
    const item = await Inventory.find({});
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
