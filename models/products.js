const { Schema, model } = require(`mongoose`);

const productSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      maxLength: 500,
    },
    category: {
      type: String,
      required: true,
      enum: ["electronics", "food", "clothing", "furniture", "other"],
    },
    price: {
      type: Number,
      required: true,
      min: 0.1,
    },
    quantity: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  { timeStamps: true },
);

const Product = model(`Product`, productSchema);

module.exports = Product;
