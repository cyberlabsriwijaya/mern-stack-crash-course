import mongoose, { trusted } from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      require: true,
    },
    price: {
      type: Number,
      require: true,
    },
    image: {
      type: String,
      require: true,
    },
  },
  {
    timestamps: true, // make createdAt and updatedAt
  }
);

const Product = mongoose.model("Product", productSchema);

export default Product;
