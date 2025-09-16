const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  user: {
    type: String,
    ref: "users",
  },
  orderItems: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "orderItems",
  },
  orderDate: {
    type: Date,
    required: true,
    default: Date.now,
  },
  deliveryDate: {
    type: String,
  },
  shippingAddress: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "adresses",
  },
  paymentDetails: {
    paymentMethod: {
      type: String,
    },
    transtionId: {
      type: String,
    },
    paymentId: {
      type: String,
    },
    paymentStatus: {
      type: String,
      default:"pending",
    },
  },
   totalPrice: {
    type: Number,
    required:true
  },
   totalDiscountedPrice: {
    type: Number,
    required:true
  },
   discounte: {
    type: Number,
    required:true
  },
   orderStatus: {
    type: String,
    required:true,
    default:"pending",
  },
   totalItem: {
    type: Number,
    required:true
  },
   createdAt: {
    type: Date,
    default:Date.now
  },
});

const Order = mongoose.model("orders", orderSchema)
module.exports = Order