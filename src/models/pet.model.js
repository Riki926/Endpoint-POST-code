const mongoose = require('mongoose');

const petSchema = new mongoose.Schema(
  {
    name:     { type: String, required: true },
    species:  { type: String, required: true },
    adopted:  { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Pet', petSchema);
