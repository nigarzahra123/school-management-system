const mongoose = require('mongoose')

const bookSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  name: { type: String, required: true },
  author: { type: String, required: true },
  isbn: { type: String, required: true },
  quantity: { type: Number, required: true },
  available: { type: Number, required: true }
})

module.exports = mongoose.model('Book', bookSchema)