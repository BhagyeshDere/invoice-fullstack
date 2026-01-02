const mongoose = require("mongoose");

const invoiceSchema = new mongoose.Schema({
  customer: String,
  invoiceNo: String,
  item: String,
  qty: Number,
  price: Number,
  total: Number,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Invoice", invoiceSchema);
