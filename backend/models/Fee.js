const mongoose = require('mongoose')

const feeSchema = new mongoose.Schema({
  studentId: { type: Number, required: true },
  amount: { type: Number, required: true },
  status: { type: String, required: true },
  updatedDate: { type: String, required: true }
})

module.exports = mongoose.model('Fee', feeSchema)