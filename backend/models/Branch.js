const mongoose = require('mongoose')

const branchSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  name: { type: String, required: true }
})

module.exports = mongoose.model('Branch', branchSchema)