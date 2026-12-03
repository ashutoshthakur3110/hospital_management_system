const mongoose = require('mongoose');

const counterSchema = new mongoose.Schema({
  _id: { type: String, required: true },
  value: { type: Number, required: true },
});

module.exports = mongoose.models.Counter || mongoose.model('Counter', counterSchema);
