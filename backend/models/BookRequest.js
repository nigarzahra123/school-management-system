const mongoose = require('mongoose')

const bookRequestSchema = new mongoose.Schema({
  bookId: { type: Number, required: true },
  studentId: { type: Number, required: true },
  status: { type: String, required: true, default: 'Pending' },
  requestDate: { type: String, required: true }
})

module.exports = mongoose.model('BookRequest', bookRequestSchema)