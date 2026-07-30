const router = require("express").Router();
const Product = require("../models/products");
const mongoose = require("mongoose");

function checkIfIdIsValid(req, res, next) {
  if (!mongoose.Types.ObjectId.isValid(req.params.productId)) {
    return res.status(404).json({ message: "no product matching id provided" });
  }
  next();
}

router.post("/", async (req, res) => {
  try {
    const { title, description, category, price, quantity } = req.body;
    const createdProduct = await Product.create({
      title,
      description,
      category,
      price,
      quantity,
    });

    res.status(201).json(createdProduct);
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({
        message: err.message,
      });
    }
    if (err.code === 11000) {
      return res.status(409).json({
        message: "Product with this name already exists",
      });
    }
    res.status(500).json({ message: err.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const allProduct = await Product.find();
    res.status(200).json(allProduct);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/:productId", checkIfIdIsValid, async (req, res) => {
  try {
    const foundProduct = await Product.findById(req.params.productId);
    if (!foundProduct) {
      return res
        .status(404)
        .json({ message: "no Product matching id provided" });
    }
    res.status(200).json(foundProduct);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put("/:productId", checkIfIdIsValid, async (req, res) => {
  try {
    const { title, description, category, price, quantity } = req.body;
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.productId,
      { title, description, category, price, quantity },
      { new: true, runValidators: true },
    );

    res.status(200).json(updatedProduct);
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({
        message: err.message,
      });
    }
    res.status(500).json({ message: err.message });
  }
});

router.delete("/:productId", checkIfIdIsValid, async (req, res) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(
      req.params.productId,
    );
    if (!deletedProduct) {
      return res
        .status(404)
        .json({ message: "no product matching id provided" });
    }
    res.status(200).json(deletedProduct);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
